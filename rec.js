/* Microphone recorder: checks that somebody really spoke, and keeps recordings on this device. */
const Rec=(()=>{
  const can=!!(navigator.mediaDevices&&navigator.mediaDevices.getUserMedia&&window.MediaRecorder);
  let rec=null,ctx=null;
  const active=()=>!!rec;
  const stop=()=>{if(rec&&rec.state==="recording")rec.stop()};
  /* resolves {blob, spoke} when stopped; throws "blocked" if the microphone is refused */
  async function start(minMs,onLive){
    try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();ctx.resume&&ctx.resume()}catch(e){ctx=null}
    let stream;try{stream=await navigator.mediaDevices.getUserMedia({audio:true})}catch(e){throw new Error("blocked")}
    const chunks=[];let voiced=0,measured=0,src=null,iv=null;
    try{rec=new MediaRecorder(stream)}catch(e){stream.getTracks().forEach(t=>t.stop());throw new Error("blocked")}
    try{if(ctx){src=ctx.createMediaStreamSource(stream);const an=ctx.createAnalyser();an.fftSize=1024;src.connect(an);const b=new Uint8Array(an.fftSize);
      iv=setInterval(()=>{if(ctx.state!=="running")return;an.getByteTimeDomainData(b);let s=0;for(const x of b)s+=(x-128)*(x-128);const r=Math.sqrt(s/b.length)/128;measured+=50;if(r>.015)voiced+=50},50)}}catch(e){}
    const mine=rec,lim=setTimeout(stop,90000);
    return new Promise(res=>{
      mine.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};
      mine.onstop=()=>{clearTimeout(lim);clearInterval(iv);try{src&&src.disconnect()}catch(e){}stream.getTracks().forEach(t=>t.stop());rec=null;
        res({blob:new Blob(chunks,{type:mine.mimeType||"audio/mp4"}),spoke:measured<200||voiced>=minMs})};
      mine.start();onLive&&onLive();
    });
  }
  /* storage */
  let dbp=null;
  const db=()=>dbp=dbp||new Promise((ok,no)=>{const r=indexedDB.open("arthur-english",1);r.onupgradeneeded=()=>r.result.createObjectStore("rec");r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
  const tx=async(mode,f)=>{try{const d=await db();return await new Promise((ok,no)=>{const t=d.transaction("rec",mode),q=f(t.objectStore("rec"));t.oncomplete=()=>ok(q&&q.result);t.onerror=t.onabort=()=>no(t.error)})}catch(e){return null}};
  const save=async(k,blob)=>{const buf=await blob.arrayBuffer();return tx("readwrite",s=>s.put({buf,type:blob.type,at:Date.now()},k))};
  const load=async k=>{const r=await tx("readonly",s=>s.get(k));return r?new Blob([r.buf],{type:r.type}):null};
  const keys=async()=>(await tx("readonly",s=>s.getAllKeys()))||[];
  const del=k=>tx("readwrite",s=>s.delete(k));
  const clear=()=>tx("readwrite",s=>s.clear());
  const ext=t=>/mp4|aac|m4a/.test(t)?"m4a":/ogg/.test(t)?"ogg":"webm";
  /* items: [[name, blob]] */
  async function share(items){
    const files=items.map(([n,b])=>new File([b],n+"."+ext(b.type),{type:b.type.split(";")[0]}));
    try{if(navigator.canShare&&navigator.canShare({files})){await navigator.share({files});return true}}catch(e){if(e&&e.name==="AbortError")return false}
    for(const f of files){const a=document.createElement("a");a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove()}
    return true;
  }
  return {can,active,stop,start,save,load,keys,del,clear,share};
})();
