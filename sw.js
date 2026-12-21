'use strict'
const root=self.registration.scope
const prefix='flying-star-islands-'
const version=prefix+'4caa03909b8f'
const files=["./","speech0.bin","hero.webp","title.webp","prizes.webp","sky.webp","zones.webp","portrait.webp","speech1.bin","speech2.bin","speech3.bin","speech4.bin","speech5.bin","speech6.bin","speech7.bin","speech8.bin","speech9.bin","speech10.bin","speech11.bin","speech12.bin","speech13.bin","speech14.bin","game.webmanifest","pilot-192.png","pilot-512.png"].map(f=>new URL(f,root).href)
const indexUrl=new URL('index.html',root).href
let warming
async function valid(r,url){
 if(!r||r.status!==200||r.redirected)return false
 const type=r.headers.get('Content-Type')||''
 if(url===root)return type.includes('text/html')&&(await r.clone().text()).includes('<title>飞跃星星岛</title>')
 return !type.includes('text/html')
}
async function getFile(cache,url){
 const ctrl=new AbortController(),timer=setTimeout(()=>ctrl.abort(),url===root?75000:40000)
 try{
  let r=await fetch(url,{cache:'force-cache',signal:ctrl.signal})
  if(url===root&&(!r.ok||!(await r.clone().text()).includes('data-build="337766bf2af6"')))r=await fetch(url,{cache:'reload',signal:ctrl.signal})
  if(!await valid(r,url))throw Error('Unavailable')
  await cache.put(url,r)
 }finally{clearTimeout(timer)}
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 await getFile(cache,root)
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const label of await caches.keys())if(label.startsWith(prefix)&&label!==version)await caches.delete(label)
 await self.clients.claim()
})()))
async function warm(){
 const cache=await caches.open(version),queue=files.slice(1),retry=[]
 async function fill(){
  while(queue.length){
   const u=queue.shift()
   if(await cache.match(u))continue
   try{await getFile(cache,u)}catch{retry.push(u)}
  }
 }
 await Promise.all([fill(),fill()])
 if(retry.length&&self.navigator.onLine!==false){
  queue.push(...retry);await Promise.all([fill(),fill()])
 }
 const held=(await cache.keys()).map(r=>r.url)
 return {type:'saved',count:files.filter(url=>held.includes(url)).length,total:files.length}
}
self.addEventListener('message',e=>{
 if(e.data!=='warm')return
 if(!warming)warming=warm().finally(()=>warming=null)
 e.waitUntil(warming.then(info=>e.source?.postMessage(info)))
})
async function serve(req,url){
 const cache=await caches.open(version),hit=await cache.match(url)
 if(!hit){
  const res=await fetch(req)
  if(await valid(res,url))await cache.put(url,res.clone()).catch(()=>{})
  return res
 }
 if(url!==root||self.navigator.onLine===false)return hit
 const response=fetch(req).then(async r=>await valid(r,url)?r:hit).catch(()=>hit)
 return Promise.race([response,new Promise(resolve=>setTimeout(()=>resolve(hit),850))])
}
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const path=new URL(e.request.url);path.search='';path.hash=''
 const url=path.href===indexUrl?root:path.href
 if(files.includes(url))e.respondWith(serve(e.request,url).catch(()=>fetch(e.request)))
})
