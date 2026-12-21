/* Recorded British voice (audio/n = normal, audio/s = slow). Falls back to the device voice. */
const Voice=(()=>{
  const base=new URL("audio/",document.currentScript.src).href;
  const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const url=(t,slow)=>base+(slow?"s/":"n/")+slug(t)+".mp3";
  const el=new Audio();el.preload="auto";let run=0,unlocked=false,gb=null;
  const SILENT="data:audio/wav;base64,UklGRiwAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQgAAAAAAAAAAAAAAA==";
  /* iPad: a sound started later (animation, lists) only plays if the player was first used in a tap */
  document.addEventListener("click",()=>{if(unlocked)return;unlocked=true;if(!el.src){el.src=SILENT;el.play().catch(()=>{})}},true);
  function device(t,slow){return new Promise(r=>{try{const s=speechSynthesis;s.cancel();
    if(!gb){const v=s.getVoices();gb=v.find(x=>/en[-_]GB/i.test(x.lang))||v.find(x=>/^en/i.test(x.lang))||null}
    const u=new SpeechSynthesisUtterance(t);u.lang="en-GB";if(gb)u.voice=gb;u.rate=slow?.38:.85;u.onend=u.onerror=()=>r();s.speak(u)}catch(e){r()}})}
  function file(src,id){return new Promise((ok,no)=>{el.onended=()=>ok();el.onerror=()=>no(new Error("load"));el.src=src;
    const p=el.play();if(p)p.catch(e=>{if(id!==run||e.name==="AbortError")ok();else no(e)})})}
  async function say(t,slow){const id=++run;try{speechSynthesis.cancel()}catch(e){}
    try{await file(url(t,slow),id)}catch(e){if(id===run)await device(t,slow)}return id===run}
  async function list(ts,slow){let ok=true;for(const t of ts){const id=run+1;ok=await say(t,slow);if(!ok)return;await new Promise(r=>setTimeout(r,350));if(run!==id)return}}
  async function spanish(w){const id=++run;try{await file(base+"es/"+w+".mp3",id)}catch(e){}}
  function stop(){run++;try{el.pause()}catch(e){}}
  /* fetch quietly so the service worker keeps them for offline use */
  async function prefetch(ts){for(const t of ts)for(const s of [false,true]){try{await fetch(url(t,s))}catch(e){return}}}
  return {say,list,spanish,stop,prefetch,base,slug};
})();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
