'use strict'
const root=self.registration.scope
const prefix='flying-star-islands-'
const version=prefix+'a94a4fde0320'
const files=["./","title.webp","hero.webp","sky.webp","prizes.webp","portrait.webp","zones.webp","speech0.bin","speech16.bin","speech17.bin","speech10.bin","speech13.bin","speech3.bin","speech1.bin","speech2.bin","speech4.bin","speech5.bin","speech6.bin","speech7.bin","speech8.bin","speech9.bin","speech11.bin","speech12.bin","speech14.bin","speech15.bin","speech18.bin","speech19.bin","speech20.bin","speech21.bin","speech22.bin","speech23.bin","speech24.bin","speech25.bin","speech26.bin","speech27.bin","speech28.bin","speech29.bin","speech30.bin","game.webmanifest","pilot-192.png","pilot-512.png"].map(f=>new URL(f,root).href)
const digest=["ee66ddc4152234fb3feb31a8503fcaa6bea9fb0c62ab88d0991f3e7a5d809ee7","4e8299e4a7a7fa9f11654777779d3f0343a33694541fa0c879f9c93bd11d163b","7c8d6c4902fa7ce54ace7c5e13b0de554b631cf971374e84bb9aebf9e09e8f7d","5b16e622e611f881239273b8b4697471ebd0f45c2d765b26420c0193bf5481c7","0335645ee3c7b384d807d7813cc312b021e3fe72be57531768fb52f93ef982e1","0ed2ae9768592ac4b91e14d82f15ad1256f68fe5c3347da68b1c04448ea27807","c84efffbeacdcbe3fe7db16f726adb152e89382492998fc9c1ab9127a97a4671","6f3a110a759fd254503fd9a47dbf39dc2041def85c0efcf904bc9ed6852faabc","4ec0933cb2a0962028bd1af39988e7a8ad50d5e2dff40f936a2f85adba180dd9","a13df0305efb5a8988d296328b793653fa68553534e0ae97122cb3adc7bac461","328f930f7c4cb9a43e64195910ae80bd11bb8955215a4470d41fce65f0851fc3","2b869384dabddbd540e8a5dd140b3ceff42ee70e0b32d37813ee6a6861261550","96d38df8496ce19904d7a6fcad94b8f29daaa4ee323031f8cc04684be2269bdb","7f8879c5b9bafd1d3c72cae21437c5266213e6df48950eea9fb13f4e611851d9","6bb637391e239d5ff3b4f445b0f043cb03d9da5231558ead918f2c3eae77f193","28f2729a057d12132c726a4ffe405f2b680a4b9c35c254fad2af4f73aab79bb3","c283ae11fd70269131b47d8e040bdc9dbf5acf660cfb879f01e0f37481097abc","c17bec33d74ded71ca09109d605fcec9fd26ee240a0ee1a069e1768b15bef3b1","4ca2eb6b88f278b36579e05a03fc1f47586164bd8e8fc3a10f355dc1e4201e9c","9c6b9cfd58e2140231c457d9945c47b24b02c7992a18d60012f8a2cabad462c9","993d107f6e09e15b96c57c66fa9840ff7e9eda46e494e09d7b96fc934e5cb233","df3db384ec8aaf82a8ff75a01cb0931fa47a476fa8c4a6c9679b1755a3ec3cd6","5a3b5138286bc5e1de673416ef1fafac0e6a6befdb5ce2cdd8050a9cdf60fbbf","cebc13a5ddc9bac9429ab91a08a12fe1f91776013b4baab34303f90cf7081783","33cc8bd1357889b666dab66587a3f94ddcd6d8ac6f23e3e315163f37fb781f8c","e8f9eff76054ba3b609efb7d114fc4c133a666e4c7096517023290cfc19f35ed","105d15fd3865072b15141299d1b73454364219ca039e847282e93d368b2b0835","be266c0966ef15f45abaada7e5b075e1dcdc535d35913f28638b3095c3ea045c","18e94fafb37e9c4a52cb422afdb1a74d127e33f1fd699f19f9afd38ae28bb354","6d73102eb0bec5e99aa2e2569c724386e56a38f0f258be2bb11f6a19cfa6334d","bd27d0f81f64b1fdfd105942dbf1c514d1bead8594cd074e7cb4b2b00eb3908e","8744308d4a79be152452adee0a602ee5f34db509fa8c60a1c4419a03165279a5","7ed047727702e35096a331f82425bfb16c0859ba388aa36f51579d9f9eb26f4c","c769ab23b28eca9c3e0f20548b941a96cd010cdc07b212753d1b4b418595cdb7","e8e369014f3cd368a3fba288d6a17944b01cae20bd1279dc0739cffa162932ae","9c65b07bd9045ada44f7faff53fb33a8aca49ce49cd140641c6fb1c5606cf78b","3c018975081cd7c3610b6004ae87a48523a82a4e598c963fd1d240c99591ac6f","d2bd420e8132b465019f1c642457f8668b6b6b3ee699dfe415ad43acd8905820","98c9a1e4198971cc9fbd78bbe75cf44fd35b789b4034cc718b789d3b2786e2c1","c7c88f807fd7cc53048b73df0721e499d2a51c5f8dc8b831a8469fdf533da146","b3bd7aedd4d578f421fd8148887c834a3d506ea8dac2abeb87651d4a5a4f87e2"],sizes=[427189,40986,86410,60102,272100,225098,207162,129744,234360,260928,121680,128016,120096,120240,125856,122688,120096,123120,123984,123408,42624,124272,121680,6768,250560,273132,276588,252936,265896,255420,255744,258012,254232,168264,253908,251208,145800,26892,320,20286,99695]
const indexUrl=new URL('index.html',root).href
const jobs=new Map(),listeners=new Map()
let warming,queue=[],preferred

