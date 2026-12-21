'use strict'
const root=self.registration.scope
const prefix='flying-star-islands-'
const version=prefix+'f00f5237982e'
const files=["./","title.webp","hero.webp","sky.webp","prizes.webp","portrait.webp","zones.webp","speech0.bin","speech2.bin","speech1.bin","speech10.bin","speech13.bin","speech3.bin","speech4.bin","speech5.bin","speech6.bin","speech7.bin","speech8.bin","speech9.bin","speech11.bin","speech12.bin","speech14.bin","game.webmanifest","pilot-192.png","pilot-512.png"].map(f=>new URL(f,root).href)
const digest=["baedd43d959c7b01e8953a6362e7639718118a25e430019c445d01fb1e9dd253","4e8299e4a7a7fa9f11654777779d3f0343a33694541fa0c879f9c93bd11d163b","7c8d6c4902fa7ce54ace7c5e13b0de554b631cf971374e84bb9aebf9e09e8f7d","5b16e622e611f881239273b8b4697471ebd0f45c2d765b26420c0193bf5481c7","0335645ee3c7b384d807d7813cc312b021e3fe72be57531768fb52f93ef982e1","0ed2ae9768592ac4b91e14d82f15ad1256f68fe5c3347da68b1c04448ea27807","c84efffbeacdcbe3fe7db16f726adb152e89382492998fc9c1ab9127a97a4671","6f3a110a759fd254503fd9a47dbf39dc2041def85c0efcf904bc9ed6852faabc","6bb637391e239d5ff3b4f445b0f043cb03d9da5231558ead918f2c3eae77f193","7f8879c5b9bafd1d3c72cae21437c5266213e6df48950eea9fb13f4e611851d9","328f930f7c4cb9a43e64195910ae80bd11bb8955215a4470d41fce65f0851fc3","2b869384dabddbd540e8a5dd140b3ceff42ee70e0b32d37813ee6a6861261550","96d38df8496ce19904d7a6fcad94b8f29daaa4ee323031f8cc04684be2269bdb","28f2729a057d12132c726a4ffe405f2b680a4b9c35c254fad2af4f73aab79bb3","c283ae11fd70269131b47d8e040bdc9dbf5acf660cfb879f01e0f37481097abc","c17bec33d74ded71ca09109d605fcec9fd26ee240a0ee1a069e1768b15bef3b1","4ca2eb6b88f278b36579e05a03fc1f47586164bd8e8fc3a10f355dc1e4201e9c","9c6b9cfd58e2140231c457d9945c47b24b02c7992a18d60012f8a2cabad462c9","993d107f6e09e15b96c57c66fa9840ff7e9eda46e494e09d7b96fc934e5cb233","df3db384ec8aaf82a8ff75a01cb0931fa47a476fa8c4a6c9679b1755a3ec3cd6","5a3b5138286bc5e1de673416ef1fafac0e6a6befdb5ce2cdd8050a9cdf60fbbf","cebc13a5ddc9bac9429ab91a08a12fe1f91776013b4baab34303f90cf7081783","98c9a1e4198971cc9fbd78bbe75cf44fd35b789b4034cc718b789d3b2786e2c1","c7c88f807fd7cc53048b73df0721e499d2a51c5f8dc8b831a8469fdf533da146","b3bd7aedd4d578f421fd8148887c834a3d506ea8dac2abeb87651d4a5a4f87e2"]
const indexUrl=new URL('index.html',root).href
const jobs=new Map(),listeners=new Map()
let warming

async function same(data,url){
 const bytes=await crypto.subtle.digest('SHA-256',data)
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')===digest[files.indexOf(url)]
}
async function download(url,mode){
 const ctrl=new AbortController()
 let timer
 const watch=ms=>{clearTimeout(timer);timer=setTimeout(()=>ctrl.abort(),ms)}
 try{
  watch(70000)
  const res=await fetch(url,{cache:mode,signal:ctrl.signal})
  if(res.status!==200||res.redirected)throw Error('Unavailable')
  const chunks=[],reader=res.body?.getReader?.()
  let bytes
  if(reader){
   while(true){
    watch(70000)
    const {done,value}=await reader.read()
    if(done)break
    chunks.push(value)
   }
   bytes=await new Blob(chunks).arrayBuffer()
  }else{
   watch(300000)
   bytes=await res.arrayBuffer()
  }
  if(!await same(bytes,url))throw Error('Changed resource')
  return new Response(bytes,{headers:{'Content-Type':url===root?'text/html; charset=utf-8':res.headers.get('Content-Type')||'application/octet-stream'}})
 }finally{clearTimeout(timer)}
}
function obtain(cache,url,retry=false){
 if(jobs.has(url))return jobs.get(url)
 const task=(async()=>{
  const hit=await cache.match(url)
  if(hit)return hit
  const response=await download(url,retry||url===root?'reload':'force-cache')
  await cache.put(url,response.clone()).catch(()=>{})
  return response
 })().finally(()=>jobs.delete(url))
 jobs.set(url,task)
 return task
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version)
 if(!await cache.match(root)){
  const main=await download(root,'reload')
  await cache.put(root,main)
 }
 for(const key of await caches.keys()){
  if(!key.startsWith(prefix)||key===version)continue
  const old=await caches.open(key)
  for(const url of files.slice(1)){
   try{
    if(await cache.match(url))continue
    const oldFile=await old.match(url)
    if(oldFile&&await same(await oldFile.clone().arrayBuffer(),url))await cache.put(url,oldFile)
   }catch{}
  }
 }
 await self.skipWaiting()
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const key of await caches.keys())if(key.startsWith(prefix)&&key!==version)await caches.delete(key)
 await self.clients.claim()
})()))
async function report(cache,final=false){
 const held=new Set((await cache.keys()).map(r=>r.url))
 const saved=files.filter(url=>held.has(url))
 const art=saved.filter(x=>x.endsWith('.webp')).map(x=>x.slice(root.length,-5))
 const info={type:final?'saved':'progress',count:saved.length,total:files.length,art}
 for(const client of listeners.values())try{client.postMessage(info)}catch{}
}
async function warm(cache){
 const queue=files.slice(1),retry=[]
 async function fill(pass){
  while(queue.length){
   const url=queue.shift()
   if(await cache.match(url))continue
   try{await obtain(cache,url,pass);await report(cache)}catch{if(!pass)retry.push(url)}
  }
 }
 await Promise.all([fill(false),fill(false)])
 if(retry.length&&self.navigator.onLine!==false){
  queue.push(...retry)
  await Promise.all([fill(true),fill(true)])
 }
 await report(cache,true)
}
self.addEventListener('message',e=>{
 if(e.data!=='warm'||!e.source)return
 listeners.set(e.source.id,e.source)
 e.waitUntil((async()=>{
  const cache=await caches.open(version)
  await report(cache)
  if(!warming)warming=warm(cache).finally(()=>{warming=null;listeners.clear()})
  await warming
 })())
})
async function serve(url){
 const cache=await caches.open(version)
 const result=await obtain(cache,url)
 return result.clone()
}
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return
 const path=new URL(e.request.url);path.search='';path.hash=''
 const url=path.href===indexUrl?root:path.href
 if(files.includes(url))e.respondWith(serve(url).catch(()=>fetch(e.request)))
})
