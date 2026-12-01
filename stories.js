// ---------- Story Path: sounds -> words -> build -> decodable story (read-along + scratch-to-reveal) -> question -> order -> sticker ----------
(()=>{
const KEY="little-letters-storypath-v1";
const SP=Object.assign({done:{},from:"home"},JSON.parse(localStorage.getItem(KEY)||"{}"));
const ssave=()=>{try{localStorage.setItem(KEY,JSON.stringify({done:SP.done}))}catch(e){}};
const LS=SPD.lessons,PR=SPD.prompts;
const STEPS=[["sounds","🔊","Sounds"],["words","🔤","Words"],["build","🧩","Build"],["story","📖","Story"],["quiz","❓","Think"],["order","🔢","Order"],["reward","🎁","Sticker"]];
const shuf=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
const clean=w=>w.replace(/[^A-Za-z]/g,"").toLowerCase();
const wk=w=>{w=clean(w);return w==="a"?"w_a":"sp_w_"+w};
const sk=l=>"s_"+(l==="ck"?"k":l.toLowerCase());
const P=k=>[k,PR[k]];
let tok=0;const live=t=>t===tok&&$("#storypath").classList.contains("on");
const st=document.createElement("style");st.textContent=`
#storypath{background:linear-gradient(#bfe9ff,#fff3fb 55%,#e6ffd9);overflow:auto}#spbody{display:flex;flex-direction:column;flex:1;min-height:0;padding:0 6px 12px}
.sptitle{font-size:clamp(22px,4.5vw,34px);font-weight:900;background:linear-gradient(90deg,#ff4fa3,#ff9800,#7c4dff);-webkit-background-clip:text;background-clip:text;color:transparent}
.spmapw{position:relative;margin:0 auto;width:min(100%,720px)}
.spmapw svg.trail{position:absolute;left:0;top:0;width:100%;height:100%;pointer-events:none}
.spnode{position:absolute;width:104px;height:104px;margin:-52px 0 0 -52px;border-radius:50%;font-size:50px;display:flex;align-items:center;justify-content:center;border:6px solid #fff;box-shadow:0 7px 0 rgba(0,0,0,.15),0 10px 22px rgba(0,0,0,.15);padding:0;z-index:2}
.spnode.lock{background:#e0e0e0!important;filter:grayscale(1);opacity:.75}
.spnode.cur{animation:spglow 1.3s infinite}@keyframes spglow{0%,100%{box-shadow:0 7px 0 rgba(0,0,0,.15),0 0 0 0 rgba(255,214,0,.9)}50%{box-shadow:0 7px 0 rgba(0,0,0,.15),0 0 0 18px rgba(255,214,0,0)}}
.spnode .n{position:absolute;top:-10px;left:-10px;width:38px;height:38px;border-radius:50%;background:#7c4dff;color:#fff;font-size:20px;font-weight:900;display:flex;align-items:center;justify-content:center;border:3px solid #fff}
.spnode .ok{position:absolute;bottom:-8px;right:-8px;font-size:30px}
.splab{position:absolute;transform:translate(-50%,0);margin-top:58px;font-size:18px;font-weight:800;color:#5e35b1;white-space:nowrap;background:rgba(255,255,255,.85);padding:2px 10px;border-radius:12px;z-index:2}
.spdeco{position:absolute;font-size:38px;opacity:.9;pointer-events:none}
.sptop{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:4px 0 8px}.sptop button{font-size:22px;font-weight:800;padding:0 18px;min-height:64px}
.spsteps{display:flex;justify-content:center;gap:6px;margin:2px 0 8px;flex-wrap:wrap}.spsteps span{width:46px;height:46px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:24px;opacity:.45;box-shadow:0 3px 0 rgba(0,0,0,.1)}
.spsteps span.on{opacity:1;background:#fff59d;transform:scale(1.18)}.spsteps span.done{opacity:1;background:#c8f7c5}
.spcard{flex:1 0 auto;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px}
.sphint{font-size:clamp(20px,3.6vw,28px);font-weight:800;color:#6a1b9a;text-align:center;margin:0}
.spgrid{display:flex;gap:16px;justify-content:center;flex-wrap:wrap}
.splet{width:clamp(110px,24vw,170px);height:clamp(130px,28vw,190px);border-radius:30px;font-size:clamp(64px,13vw,104px);font-weight:900;display:flex;flex-direction:column;align-items:center;justify-content:center;line-height:1}
.splet small{font-size:clamp(28px,5vw,42px)}.splet.done{outline:6px solid #66bb6a}
.spw{min-width:clamp(150px,28vw,230px);min-height:clamp(140px,24vw,190px);border-radius:30px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:8px 14px}
.spw .lt{font-size:clamp(46px,9vw,72px);font-weight:900;letter-spacing:.04em}.spw .lt i{font-style:normal;border-radius:12px;padding:0 3px}.spw .lt i.on{background:#fff59d;color:#d81b60}
.spw .em{font-size:clamp(40px,8vw,60px);height:1.1em;transition:transform .3s}.spw .em.hid{filter:blur(10px) grayscale(1);opacity:.35}.spw.done{outline:6px solid #66bb6a}
.spbpic{font-size:clamp(80px,16vw,130px);line-height:1}
.spslots{display:flex;gap:12px}.spslot{width:clamp(70px,15vw,104px);height:clamp(80px,17vw,116px);border-radius:20px;border:5px dashed #b39ddb;background:rgba(255,255,255,.7);display:flex;align-items:center;justify-content:center;font-size:clamp(46px,10vw,74px);font-weight:900;color:#4a148c}
.spslot.fill{border-style:solid;border-color:#66bb6a;background:#e8f5e9;animation:sppop .35s}
@keyframes sppop{50%{transform:scale(1.18)}}
.sptiles{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}.sptile{width:clamp(74px,16vw,104px);height:clamp(74px,16vw,104px);font-size:clamp(44px,9vw,66px);font-weight:900;border-radius:22px}
.sptile.used{visibility:hidden}.nope{animation:spno .4s}@keyframes spno{25%{transform:translateX(-10px)}75%{transform:translateX(10px)}}
.spbook{flex:1 0 auto;display:grid;grid-template-columns:1fr;gap:12px;align-items:center;justify-items:center}
@media (orientation:landscape){.spbook{grid-template-columns:1.1fr 1fr}}
.spbook .txt{display:flex;flex-direction:column;align-items:center;gap:10px}
.sptext{font-size:clamp(34px,7vw,64px);font-weight:900;line-height:1.35;text-align:center;color:#3e2a73}
@media (orientation:landscape) and (max-height:500px){.sptext{font-size:clamp(30px,10vh,48px)}}
.sptext .pw{display:inline-block;padding:0 6px;border-radius:14px;cursor:pointer;transition:background .15s,transform .15s}.sptext .pw.on{background:#fff176;color:#d81b60;transform:scale(1.08)}.sptext .pw.tapped{text-decoration:underline 4px #b39ddb}
.spbtns{display:flex;gap:12px;flex-wrap:wrap;justify-content:center}.spbtns button{font-size:24px;font-weight:800;padding:0 20px;min-height:68px}
.spbtns .go{background:#ffd54f}.spbtns .ok{background:#c8f7c5}
.spscr{position:relative;width:var(--pw);height:calc(var(--pw)*.75);border-radius:26px;overflow:hidden;box-shadow:0 8px 0 rgba(0,0,0,.12),0 0 0 6px #fff;touch-action:none}
.spscr svg{position:absolute;inset:0;width:100%;height:100%}
.spscr canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:none;transition:opacity .7s;cursor:grab}
.spscr.clear canvas{opacity:0;pointer-events:none}
.spspark{position:fixed;pointer-events:none;font-size:22px;z-index:50;animation:spsp .8s ease-out forwards}@keyframes spsp{to{transform:translate(var(--dx),var(--dy)) scale(.3);opacity:0}}
.spnav{display:flex;justify-content:space-between;align-items:center;padding-top:8px}.spnav button{min-width:90px;min-height:80px;font-size:40px}
.spnav .nx{background:#c8f7c5}.spnav .nx.wait{background:#eee;opacity:.5}.spnav .nx.ready{animation:spglow 1.2s infinite}
.spdots{font-size:22px;letter-spacing:4px}
.spq{font-size:clamp(26px,5vw,40px);font-weight:900;color:#3e2a73;text-align:center}
.spopt{width:clamp(110px,26vw,190px);height:clamp(120px,28vw,200px);border-radius:30px;font-size:clamp(60px,13vw,100px);display:flex;flex-direction:column;align-items:center;justify-content:center}.spopt small{font-size:clamp(22px,4vw,30px);font-weight:800}
.spopt.done{background:#c8f7c5!important;outline:6px solid #43a047}
.spord{display:flex;gap:14px;flex-wrap:wrap;justify-content:center}.spord button{position:relative;width:clamp(140px,28vw,240px);height:calc(clamp(140px,28vw,240px)*.75);padding:0;overflow:hidden;border-radius:22px;background:#fff}
.spord button svg{width:100%;height:100%;display:block}.spord b{position:absolute;top:6px;left:6px;width:44px;height:44px;border-radius:50%;background:#7c4dff;color:#fff;font-size:26px;display:flex;align-items:center;justify-content:center}
.spord button.done{outline:6px solid #43a047}
.spstk{font-size:clamp(110px,26vw,190px);animation:spstk 1.1s cubic-bezier(.3,1.6,.5,1)}@keyframes spstk{0%{transform:scale(0) rotate(-200deg)}100%{transform:scale(1) rotate(0)}}
.spsbk{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:14px;width:100%;max-width:900px;margin:0 auto;background:#fff8e1;border-radius:28px;padding:16px;box-sizing:border-box;box-shadow:inset 0 0 0 4px #ffe082}
.spsbk button{min-height:140px;border-radius:24px;font-size:64px;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#fff}.spsbk button small{font-size:17px;font-weight:800}
.spsbk button.empty{background:transparent;border:4px dashed #ffcc80;box-shadow:none;color:#ffb74d;font-size:48px}
.spbanner{width:100%;min-height:96px;border-radius:30px;background:linear-gradient(90deg,#ff80ab,#ffd54f,#69f0ae,#80d8ff);font-size:34px;font-weight:900;color:#4a148c;display:flex;flex-direction:column;align-items:center;justify-content:center;margin:4px 0 12px}.spbanner small{font-size:18px;font-weight:800}
@media (orientation:landscape) and (max-height:560px){
 .spsteps{margin:0 0 4px}.spsteps span{width:34px;height:34px;font-size:18px}.spcard{gap:8px}.sphint{font-size:20px}
 .splet{height:clamp(100px,36vh,170px);width:clamp(96px,30vh,150px);font-size:clamp(56px,20vh,90px)}.splet small{font-size:28px}
 .spw{min-height:clamp(100px,34vh,170px)}.spw .lt{font-size:clamp(36px,13vh,60px)}.spw .em{font-size:clamp(30px,11vh,52px)}
 .spbpic{font-size:clamp(50px,15vh,90px)}.spslot{height:clamp(56px,16vh,90px);width:clamp(52px,14vh,84px);font-size:clamp(36px,11vh,60px)}.sptile{width:clamp(56px,15vh,84px);height:clamp(56px,15vh,84px);font-size:clamp(34px,10vh,56px)}
 .spopt{height:clamp(100px,34vh,180px);width:clamp(100px,30vh,170px);font-size:clamp(50px,17vh,90px)}.spq{font-size:clamp(22px,7vh,36px)}
 .spord button{width:clamp(140px,40vh,240px);height:calc(clamp(140px,40vh,240px)*.75)}.spstk{font-size:clamp(70px,24vh,160px)}
 .spnav{padding-top:4px}.spnav button{min-height:64px;min-width:80px;font-size:32px}.spbtns button{min-height:60px;font-size:20px}}
`;document.head.appendChild(st);

// ---------- art: colorful scenes in SVG ----------
const BG={
 room:`<rect width="400" height="300" fill="#ffe0b2"/><rect y="215" width="400" height="85" fill="#bc8a5f"/><rect y="212" width="400" height="6" fill="#8d6e63"/><rect x="30" y="40" width="110" height="90" rx="10" fill="#81d4fa" stroke="#fff" stroke-width="8"/><line x1="85" y1="40" x2="85" y2="130" stroke="#fff" stroke-width="6"/><circle cx="330" cy="70" r="26" fill="#fff59d"/><rect x="326" y="96" width="8" height="40" fill="#8d6e63"/>`,
 park:`<defs><linearGradient id="gs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fc3f7"/><stop offset="1" stop-color="#b3e5fc"/></linearGradient></defs><rect width="400" height="300" fill="url(#gs)"/><ellipse cx="90" cy="60" rx="48" ry="20" fill="#fff"/><ellipse cx="300" cy="40" rx="38" ry="15" fill="#fff" opacity=".9"/><path d="M0 210 Q100 180 200 205 T400 200 V300 H0Z" fill="#7cb342"/><path d="M0 240 Q120 220 240 240 T400 235 V300 H0Z" fill="#9ccc65"/><text x="40" y="262" font-size="22">🌼</text><text x="350" y="275" font-size="22">🌷</text>`,
 farm:`<rect width="400" height="300" fill="#b3e5fc"/><ellipse cx="320" cy="55" rx="44" ry="18" fill="#fff"/><path d="M0 200 H400 V300 H0Z" fill="#aed581"/><g stroke="#a1887f" stroke-width="7"><line x1="0" y1="185" x2="400" y2="185"/><line x1="0" y1="165" x2="400" y2="165"/></g><g fill="#8d6e63"><rect x="20" y="150" width="10" height="55"/><rect x="120" y="150" width="10" height="55"/><rect x="270" y="150" width="10" height="55"/><rect x="370" y="150" width="10" height="55"/></g><path d="M30 70 L70 40 L110 70 V130 H30Z" fill="#e53935"/><rect x="58" y="95" width="24" height="35" fill="#fff"/>`,
 pond:`<rect width="400" height="300" fill="#81d4fa"/><ellipse cx="100" cy="50" rx="44" ry="17" fill="#fff"/><path d="M0 170 Q200 150 400 170 V300 H0Z" fill="#8bc34a"/><ellipse cx="200" cy="240" rx="185" ry="55" fill="#29b6f6"/><ellipse cx="200" cy="240" rx="150" ry="38" fill="#4fc3f7"/><text x="20" y="200" font-size="30">🌾</text><text x="350" y="205" font-size="30">🌾</text>`,
 road:`<rect width="400" height="300" fill="#ffe082"/><circle cx="330" cy="60" r="30" fill="#fff176"/><path d="M0 170 Q120 120 250 165 T400 150 V300 H0Z" fill="#81c784"/><rect y="215" width="400" height="60" fill="#616161"/><g fill="#fff"><rect x="20" y="242" width="50" height="7" rx="3"/><rect x="120" y="242" width="50" height="7" rx="3"/><rect x="220" y="242" width="50" height="7" rx="3"/><rect x="320" y="242" width="50" height="7" rx="3"/></g>`,
 sky:`<defs><linearGradient id="gk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7e57c2"/><stop offset=".5" stop-color="#4fc3f7"/><stop offset="1" stop-color="#e1f5fe"/></linearGradient></defs><rect width="400" height="300" fill="url(#gk)"/>`};
function scene(sc,uid){let s=`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">`+BG[sc[0]].replace(/id="g(.)"/g,`id="g$1${uid}"`).replace(/url\(#g(.)\)/g,`url(#g$1${uid})`);
 for(const it of sc[1]){if(Array.isArray(it)){const [e,x,y,z,r]=it;s+=`<text x="${x}" y="${y}" font-size="${z}" text-anchor="middle" dominant-baseline="central"${r?` transform="rotate(${r} ${x} ${y})"`:""}>${e}</text>`}
  else if(it.r){const [x,y,w,h,c,rx]=it.r;s+=`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx||0}" fill="${c}"/>`}
  else if(it.el){const [cx,cy,rx,ry,c]=it.el;s+=`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${c}"/>`}}
 return s+"</svg>"}

function body(h){tok++;GG.tok++;rStop();TA.pend=[];try{TA.src&&TA.src.stop()}catch(e){}$("#spbody").innerHTML=h;$("#storypath").scrollTop=0}
function bar(back,title){return `<div class="bar"><button data-spb="${back}">${back==="home"?"🏠":"⬅️"}</button><span class="sptitle">${title}</span><span class="sp"></span><span class="stars">⭐ ${S.stars}</span></div>`}
const unlocked=i=>i===0||!!SP.done[LS[i-1].id];
const COL=["#ffd6e8","#d6f5ff","#fff3c4","#dcf7d4","#e8dcff","#ffe0cc"];

// ---------- the path map ----------
function map(first){show("storypath","write");
 const W=Math.min(($("#storypath").clientWidth||innerWidth)-24,720),N=LS.length,gap=150,H=110+N*gap;
 const pts=LS.map((_,i)=>[W/2+Math.sin(i*1.25)*W*.3,80+i*gap]);
 let d=`M${pts[0][0]},${pts[0][1]}`;for(let i=1;i<N;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i];d+=` C${x0},${y0+gap*.55} ${x1},${y1-gap*.55} ${x1},${y1}`}
 const cur=LS.findIndex((l,i)=>unlocked(i)&&!SP.done[l.id]);
 const deco=["🌳","🌷","🍄","🌈","🦋","🌻","☁️","🐝","🌳","🌼"];
 body(bar("back","🗺️ Story Path")+`<div class="sptop"><button data-spk="1" style="background:#ffe082">📒 Sticker book ${Object.keys(SP.done).length}/${N}</button></div>
 <div class="spmapw" style="height:${H}px"><svg class="trail" viewBox="0 0 ${W} ${H}"><path d="${d}" fill="none" stroke="#fff" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#ffcc80" stroke-width="12" stroke-dasharray="2 24" stroke-linecap="round"/></svg>
 ${pts.map(([x,y],i)=>{const l=LS[i],lk=!unlocked(i),dn=SP.done[l.id];return `<button class="spnode ${lk?"lock":""} ${i===cur?"cur":""}" data-spl="${i}" style="left:${x}px;top:${y}px;background:${COL[i%6]}"><span class="n">${i+1}</span>${lk?"🔒":l.e}${dn?'<span class="ok">✅</span>':""}</button><div class="splab" style="left:${x}px;top:${y}px">${l.t}</div>`}).join("")}
 ${pts.map(([x,y],i)=>`<span class="spdeco" style="left:${x>W/2?Math.max(4,x-W*.42):Math.min(W-44,x+W*.3)}px;top:${y-20}px">${deco[i]}</span>`).join("")}</div>`);
 if(first)setTimeout(()=>{if(live(tok))seq([P("sp_intro")])},300);
 if(cur>2)setTimeout(()=>{const n=$(`[data-spl="${cur}"]`);n&&n.scrollIntoView({block:"center"})},50)}

function book(){show("storypath","write");
 body(bar("map","📒 Sticker Book")+`<p class="sphint">Read stories to fill your book!</p><div class="spsbk">${LS.map((l,i)=>SP.done[l.id]?`<button data-sps="${i}">${l.e}<small>${l.t}</small></button>`:`<button class="empty" data-spl="${i}">?<small>${i+1}</small></button>`).join("")}</div>`);
 seq([300,P("sp_book")])}

// ---------- a lesson ----------
let G=null;
function lesson(i,step=0,page=0){const l=LS[i];G={i,l,step,page,t:0,ready:false};render()}
function stepsBar(){return `<div class="spsteps">${STEPS.map(([k,e],j)=>`<span class="${j===G.step?"on":j<G.step?"done":""}" title="${STEPS[j][2]}">${e}</span>`).join("")}</div>`}
function nav(inner){return bar("map",G.l.e+" "+G.l.t)+stepsBar()+inner+`<div class="spnav"><button data-spv="-1">⬅️</button><span class="spdots" id="spdots"></span><button class="nx wait" id="spnx" data-spv="1">➡️</button></div>`}
function ready(say=true){if(!G||G.ready)return;G.ready=true;const n=$("#spnx");if(n){n.classList.remove("wait");n.classList.add("ready")}ding([660,880],.07)}
function move(d){if(!G)return;const k=STEPS[G.step][0];
 if(d>0&&!G.ready){boop();const n=$("#spnx");n&&(n.classList.add("nope"),setTimeout(()=>n.classList.remove("nope"),400));return}
 if(k==="story"){const np=G.page+d;if(np>=0&&np<G.l.pages.length){G.page=np;G.ready=false;render();return}}
 if(d<0&&G.step===0){map();return}
 G.step=Math.max(0,Math.min(STEPS.length-1,G.step+d));G.page=d<0&&STEPS[G.step][0]==="story"?G.l.pages.length-1:0;G.ready=false;render()}
function render(){const k=STEPS[G.step][0];({sounds,words,build,story,quiz,order,reward})[k]();G.t=tok}

function sounds(){const L=G.l.letters,heard=new Set();
 body(nav(`<div class="spcard"><p class="sphint">🔊 Tap each letter to hear its sound!</p><div class="spgrid">${L.map((c,j)=>`<button class="splet" style="background:${COL[j]}" data-sl="${c}">${c}<small>${(LBY[c==="ck"?"k":c]||{}).e||""}</small></button>`).join("")}</div></div>`));
 const t=tok;$("#spbody").querySelectorAll("[data-sl]").forEach(b=>b.onclick=()=>{const c=b.dataset.sl,kw=c==="ck"?null:LBY[c];b.classList.add("done");heard.add(c);
  const s=[[sk(c)],300,[sk(c)]];if(kw)s.push(250,["x_as_in","as in"],100,[wkey(kw.kw),kw.kw]);seq(s).then(()=>{if(live(t)&&heard.size===L.length)ready()})});
 setTimeout(()=>{if(live(t))seq([P("sp_sounds")])},300)}

function words(){const W=G.l.words,done=new Set();
 body(nav(`<div class="spcard"><p class="sphint">🔤 Tap a word. Sound it out!</p><div class="spgrid">${W.map(([w,e],j)=>`<button class="spw" style="background:${COL[(j+2)%6]}" data-sw="${j}"><span class="lt">${w.split("").map(c=>`<i>${c}</i>`).join("")}</span><span class="em hid">${e}</span></button>`).join("")}</div></div>`));
 const t=tok;$("#spbody").querySelectorAll("[data-sw]").forEach(b=>b.onclick=()=>{const [w]=W[+b.dataset.sw],is=[...b.querySelectorAll("i")];
  seq([...w.split("").flatMap((c,j)=>[()=>{is.forEach((x,k)=>x.classList.toggle("on",k===j))},[sk(c)],200]),()=>is.forEach(x=>x.classList.add("on")),["x_blend","Now say it fast!"],100,[wk(w),w],()=>{is.forEach(x=>x.classList.remove("on"));b.querySelector(".em").classList.remove("hid");b.classList.add("done");done.add(w);if(done.size===W.length)ready()}])});
 setTimeout(()=>{if(live(t))seq([P("sp_words")])},300)}

function build(){const w=G.l.build,em=(G.l.words.find(x=>x[0]===w)||[0,G.l.e])[1],ls=w.split("");
 const extra=shuf("abcdefghijklmnoprstuvw".split("").filter(c=>!ls.includes(c))).slice(0,2);const tiles=shuf([...ls,...extra]);let k=0;
 body(nav(`<div class="spcard"><p class="sphint">🧩 Build the word!</p><button class="spbpic" id="spbp" style="background:none;box-shadow:none">${em}</button>
 <div class="spslots">${ls.map((_,j)=>`<div class="spslot" data-j="${j}"></div>`).join("")}</div>
 <div class="sptiles">${tiles.map((c,j)=>`<button class="sptile" style="background:${COL[j%6]}" data-st="${j}">${c}</button>`).join("")}</div>
 <button class="go" data-sbo="1" id="spsb" style="font-size:20px;font-weight:800;min-height:60px;padding:0 16px;background:#ffe0b2;display:none">🧱 More in Spelling Blocks</button></div>`));
 const t=tok,hear=()=>seq([[wk(w),w]]);$("#spbp").onclick=hear;
 $("#spbody").querySelectorAll("[data-st]").forEach(b=>b.onclick=()=>{if(k>=ls.length)return;const c=tiles[+b.dataset.st];
  if(c===ls[k]){b.classList.add("used");const s=$(`.spslot[data-j="${k}"]`);s.textContent=c;s.classList.add("fill");k++;
   if(k===ls.length){seq([[wk(w),w],P("sp_good")]);ready();$("#spsb").style.display=""}else clip(sk(c))}
  else{b.classList.add("nope");boop();setTimeout(()=>b.classList.remove("nope"),400);seq([[sk(ls[k])]])}});
 setTimeout(()=>{if(live(t))seq([P("sp_build"),200,[wk(w),w]])},300)}

function story(){const l=G.l,p=G.page,pg=l.pages[p],ws=pg.s.split(" ");
 body(nav(`<div class="spbook"><div class="txt"><div class="sptext" id="sptx">${ws.map((w,j)=>`<span class="pw" data-j="${j}">${w}</span>`).join(" ")}</div>
 <div class="spbtns"><button class="go" id="spra">▶️ Read to me</button><button class="ok" id="spir">👍 I read it!</button></div></div>
 <div class="spscr" id="spscr">${scene(pg.sc,"p"+p)}<canvas id="spcv"></canvas></div></div>`));
 $("#spdots").textContent=l.pages.map((_,j)=>j===p?"🔵":"⚪").join("");
 const t=tok,sp=[...$("#sptx").children],tapped=new Set();G.read=false;G.revealed=false;
 const size=()=>{const land=innerWidth>innerHeight*1.1,avH=innerHeight-(land?(innerHeight<500?150:190):420),avW=land?innerWidth*.44:innerWidth-30;const pw=Math.max(200,Math.min(avW,avH/.75,620));$("#spscr").style.setProperty("--pw",pw+"px")};size();
 const markRead=()=>{if(G.read)return;G.read=true;$("#spcv").dataset.read="1";if(live(t))setTimeout(()=>{if(live(t)&&!G.revealed)seq([P("sp_scratch")])},250)};
 sp.forEach((s,j)=>s.onclick=()=>{rStop();sp.forEach(x=>x.classList.remove("on"));s.classList.add("on","tapped");tapped.add(j);clip(wk(ws[j]),clean(ws[j])).then(()=>{s.classList.remove("on")});if(tapped.size===ws.length)markRead()});
 $("#spra").onclick=()=>readAlong(`sp_${l.id}_${p}`,pg.s,sp).then(ok=>{if(ok&&live(t))markRead()});
 $("#spir").onclick=()=>{ding([523,659],.06);markRead()};
 scratch($("#spcv"),$("#spscr"),()=>{G.revealed=true;ding([784,988,1175],.07);seq([P("sp_wow")]);ready()},()=>G.read);
 if(p===0)setTimeout(()=>{if(live(t))seq([["sp_t_"+l.id,l.t],250,P("sp_read")])},300)}
// sentence clip with word-by-word highlight timed to the audio
async function readAlong(name,text,spans){rStop();const my=++rTok;let dur=0;try{const b=await abuf(name);dur=b.duration}catch(e){}
 const ws=text.split(" "),wt=ws.map(w=>clean(w).length+1.6),tot=wt.reduce((a,b)=>a+b,0);const D=(dur||ws.length*.55)*1000,lead=80;let acc=0;
 const hl=j=>spans.forEach((s,k)=>s.classList.toggle("on",k===j));
 ws.forEach((_,j)=>{const at=lead+acc/tot*D*.94;acc+=wt[j];setTimeout(()=>{if(my===rTok)hl(j)},at)});
 const pr=dur?clip(name,text):(say(text),wait(D));await pr;await wait(dur?0:200);if(my!==rTok&&dur)return false;hl(-1);return true}
// sparkly scratch-off coating on a canvas
function scratch(cv,box,onDone,canGo){const dpr=Math.min(2,devicePixelRatio||1);let w=0,h=0,x=null,moves=0,done=false,last=null,lastSnd=0;
 const paint=()=>{const r=box.getBoundingClientRect();w=r.width;h=r.height;cv.width=w*dpr;cv.height=h*dpr;x=cv.getContext("2d");x.setTransform(dpr,0,0,dpr,0,0);
  const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,"#b388ff");g.addColorStop(.35,"#ff80ab");g.addColorStop(.7,"#ffd180");g.addColorStop(1,"#80d8ff");x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<70;i++){x.fillStyle=`rgba(255,255,255,${.25+Math.random()*.6})`;const sx=Math.random()*w,sy=Math.random()*h,sz=1+Math.random()*3;x.beginPath();x.arc(sx,sy,sz,0,7);x.fill()}
  x.font=`${Math.round(Math.min(w,h)*.16)}px sans-serif`;x.textAlign="center";x.textBaseline="middle";for(let i=0;i<9;i++)x.fillText(["⭐","✨","💫"][i%3],w*(.1+.8*Math.random()),h*(.1+.8*Math.random()));
  x.fillStyle="#fff";x.strokeStyle="rgba(106,27,154,.6)";x.lineWidth=6;x.font=`900 ${Math.round(Math.min(w*.11,h*.15))}px ui-rounded,system-ui,sans-serif`;x.strokeText("✨ Scratch me! ✨",w/2,h/2);x.fillText("✨ Scratch me! ✨",w/2,h/2)};
 paint();
 const pos=e=>{const r=cv.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top]};
 const sparkle=(cx,cy)=>{const s=document.createElement("span");s.className="spspark";s.textContent=["✨","⭐","💖","🌟"][Math.floor(Math.random()*4)];s.style.left=cx-10+"px";s.style.top=cy-10+"px";s.style.setProperty("--dx",(Math.random()-.5)*80+"px");s.style.setProperty("--dy",(-20-Math.random()*60)+"px");document.body.appendChild(s);setTimeout(()=>s.remove(),850)};
 const fx=()=>{const now=performance.now();if(now-lastSnd<110)return;lastSnd=now;const a=ac();if(!a||(D&&D.sfx===false))return;const t=a.currentTime,o=a.createOscillator(),g=a.createGain();o.type="sine";o.frequency.value=1200+Math.random()*900;g.gain.setValueAtTime(.04,t);g.gain.exponentialRampToValueAtTime(.0001,t+.12);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.13)};
 const check=()=>{const d=x.getImageData(0,0,cv.width,cv.height).data;let n=0,c=0;const st=Math.max(4,Math.floor(cv.width/40))*4;for(let i=3;i<d.length;i+=st){n++;if(d[i]<20)c++}return c/n};
 const finish=()=>{if(done)return;done=true;box.classList.add("clear");onDone()};
 const R=()=>Math.max(26,Math.min(w,h)*.11);
 const stroke=(a,b)=>{x.globalCompositeOperation="destination-out";x.lineCap="round";x.lineJoin="round";x.lineWidth=R()*2;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.stroke();x.beginPath();x.arc(b[0],b[1],R(),0,7);x.fill();x.globalCompositeOperation="source-over"};
 let down=false;
 cv.addEventListener("pointerdown",e=>{e.preventDefault();if(done)return;if(!canGo()){boop();toast("📖 Read first, then scratch!");seq([P("sp_readfirst")]);box.classList.add("nope");setTimeout(()=>box.classList.remove("nope"),400);return}down=true;last=pos(e);stroke(last,last);try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener("pointermove",e=>{if(!down||done)return;e.preventDefault();const p=pos(e);stroke(last,p);last=p;fx();if(Math.random()<.35)sparkle(e.clientX,e.clientY);if(++moves%8===0&&check()>.5)finish()});
 const up=()=>{if(down&&!done&&check()>.5)finish();down=false};cv.addEventListener("pointerup",up);cv.addEventListener("pointercancel",up);
 cv._finish=finish;cv._pct=check}

function quiz(){const l=G.l,o=shuf(l.q.o.map((v,j)=>[...v,j]));
 body(nav(`<div class="spcard"><div class="spq">❓ ${l.q.q}</div><button class="go" id="spqh" style="font-size:24px;min-height:60px;padding:0 18px;background:#fff3c4">🔊 Hear it</button><div class="spgrid">${o.map(([w,e,j],k)=>`<button class="spopt" style="background:${COL[(k+1)%6]}" data-qa="${j}">${e}<small>${w}</small></button>`).join("")}</div></div>`));
 const t=tok,hear=()=>seq([["sp_q_"+l.id,l.q.q]]);$("#spqh").onclick=hear;
 $("#spbody").querySelectorAll("[data-qa]").forEach(b=>b.onclick=()=>{if(G.ready)return;const j=+b.dataset.qa,w=l.q.o[j][0];
  if(j===0){b.classList.add("done");seq([[wk(w),w],P("sp_yes")]);confetti();ready()}else{b.classList.add("nope");boop();seq([[wk(w),w],P("sp_try")]);setTimeout(()=>b.classList.remove("nope"),450)}});
 setTimeout(()=>{if(live(t))hear()},300)}

function order(){const l=G.l,o=shuf(l.pages.map((_,j)=>j));let k=0;
 body(nav(`<div class="spcard"><p class="sphint">🔢 What happened first? Tap the pictures in order!</p><div class="spord">${o.map(j=>`<button data-so="${j}">${scene(l.pages[j].sc,"o"+j)}</button>`).join("")}</div></div>`));
 const t=tok;$("#spbody").querySelectorAll("[data-so]").forEach(b=>b.onclick=()=>{if(b.classList.contains("done")||k>=l.pages.length)return;const j=+b.dataset.so;
  if(j===k){b.classList.add("done");b.insertAdjacentHTML("beforeend",`<b>${k+1}</b>`);readAlong(`sp_${l.id}_${j}`,l.pages[j].s,[]);k++;if(k===l.pages.length){setTimeout(()=>{if(live(t))seq([P("sp_good")])},1800);ready()}}
  else{b.classList.add("nope");boop();setTimeout(()=>b.classList.remove("nope"),450)}});
 setTimeout(()=>{if(live(t))seq([P("sp_order")])},300)}

function reward(){const l=G.l,first=!SP.done[l.id];SP.done[l.id]=1;ssave();const nx=G.i+1<LS.length?G.i+1:-1;
 body(bar("map",l.e+" "+l.t)+stepsBar()+`<div class="spcard"><p class="sphint">🎉 You read “${l.t}”!</p><div class="spstk">${l.e}</div><p class="sphint">New sticker for your book!</p>
 <div class="spbtns"><button class="ok" data-spk="1">📒 Sticker book</button>${nx>=0?`<button class="go" data-spl="${nx}">➡️ Next story</button>`:""}<button data-spm="1">🗺️ Map</button></div></div>`);
 confetti();ding([523,659,784,1046,1318],.08);if(first)addStar(2);setTimeout(()=>confetti(),900);seq([300,P("sp_sticker")])}

function open(from){SP.from=from||"home";map(true)}
addEventListener("resize",()=>{if(!$("#storypath").classList.contains("on"))return;if(G&&$("#spscr")){const s=$("#spscr");const land=innerWidth>innerHeight*1.1,avH=innerHeight-(land?(innerHeight<500?150:190):420),avW=land?innerWidth*.44:innerWidth-30;s.style.setProperty("--pw",Math.max(200,Math.min(avW,avH/.75,620))+"px")}else if(!G)map()});
document.addEventListener("click",e=>{
 const o=e.target.closest("[data-spo]");if(o){open(o.dataset.spo);return}
 const b=e.target.closest("[data-spb]");if(b){const g=b.dataset.spb;if(g==="back"){G=null;tok++;rStop();SP.from==="read"?openRead():home()}else{G=null;map()}return}
 if(e.target.closest("[data-spm]")){G=null;map();return}
 if(e.target.closest("[data-spk]")){G=null;book();return}
 const l=e.target.closest("[data-spl]");if(l){const i=+l.dataset.spl;if(!unlocked(i)){boop();toast("🔒 Finish story "+i+" first!");seq([P("sp_locked")]);return}lesson(i);return}
 const s=e.target.closest("[data-sps]");if(s){const i=+s.dataset.sps;lesson(i,3,0);return}
 const v=e.target.closest("[data-spv]");if(v&&G){move(+v.dataset.spv)}});
window.LLSP={SP,LS,scene,map,lesson,book,open,get G(){return G},ready};
})();