async function matchesDigest(bytes,expected){
 const sum=await crypto.subtle.digest('SHA-256',bytes)
 return Array.from(new Uint8Array(sum),v=>v.toString(16).padStart(2,'0')).join('')===expected
}
async function verifiedFile(url,expected,length,mode,html=false,ctrl=new AbortController(),progress){
 const data=new Uint8Array(length)
 let received=0,lastStop=-1,failures=0,mime='',resumable=true
 async function read(){
  const start=received,partial=start>0||lastStop===0,end=partial?Math.min(length,start+16384):length
  const local=new AbortController(),stop=()=>local.abort()
  ctrl.signal.addEventListener('abort',stop)
  function timed(task,ms){
   let timer
   const limit=new Promise((_,fail)=>{
    timer=setTimeout(()=>{fail(Error('Download paused'));stop()},ms)
   })
   return Promise.race([task,limit]).finally(()=>clearTimeout(timer))
  }
  try{
   const opts={cache:partial?'no-store':mode,signal:local.signal}
   if(partial)opts.headers={Range:'bytes='+start+'-'+(end-1)}
   const res=await timed(fetch(url,opts),45000)
   const valid=partial&&res.status===206&&res.headers.get('Content-Range')==='bytes '+start+'-'+(end-1)+'/'+length
   if(res.redirected||res.status!==200&&!valid){
    resumable=false;throw Error('Unavailable')
   }
   if(partial&&!valid){received=0;resumable=false}
   const target=valid?end:length
   mime=mime||res.headers.get('Content-Type')
   const append=part=>{
    if(received+part.byteLength>target){resumable=false;throw Error('Wrong size')}
    data.set(part,received);received+=part.byteLength
    if(progress&&part.byteLength)progress()
   }
   const reader=res.body?.getReader?.(),begin=Date.now()
   if(reader){
    while(true){
     const {done,value}=await timed(reader.read(),received?28000:70000)
     if(done)break
     append(value)
     if(!partial&&received&&length-received>32768&&res.headers.get('Accept-Ranges')==='bytes'){
      const elapsed=Date.now()-begin
      if(elapsed>20000&&received<elapsed*5){stop();return}
     }
    }
   }else append(new Uint8Array(await timed(res.arrayBuffer(),300000)))
   if(received!==target)throw Error('Incomplete file')
  }finally{ctrl.signal.removeEventListener('abort',stop)}
 }
 while(received<length){
  if(ctrl.signal.aborted)throw Error('Cancelled')
  try{await read()}catch(err){
   if(ctrl.signal.aborted||!resumable||received===lastStop||received>=length||++failures>5||(!received&&length<=16384))throw err
   lastStop=received
  }
 }
 if(ctrl.signal.aborted||!await matchesDigest(data,expected))throw Error('Changed resource')
 return new Response(data,{headers:{'Content-Type':html?'text/html; charset=utf-8':mime||'application/octet-stream'}})
}

let lastPulse=0
function receiving(){
 const now=Date.now()
 if(now-lastPulse<15000)return
 lastPulse=now
 for(const c of listeners.values())c.postMessage({type:'receiving',version})
}
function download(url,mode){
 const i=files.indexOf(url)
 return verifiedFile(url,digest[i],sizes[i],mode,url===root,undefined,receiving)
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
    if(oldFile&&await matchesDigest(await oldFile.clone().arrayBuffer(),digest[files.indexOf(url)]))await cache.put(url,oldFile)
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
 const audio=saved.filter(x=>x.endsWith('.bin')).map(x=>Number(x.slice(root.length+6,-4)))
 const info={version,audio,type:final?'saved':'progress',count:saved.length,total:files.length,art}
 for(const client of listeners.values())try{client.postMessage(info)}catch{}
}
async function warm(cache){
 const retry=[]
 queue=files.slice(1)
 if(preferred)prioritize(preferred)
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
function prioritize(url){
 const i=queue.indexOf(url)
 if(i>0)queue.unshift(queue.splice(i,1)[0])
}
self.addEventListener('message',e=>{
 if(!e.source)return
 if(Number.isInteger(e.data?.voice)){
  const url=root+'speech'+e.data.voice+'.bin'
  if(!files.includes(url))return
  preferred=url
  if(warming){prioritize(url);return}
 }else if(e.data!=='warm')return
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
 const path=new URL(e.request.url)
 if(path.search==='?repair='+version&&!e.request.destination)return
 path.search='';path.hash=''
 const url=path.href===indexUrl?root:path.href
 if(files.includes(url))e.respondWith(serve(url).catch(()=>fetch(e.request)))
})
