/* Animated mouth pictures, shared by the modules. Needs voice.js. */
/* Animated mouth diagrams v3: cute profile + magnifying-glass cutaway (SVG + SMIL). */
const MOUTH3=(()=>{
const C={skin:"#ffd2ae",skinD:"#e09a74",cheek:"#ffb3a0",hair:"#5b3a29",lip:"#ef8f86",lipD:"#c96a60",cav:"#7a2a3d",cav2:"#a83a52",
 teeth:"#ffffff",tongue:"#ff7d93",tongueD:"#d9506b",tongueL:"#ffb0bd",red:"#ff2d2d",air:"#2f7cf6",ink:"#2c211b",pal:"#ffa7a0"};
const TK={
 rest: ["268,262","264,240","260,228","248,200","212,188","170,190","142,192","120,190","112,194","113,199","116,203"],
 r:    ["268,262","264,240","260,226","248,196","212,196","178,190","158,186","154,160","138,157","124,155","120,184"],
 th:   ["268,262","264,238","260,224","248,196","212,180","168,176","140,172","98,166","82,172","79,182","104,184"],
 jPress:["268,262","264,232","262,214","250,170","210,146","165,142","142,140","118,146","110,158","110,168","114,186"],
 jOpen:["268,262","264,236","262,220","250,184","210,164","165,164","142,164","120,168","112,176","112,184","115,197"],
 x:    ["270,250","272,200","252,150","236,136","214,150","180,176","150,186","122,186","112,192","113,198","116,203"],
 tap:  ["268,262","264,240","262,226","250,198","205,198","165,190","146,184","124,166","118,154","112,160","114,186"],
 y:    ["268,262","268,226","258,204","246,166","220,146","180,148","150,152","124,168","110,184","111,193","115,201"],
 h:    ["268,262","264,244","260,234","248,210","210,200","168,200","140,200","120,196","112,198","113,201","116,204"]
};
const tPath=k=>{const p=TK[k];return `M268,300 C${p[0]} ${p[1]} ${p[2]} C${p[3]} ${p[4]} ${p[5]} C${p[6]} ${p[7]} ${p[8]} C${p[9]} ${p[10]} 124,206 C160,226 232,262 268,300 Z`};
const LIP={up:{n:"M102,146 C90,142 76,144 66,152 C64,158 70,162 80,163 C88,164 96,163 102,161 Z",o:"M102,145 C86,139 66,141 56,152 C54,160 62,166 76,166 C88,166 96,164 102,162 Z"},
           lo:{n:"M102,179 C92,177 78,178 70,183 C66,192 74,198 86,198 C94,198 100,196 103,194 Z",o:"M102,178 C88,175 68,176 59,184 C55,195 66,202 82,202 C92,202 99,199 103,195 Z"}};
const PAL="M108,152 C114,148 120,146 126,149 C134,152 142,138 160,131 C190,119 228,120 252,134 C262,140 268,150 270,164";
const CAV=PAL+" C272,172 284,170 290,178 L290,320 L268,320 L268,300 C232,262 160,226 124,206 C116,202 110,198 104,194 L98,182 C97,172 97,164 100,160 Z";
const TOOTH_UP="M98,145 C98,141 101,139 105,139 C110,139 113,141 113,146 L112,162 C111,167 108,169 105,169 C101,169 99,166 99,162 Z";
const TOOTH_LO="M100,193 C100,197 103,199 107,199 C111,199 114,197 114,193 L113,180 C112,175 110,173 107,173 C103,173 101,175 101,179 Z";
/* head (facing left) */
const HEAD="M372,330 L372,30 C366,-52 270,-104 178,-92 C112,-84 74,-38 76,14 C77,44 74,64 68,80 C60,96 46,108 40,118 C36,126 44,131 58,131 C72,131 80,135 84,143 L86,204 C86,226 96,244 116,254 C140,266 170,262 186,272 L192,330 Z";
const HAIR="M372,30 C366,-52 270,-104 178,-92 C126,-86 90,-58 80,-20 C110,-40 150,-46 190,-36 C232,-26 262,-40 300,-30 C334,-20 352,20 356,70 C368,60 374,44 372,30 Z";
function anim(attr,frames,dur,map){
  return `<animate attributeName="${attr}" dur="${dur}s" repeatCount="indefinite" calcMode="spline" keyTimes="${frames.map(f=>f[0]).join(";")}" values="${frames.map(f=>map(f[1])).join(";")}" keySplines="${frames.slice(1).map(()=>".45 0 .55 1").join(";")}"/>`;
}
const onoff=(fr,D)=>`<animate attributeName="opacity" dur="${D}s" repeatCount="indefinite" calcMode="discrete" keyTimes="${fr.map(f=>f[0]).join(";")}" values="${fr.map(f=>f[1]).join(";")}"/>`;
let uid=0;
function draw(s){
  const D=s.dur||3.2,u="q"+(++uid),tf=s.tongue,lf=s.lips||[[0,"n"],[1,"n"]];
  const L={cx:168,cy:190,r:116};
  let g=`<svg viewBox="-20 -100 402 424" class="mouth3" role="img" aria-label="${s.label||""}" xmlns="http://www.w3.org/2000/svg">
  <defs>
   <radialGradient id="${u}g"><stop offset="0" stop-color="${C.red}"/><stop offset=".55" stop-color="${C.red}" stop-opacity=".55"/><stop offset="1" stop-color="${C.red}" stop-opacity="0"/></radialGradient>
   <linearGradient id="${u}t" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C.tongueL}"/><stop offset=".35" stop-color="${C.tongue}"/></linearGradient>
   <radialGradient id="${u}cv" cx=".35" cy=".4" r=".8"><stop offset="0" stop-color="${C.cav2}"/><stop offset="1" stop-color="${C.cav}"/></radialGradient>
   <clipPath id="${u}lens"><circle cx="${L.cx}" cy="${L.cy}" r="${L.r}"/></clipPath>
   <clipPath id="${u}cc"><path d="${CAV}"/>${s.jaw?`<rect x="70" y="160" width="60" height="26"/>`:""}</clipPath>
  </defs>
  <rect x="-20" y="-100" width="402" height="424" fill="#fff6e8"/>
  <path d="${HEAD}" fill="${C.skin}" stroke="${C.skinD}" stroke-width="3" stroke-linejoin="round"/>
  <path d="${HAIR}" fill="${C.hair}"/>
  <ellipse cx="300" cy="90" rx="20" ry="28" fill="${C.skin}" stroke="${C.skinD}" stroke-width="3"/>
  <path d="M294,76 q10,14 0,28" stroke="${C.skinD}" stroke-width="3" fill="none" stroke-linecap="round"/>
  <ellipse cx="122" cy="36" rx="10" ry="13" fill="${C.ink}"/><circle cx="118" cy="31" r="4" fill="#fff"/>
  <path d="M104,12 q18,-10 36,0" stroke="${C.ink}" stroke-width="5" fill="none" stroke-linecap="round"/>
  <circle cx="150" cy="92" r="16" fill="${C.cheek}" opacity=".5"/>
  <g clip-path="url(#${u}lens)">
   <rect x="16" y="-100" width="366" height="424" fill="${C.skin}"/>
   <path d="M86,150 L86,204 C86,222 92,238 110,248 C134,262 162,258 180,268 L186,320 L20,320 L20,140 Z" fill="#fff6e8"/>
   <path d="M86,150 L86,204 C86,222 92,238 110,248 C134,262 162,258 180,268 L186,320" fill="none" stroke="${C.skinD}" stroke-width="3"/>
   <path d="M120,132 C150,108 210,98 250,112 C266,118 276,130 278,142 C262,128 230,120 196,122 C162,124 140,132 128,146 Z" fill="#ffc0b0"/>
   <path d="${CAV}" fill="url(#${u}cv)"/>
   <g clip-path="url(#${u}cc)"><path d="${tPath(tf[0][1])}" fill="url(#${u}t)" stroke="${C.tongueD}" stroke-width="3">${anim("d",tf,D,tPath)}</path></g>
   <path d="${PAL}" fill="none" stroke="${C.pal}" stroke-width="8" stroke-linecap="round"/>
   <path d="${TOOTH_UP}" fill="${C.teeth}" stroke="#d9cfc4" stroke-width="2"/>
   <path d="${TOOTH_LO}" transform="translate(0,${s.jaw||0})" fill="${C.teeth}" stroke="#d9cfc4" stroke-width="2"/>
   <path d="${LIP.up[lf[0][1]]}" fill="${C.lip}" stroke="${C.lipD}" stroke-width="2.5">${anim("d",lf,D,k=>LIP.up[k])}</path>
   <path d="${LIP.lo[lf[0][1]]}" transform="translate(0,${s.jaw||0})" fill="${C.lip}" stroke="${C.lipD}" stroke-width="2.5">${anim("d",lf,D,k=>LIP.lo[k])}</path>`;
  if(s.touch){const pos={ridge:[124,150],velum:[238,140],tip:[120,152],teeth:[96,172]}[s.touch.at];
    g+=`<circle cx="${pos[0]}" cy="${pos[1]}" r="15" fill="url(#${u}g)" opacity="0">${onoff(s.touch.on,D)}<animate attributeName="r" values="10;17;10" dur=".7s" repeatCount="indefinite"/></circle>`;}
  if(s.gap)g+=`<g opacity="0">${onoff(s.gap,D)}<path d="M139,154 L139,143" stroke="#ffd83a" stroke-width="4" stroke-linecap="round"/><path d="M133,149 l6,-7 l6,7" stroke="#ffd83a" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  if(s.trill)g+=`<path d="M110,138 l6,-7 l6,7 l6,-7 l6,7" fill="none" stroke="#ffd83a" stroke-width="3.5" stroke-linejoin="round"><animate attributeName="opacity" values="1;.15;1" dur=".22s" repeatCount="indefinite"/></path>`;
  if(s.air){const path=s.airPath||"M206,160 C166,158 126,164 30,166";
    for(let i=0;i<4;i++)g+=`<path d="M0,-5 L8,0 L0,5" transform="scale(-1,1)" fill="none" stroke="${C.air}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" opacity="0"><animateMotion dur="1.1s" begin="${(i*.27).toFixed(2)}s" repeatCount="indefinite" path="${path}"/>${onoff(s.air,D)}</path>`;}
  g+=`</g>
  <circle cx="${L.cx}" cy="${L.cy}" r="${L.r}" fill="none" stroke="#fff" stroke-width="9"/>
  <circle cx="${L.cx}" cy="${L.cy}" r="${L.r+5}" fill="none" stroke="${C.ink}" stroke-width="3"/>
  <circle cx="${L.cx}" cy="${L.cy}" r="${L.r-5}" fill="none" stroke="${C.ink}" stroke-width="1.5" opacity=".35"/>
  <path d="M${L.cx-80},${L.cy-70} A106,106 0 0 1 ${L.cx-20},${L.cy-103}" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`;
  /* voice box on the neck (outside the lens) */
  const vx=236,vy=296;
  g+=`<g><circle cx="${vx}" cy="${vy}" r="13" fill="${s.voice?"#ffcf3f":"#fff"}" stroke="${C.ink}" stroke-width="3"/>`;
  if(s.voice){g+=`<path d="M${vx-7},${vy} l3.5,-6 l3.5,12 l3.5,-12 l3.5,6" fill="none" stroke="${C.ink}" stroke-width="2.5" stroke-linejoin="round"/>`;
    for(let i=0;i<2;i++)g+=`<circle cx="${vx}" cy="${vy}" r="16" fill="none" stroke="#ffb300" stroke-width="3"><animate attributeName="r" values="15;30" dur=".6s" begin="${i*.3}s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur=".6s" begin="${i*.3}s" repeatCount="indefinite"/></circle>`;}
  else g+=`<path d="M${vx-6},${vy-6} L${vx+6},${vy+6} M${vx+6},${vy-6} L${vx-6},${vy+6}" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`;
  g+=`</g>`;
  if(s.labels)g+=`<g font-family="Fredoka,Andika,sans-serif" font-size="14" font-weight="600" fill="${C.ink}">
   <text x="292" y="150" font-size="17">roof</text><path d="M290,146 L250,134" stroke="${C.ink}" stroke-width="2.5"/>
   <text x="292" y="226" font-size="17">tongue</text><path d="M290,222 L236,222" stroke="${C.ink}" stroke-width="2.5"/>
   <text x="-12" y="190" font-size="17">lips</text><path d="M20,185 L60,185" stroke="${C.ink}" stroke-width="2.5"/>
   <text x="-12" y="250" font-size="17">teeth</text><path d="M30,240 L102,196" stroke="${C.ink}" stroke-width="2.5"/>
   <text x="258" y="318" font-size="17">voice</text></g>`;
  if(s.cross)g+=`<g stroke="${C.red}" stroke-width="14" stroke-linecap="round" opacity=".85"><path d="M78,96 L266,284"/><path d="M266,96 L78,284"/></g>`;
  return g+`</svg>`;
}
/* front view */
const FR={n:"M36,64 C52,56 88,56 104,64 C90,78 50,78 36,64 Z",o:"M54,62 C58,48 82,48 86,62 C88,76 80,84 70,84 C60,84 52,76 54,62 Z",
 sq:"M46,58 C56,48 84,48 94,58 C98,70 88,82 70,82 C52,82 42,70 46,58 Z",smile:"M28,60 C48,58 92,58 112,60 C98,80 42,80 28,60 Z",open:"M42,56 C56,44 84,44 98,56 C100,80 86,94 70,94 C54,94 40,80 42,56 Z"};
function front(frames,D,opt){
  opt=opt||{};D=D||3.2;
  return `<svg viewBox="0 0 140 140" class="front" role="img" aria-label="Lips from the front">
   <circle cx="70" cy="70" r="66" fill="${C.skin}" stroke="${C.skinD}" stroke-width="3"/>
   <path d="M14,56 C16,20 50,2 70,4 C96,4 124,20 126,56 C112,34 94,28 70,30 C48,30 28,36 14,56 Z" fill="${C.hair}"/>
   <ellipse cx="48" cy="56" rx="6" ry="7" fill="${C.ink}"/><ellipse cx="92" cy="56" rx="6" ry="7" fill="${C.ink}"/>
   <circle cx="30" cy="80" r="8" fill="${C.cheek}" opacity=".6"/><circle cx="110" cy="80" r="8" fill="${C.cheek}" opacity=".6"/>
   <g transform="translate(0,34)"><path d="${FR[frames[0][1]]}" fill="${C.cav}" stroke="${C.lip}" stroke-width="8" stroke-linejoin="round">${anim("d",frames,D,k=>FR[k])}</path>
   ${opt.teeth?`<path d="M56,58 L84,58 L84,64 L56,64 Z" fill="#fff" opacity="0">${onoff(opt.teeth,D)}</path>`:""}
   ${opt.tongue?`<ellipse cx="70" cy="76" rx="12" ry="5" fill="${C.tongue}" opacity="0">${onoff(opt.tongue,D)}</ellipse>`:""}</g>
  </svg>`;
}
return {draw,front};
})();

const RJ={tongue:[[0,"rest"],[.25,"r"],[.8,"r"],[1,"rest"]],lips:[[0,"n"],[.25,"o"],[.8,"o"],[1,"n"]]};
const ON=[[0,0],[.25,1],[.8,0]];
const JT={tongue:[[0,"rest"],[.2,"jPress"],[.5,"jPress"],[.6,"jOpen"],[.85,"jOpen"],[1,"rest"]],lips:[[0,"n"],[.2,"o"],[.85,"o"],[1,"n"]]};
const SOUNDS={
 r:{say:{en:"red",at:.8},o:Object.assign({voice:true,gap:ON,air:ON,labels:true},RJ),f:[[0,"n"],[.25,"o"],[.8,"o"],[1,"n"]],t:"R: tongue tip UP",c:"Lips make a small O. Lift the tip of your tongue. It does NOT touch the roof. Voice on."},
 rr:{say:{es:"perro",at:.8},o:{tongue:[[0,"rest"],[.25,"tap"],[.8,"tap"],[1,"rest"]],voice:true,touch:{at:"tip",on:ON},trill:true,cross:true},f:[[0,"n"],[1,"n"]],t:"Not the Spanish rr",c:"No shaking and no tapping, like in perro.",bad:1},
 tap:{say:{es:"pero",at:.8},o:{tongue:[[0,"rest"],[.25,"tap"],[.8,"tap"],[1,"rest"]],voice:true,touch:{at:"tip",on:ON},cross:true},f:[[0,"n"],[1,"n"]],t:"Not the r in pero",c:"In very and sorry the tongue does not tap. Use the soft R.",bad:1},
 j:{say:{en:"jam",at:1.7},o:Object.assign({voice:true,touch:{at:"ridge",on:[[0,0],[.2,1],[.55,0]]},air:[[0,0],[.58,1],[.85,0]],labels:true},JT),f:[[0,"n"],[.2,"sq"],[.85,"sq"],[1,"n"]],ft:{teeth:[[0,0],[.2,1],[.85,0]]},t:"J: press, then let go",c:"Push your lips out. The tongue presses behind the top teeth (red), then lets go: j! Voice on."},
 x:{say:{es:"jota",at:.8},o:{tongue:[[0,"rest"],[.25,"x"],[.8,"x"],[1,"rest"]],voice:false,touch:{at:"velum",on:ON},air:ON,airPath:"M236,150 C200,160 140,168 30,166",cross:true},f:[[0,"n"],[.25,"open"],[.8,"open"],[1,"n"]],t:"Not the Spanish jota",c:"The back of the tongue scrapes. In English that sounds like H.",bad:1},
 y:{say:{en:"yes",at:.8},o:{tongue:[[0,"rest"],[.25,"y"],[.8,"y"],[1,"rest"]],voice:true,air:ON,airPath:"M206,140 C170,142 130,160 30,166"},f:[[0,"n"],[.25,"smile"],[.8,"smile"],[1,"n"]],t:"This is Y (yes), not J",c:"For Y the tongue goes up but does NOT touch. Smile a little."},
 ch:{say:{en:"chess",at:1.7},o:Object.assign({voice:false,touch:{at:"ridge",on:[[0,0],[.2,1],[.55,0]]},air:[[0,0],[.58,1],[.85,0]]},JT),f:[[0,"n"],[.2,"sq"],[.85,"sq"],[1,"n"]],ft:{teeth:[[0,0],[.2,1],[.85,0]]},t:"CH: same tongue, no buzz",c:"CH is the same move as J, but only air. Hand on your throat: no buzz."},
 thv:{say:{en:"this",at:.8},o:{tongue:[[0,"rest"],[.25,"th"],[.8,"th"],[1,"rest"]],jaw:9,voice:true,touch:{at:"teeth",on:ON},air:ON,airPath:"M206,160 C166,158 126,162 30,170",labels:true},f:[[0,"n"],[.25,"sq"],[.8,"sq"],[1,"n"]],ft:{teeth:ON,tongue:ON},t:"TH with voice: this, the",c:"Put the tip of your tongue between your teeth. Blow and buzz. It is not a D."},
 thu:{say:{en:"three",at:.8},o:{tongue:[[0,"rest"],[.25,"th"],[.8,"th"],[1,"rest"]],jaw:9,voice:false,touch:{at:"teeth",on:ON},air:ON,airPath:"M206,160 C166,158 126,162 30,170",labels:true},f:[[0,"n"],[.25,"sq"],[.8,"sq"],[1,"n"]],ft:{teeth:ON,tongue:ON},t:"TH with only air: three, think",c:"Tongue between your teeth and blow. You know this one: it is the Z in zapato!"}
};
function figHTML(k){
  const f=SOUNDS[k],e=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  return `<figure class="fig${f.bad?" bad":""}"><div class="pic">${MOUTH3.draw(Object.assign({label:f.t},f.o))}<div class="fv">${MOUTH3.front(f.f,3.2,f.ft)}</div></div>
   <figcaption><b>${e(f.t)}</b>${e(f.c)}<button class="figplay" type="button" data-fig="${k}">▶ Hear “${f.say.en||f.say.es}”${f.say.es?" (español)":""}</button></figcaption></figure>`;
}
/* play: restart the animation and speak exactly when the tongue makes the sound */
let figT=0;
document.addEventListener("click",ev=>{const b=ev.target.closest("[data-fig]");if(!b)return;
  const s=SOUNDS[b.dataset.fig].say;clearTimeout(figT);Voice.stop();
  b.closest(".fig").querySelectorAll("svg").forEach(v=>{try{v.setCurrentTime(0)}catch(e){}});
  figT=setTimeout(()=>s.es?Voice.spanish(s.es):Voice.say(s.en,true),s.at*1000)});
document.head.insertAdjacentHTML("beforeend",`<style>
.figplay{display:block;margin-top:10px;width:100%;min-height:48px;border-radius:14px;border:2px solid var(--ink);background:var(--ink);color:var(--bg);font-weight:700}
.fig.bad .figplay{background:none;color:inherit}
</style>`);
