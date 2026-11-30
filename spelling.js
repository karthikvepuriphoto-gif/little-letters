// ---------- Spelling Blocks (wooden letter cubes, like the Toy Life tray; Amy en-US clips) ----------
(()=>{
const PK="little-letters-spellblocks-v1";
const P=Object.assign({hint:true,cnt:{3:0,4:0,5:0,6:0},seen:{3:[],4:[],5:[],6:[]},len:3},JSON.parse(localStorage.getItem(PK)||"{}"));
const psave=()=>{try{localStorage.setItem(PK,JSON.stringify(P))}catch(e){}};
const WORDS={
3:[["cat","🐱"],["dog","🐶"],["sun","☀️"],["bus","🚌"],["pig","🐷"],["hat","🎩"],["cup","☕"],["bed","🛏️"],["fox","🦊"],["hen","🐔"],["box","📦"],["bee","🐝"],["cow","🐮"],["egg","🥚"],["ant","🐜"],["owl","🦉"],["map","🗺️"],["van","🚐"],["pen","🖊️"],["bat","🦇"]],
4:[["ball","⚽"],["fish","🐟"],["cake","🎂"],["frog","🐸"],["bike","🚲"],["duck","🦆"],["moon","🌙"],["star","⭐"],["tree","🌳"],["kite","🪁"],["lion","🦁"],["bear","🐻"],["boat","⛵"],["milk","🥛"],["door","🚪"],["sock","🧦"],["corn","🌽"],["bell","🔔"],["shoe","👟"],["drum","🥁"]],
5:[["apple","🍎"],["house","🏠"],["horse","🐴"],["tiger","🐯"],["snake","🐍"],["zebra","🦓"],["mouse","🐭"],["clock","⏰"],["bread","🍞"],["truck","🚚"],["train","🚂"],["cloud","☁️"],["sheep","🐑"],["whale","🐳"],["grape","🍇"],["juice","🧃"],["plant","🪴"],["heart","❤️"]],
6:[["rabbit","🐰"],["flower","🌸"],["monkey","🐵"],["turtle","🐢"],["rocket","🚀"],["banana","🍌"],["carrot","🥕"],["cookie","🍪"],["pencil","✏️"],["guitar","🎸"],["orange","🍊"],["parrot","🦜"],["candle","🕯️"],["tomato","🍅"],["castle","🏰"]]};
const AZ="ABCDEFGHIJKLMNOPRSTUVWY";
const rnd=n=>Math.floor(Math.random()*n),shuf=a=>a.map(v=>[Math.random(),v]).sort((p,q)=>p[0]-q[0]).map(p=>p[1]);
let tok=0;const live=t=>t===tok&&$("#spelling").classList.contains("on");

// ---- wood-grain textures drawn on a canvas (no images needed) ----
function grain(base,dark,lines,seed){const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");
 x.fillStyle=base;x.fillRect(0,0,256,256);let s=seed;const r=()=>(s=(s*9301+49297)%233280)/233280;
 for(let i=0;i<lines;i++){const y0=r()*256,a=2+r()*6,f=(1+Math.floor(r()*3))*Math.PI*2/256,ph=r()*6;x.strokeStyle=dark.replace("A",(.05+r()*.16).toFixed(2));x.lineWidth=.6+r()*2.2;
  for(const dy of [-256,0,256]){x.beginPath();for(let X=-4;X<=260;X+=4){const Y=dy+y0+Math.sin(X*f+ph)*a+Math.sin(X*Math.PI*2/256*5+ph*2)*1.2;X<0?x.moveTo(X,Y):x.lineTo(X,Y)}x.stroke()}}
 const im=x.getImageData(0,0,256,256),d=im.data;for(let i=0;i<d.length;i+=4){const n=(r()-.5)*14;d[i]+=n;d[i+1]+=n;d[i+2]+=n}x.putImageData(im,0,0);
 return c.toDataURL("image/png")}
let TX=null;function tex(){if(TX)return TX;TX={cube:grain("#ecc68e","rgba(140,80,30,A)",46,7),cube2:grain("#e2b679","rgba(120,66,24,A)",50,19),tray:grain("#c98c4f","rgba(90,45,12,A)",60,31),dark:grain("#8a5528","rgba(40,18,4,A)",40,43)};
 const r=document.documentElement.style;r.setProperty("--sbw1",`url(${TX.cube})`);r.setProperty("--sbw2",`url(${TX.cube2})`);r.setProperty("--sbtray",`url(${TX.tray})`);r.setProperty("--sbdark",`url(${TX.dark})`);return TX}

// ---- styles ----
const css=`
#spelling{overflow:auto}#sbbody{display:flex;flex-direction:column;flex:1;min-height:0;height:100%;padding:0 8px 8px;box-sizing:border-box}
.sbintro{text-align:center;font-size:24px;font-weight:800;margin:4px 0 12px;color:#8a4b14}
.sblens{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:760px;width:100%;margin:0 auto}
@media (orientation:landscape){.sblens{grid-template-columns:repeat(4,1fr);max-width:1100px}}
.sblen{min-height:150px;border-radius:30px;background:var(--sbtray) center/256px,#c98c4f;color:#4a2508;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;box-shadow:0 7px 0 #7a4a1e,0 10px 18px rgba(0,0,0,.2),inset 0 2px 0 rgba(255,255,255,.35);padding:10px 6px}
.sblen b{font-size:34px;font-weight:900;text-shadow:0 1px 0 rgba(255,230,190,.6)}.sblen small{font-size:20px;font-weight:800}
.sbmini{display:flex;gap:4px}.sbmini i{font-style:normal;width:30px;height:30px;border-radius:7px;background:var(--sbw1) center/120px,#ecc68e;font-size:21px;font-weight:900;line-height:30px;color:#5b3216;box-shadow:inset 0 0 0 1px rgba(90,45,10,.35),0 3px 0 #a8743c}
.sbopts{display:flex;justify-content:center;gap:14px;margin:18px 0 6px;flex-wrap:wrap}.sbopts button{font-size:22px;font-weight:800;padding:0 20px;min-height:64px;background:#fff3c4}
.sbstage{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;position:relative}
.sbtray{position:relative;border-radius:calc(var(--s)*.28);background:var(--sbtray) center/320px,#c98c4f;box-shadow:0 calc(var(--s)*.12) 0 #7a4a1e,0 calc(var(--s)*.2) calc(var(--s)*.4) rgba(60,30,5,.35),inset 0 3px 0 rgba(255,235,200,.45),inset 0 -4px 8px rgba(70,35,8,.35);padding:calc(var(--s)*.22) max(10px,calc(var(--s)*.2)) calc(var(--s)*.18);display:flex;flex-direction:column;align-items:center;gap:calc(var(--s)*.12)}
.sbtray.side{flex-direction:row;align-items:flex-end;gap:calc(var(--s)*.3)}
.sbslotw{display:flex;flex-direction:column;align-items:center}
.sbcard{width:var(--cw);height:var(--ch);background:#fffdf7;border-radius:calc(var(--ch)*.07);box-shadow:0 4px 0 #e6dccb,0 8px 14px rgba(60,30,5,.3);display:flex;flex-direction:column;align-items:center;justify-content:center;transform:perspective(600px) rotateX(7deg);transform-origin:50% 100%;border:3px solid #f3e7d0;box-sizing:border-box;cursor:pointer}
.sbcard .pic{font-size:calc(var(--ch)*.52);line-height:1.1}
.sbcard .wd{font-size:calc(var(--ch)*.15);font-weight:900;letter-spacing:.12em;color:#c9b8a0;margin-top:2px;transition:opacity .3s}
.sbcard.nohint .wd{opacity:0}.sbcard.win .wd{opacity:1;color:#e65100}
.sbslot{width:calc(var(--cw)*1.12);height:calc(var(--s)*.16);margin-top:-4px;border-radius:8px;background:var(--sbdark) center/200px,#6b3f1b;box-shadow:inset 0 3px 6px rgba(0,0,0,.55),0 1px 0 rgba(255,230,190,.4)}
.sbrow{display:flex;gap:calc(var(--s)*.08)}
.sbcol{position:relative;width:calc(var(--s)*1.1);height:calc(var(--s)*2.45);padding:0;background:none;box-shadow:none;border-radius:0;min-width:0;min-height:0}
.sbgroove{position:absolute;left:0;right:0;bottom:0;height:calc(var(--s)*.62);border-radius:calc(var(--s)*.14);background:var(--sbdark) center/200px,#6b3f1b;box-shadow:inset 0 calc(var(--s)*.07) calc(var(--s)*.12) rgba(0,0,0,.6),0 2px 0 rgba(255,230,190,.35)}
.sbgroove span{position:absolute;left:0;right:0;top:4%;text-align:center;font-weight:900;font-size:calc(var(--s)*.34);color:rgba(255,226,180,.28)}
.sbtray.nohint .sbgroove span{display:none}
.sblip{position:absolute;left:-2px;right:-2px;bottom:0;height:calc(var(--s)*.32);border-radius:0 0 calc(var(--s)*.12) calc(var(--s)*.12);background:var(--sbtray) center/320px,#c98c4f;box-shadow:inset 0 2px 0 rgba(255,235,200,.55),inset 0 -2px 4px rgba(70,35,8,.3);z-index:6;pointer-events:none}
.sbmove{position:absolute;left:calc(var(--s)*.05);top:calc(var(--s)*.18);width:var(--s);height:var(--s);transition:transform .55s cubic-bezier(.45,1.6,.55,1);z-index:3}
.sbcol.in .sbmove{transform:translateY(calc(var(--s)*1.08))}
.sbshadow{position:absolute;left:4%;right:4%;bottom:-14%;height:20%;border-radius:50%;background:radial-gradient(rgba(50,20,0,.45),rgba(50,20,0,0) 70%);transition:transform .25s,opacity .25s}
.sbcol.in .sbshadow{opacity:0}
.sblift{width:100%;height:100%;perspective:calc(var(--s)*5)}
.sblift.hop{animation:sbhop .42s ease-out}
@keyframes sbhop{0%{transform:translateY(0)}40%{transform:translateY(calc(var(--s)*-.28))}75%{transform:translateY(calc(var(--s)*.03))}100%{transform:translateY(0)}}
.sbcube{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform .42s cubic-bezier(.3,1.35,.55,1)}
.sbf{position:absolute;inset:0;border-radius:15%;background:var(--sbw1) center/calc(var(--s)*2.6),#ecc68e;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:calc(var(--s)*.66);line-height:1;color:#5b2f12;
 text-shadow:0 1px 0 rgba(255,236,205,.75),0 -1px 1px rgba(45,18,2,.7);box-shadow:inset 0 0 0 1px rgba(110,60,20,.35),inset 0 0 calc(var(--s)*.09) rgba(110,58,16,.55),inset calc(var(--s)*.03) calc(var(--s)*.03) calc(var(--s)*.05) rgba(255,240,215,.55);backface-visibility:hidden;-webkit-backface-visibility:hidden;font-family:"Arial Rounded MT Bold","Nunito",ui-rounded,system-ui,sans-serif}
.sbcube.b2 .sbf{background-image:var(--sbw2)}
.sbf.side{filter:brightness(.82)}.sbf.top{filter:brightness(1.08)}
.sbcore{position:absolute;inset:2%;background:#b98247;border-radius:8%}.sbcore.cy{transform:rotateY(90deg)}.sbcore.cx{transform:rotateX(90deg)}
.sbf.f0{transform:translateZ(calc(var(--s)/2))}.sbf.f1{transform:rotateY(90deg) translateZ(calc(var(--s)/2))}.sbf.f2{transform:rotateY(180deg) translateZ(calc(var(--s)/2))}.sbf.f3{transform:rotateY(-90deg) translateZ(calc(var(--s)/2))}.sbf.top{transform:rotateX(90deg) translateZ(calc(var(--s)/2))}.sbf.bot{transform:rotateX(-90deg) translateZ(calc(var(--s)/2))}
.sbcol.in .sbf.f-front{color:#4a2207}
.sbcol.glow .sbf{box-shadow:inset 0 0 0 3px #ffd54f,inset 0 0 calc(var(--s)*.2) rgba(255,200,40,.8)}
.sbctl{display:flex;justify-content:center;gap:14px;padding:6px 0 2px;flex-wrap:wrap}.sbctl button{min-height:72px;min-width:80px;font-size:34px}
.sbctl .sbnext{font-size:28px;font-weight:900;background:#c8f7c5;padding:0 26px}
.sbctl .hide{display:none}
`;
const st=document.createElement("style");st.textContent=css;document.head.appendChild(st);

function body(h){tok++;GG.tok++;TA.pend=[];try{TA.src&&TA.src.stop()}catch(e){}rStop();$("#sbbody").innerHTML=h}
function bar(back,title){return `<div class="bar"><button data-sbb="${back}">⬅️</button><span class="stitle">${title}</span><span class="sp"></span><span class="stars">⭐ ${S.stars}</span></div>`}
function sfxOn(){return !(typeof D!=="undefined"&&D&&D.sfx===false)}
// wooden "tock" when a cube rolls, deeper "clack" when it drops into the groove
function wood(f,dur,vol){if(!sfxOn())return;const a=ac();if(!a)return;try{if(a.state==="suspended")a.resume()}catch(e){}const t=a.currentTime;
 const o=a.createOscillator(),g=a.createGain();o.type="triangle";o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.55,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+dur+.02);
 const n=a.createBufferSource(),b=a.createBuffer(1,Math.floor(a.sampleRate*.05),a.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,3);
 const bp=a.createBiquadFilter();bp.type="bandpass";bp.frequency.value=f*4;bp.Q.value=2.5;const g2=a.createGain();g2.gain.value=vol*1.6;n.buffer=b;n.connect(bp);bp.connect(g2);g2.connect(a.destination);n.start(t)}
const tock=()=>wood(520+rnd(80),.09,.16),clack=()=>{wood(210,.16,.32);setTimeout(()=>wood(330,.07,.14),70)};

function mini(w){return `<span class="sbmini">${w.toUpperCase().split("").map(c=>`<i>${c}</i>`).join("")}</span>`}
function menu(first){tex();show("spelling","games");
 body(bar("games","🔠 Spelling Blocks")+`
 <div class="sbintro">Pick how many letters!</div>
 <div class="sblens">${[3,4,5,6].map(n=>`<button class="sblen" data-sbn="${n}"><b>${n} letters</b>${mini(WORDS[n][n===3?0:n===4?0:n===5?0:1][0])}<small>⭐ ${P.cnt[n]||0}</small></button>`).join("")}</div>
 <div class="sbopts"><button data-sbh="1">💡 Word hint: ${P.hint?"ON":"OFF"}</button></div>`);
 if(first)setTimeout(()=>{if(live(tok))seq([["sb_intro","Spelling blocks! How many letters do you want?"]])},280)}

let G=null,firstGo=true;
function pick(n){const all=WORDS[n];let seen=P.seen[n]||[];let pool=all.filter(w=>!seen.includes(w[0]));if(!pool.length){seen=[];pool=all}
 if(G&&G.n===n&&pool.length>1)pool=pool.filter(w=>w[0]!==G.w);const w=pool[rnd(pool.length)];seen.push(w[0]);P.seen[n]=seen;psave();return w}
function faces(need){const pool=shuf(AZ.split("").filter(c=>c!==need));const L=pool.slice(0,5);const k=1+rnd(5);L.splice(k,0,need);
 return {L,top:pool[5],bot:pool[6]}}
function play(n){P.len=n;psave();const [w,e]=pick(n);const W=w.toUpperCase();
 body(bar("menu","🔠 Spelling Blocks")+`
 <div class="sbstage" id="sbstage"><div class="sbtray ${P.hint?"":"nohint"}" id="sbtray">
  <div class="sbslotw"><div class="sbcard ${P.hint?"":"nohint"}" id="sbcard"><div class="pic">${e}</div><div class="wd">${W}</div></div><div class="sbslot"></div></div>
  <div class="sbrow" id="sbrow">${W.split("").map((c,i)=>`<button class="sbcol" data-sbc="${i}" aria-label="block ${i+1}">
   <div class="sbgroove"><span>${c}</span></div>
   <div class="sbmove"><div class="sbshadow"></div><div class="sblift"><div class="sbcube ${i%2?"b2":""}">
    <div class="sbcore"></div><div class="sbcore cy"></div><div class="sbcore cx"></div><div class="sbf f0"></div><div class="sbf f1 side"></div><div class="sbf f2"></div><div class="sbf f3 side"></div><div class="sbf top"></div><div class="sbf bot"></div>
   </div></div></div>
   <div class="sblip"></div></button>`).join("")}</div>
 </div></div>
 <div class="sbctl"><button id="sbhear">🔊</button><button id="sbhint">💡</button><button class="sbnext hide" data-sbx="1">Next word ➡️</button><button class="hide" id="sbmenu" data-sbb="menu">📋</button></div>`);
 const t=tok;G={t,n,w,W,e,cubes:W.split("").map(c=>Object.assign({need:c,n:0,done:false,busy:false,q:0},faces(c))),won:false};
 G.cubes.forEach((c,i)=>{c.el=$(`[data-sbc="${i}"]`);c.cube=c.el.querySelector(".sbcube");c.f=[0,1,2,3].map(j=>c.el.querySelector(".f"+j));c.el.querySelector(".top").textContent=c.top;c.el.querySelector(".bot").textContent=c.bot;paint(c,true);orient(c)});
 fit();
 $("#sbhear").onclick=()=>seq([["sb_w_"+w,w]]);$("#sbcard").onclick=()=>seq([["sb_w_"+w,w]]);
 $("#sbhint").onclick=()=>{P.hint=!P.hint;psave();$("#sbtray").classList.toggle("nohint",!P.hint);$("#sbcard").classList.toggle("nohint",!P.hint);toast(P.hint?"💡 Hint on":"💡 Hint off")};
 const intro=[["sb_spell","Let's spell"],["sb_w_"+w,w]];if(firstGo){intro.push(250,["sb_go","Tap a block to turn it. Find the right letter for each spot!"]);firstGo=false}
 setTimeout(()=>{if(live(t))seq(intro)},300)}
function orient(c){c.cube.style.transform=`rotateX(-17deg) rotateY(-16deg) rotateY(${-90*c.n}deg)`}
function paint(c,all){const L=c.L,n=c.n,m=x=>((x%6)+6)%6;
 const set=(pos,li)=>{const f=c.f[(n+pos)%4];f.textContent=L[m(li)];};
 if(all){set(0,n);set(1,n+1);set(3,n+5)}set(2,n+2);
 c.f.forEach((f,j)=>f.classList.toggle("f-front",j===n%4))}
function roll(c){if(c.done||!G||G.won)return;if(c.busy){c.q=1;return}
 c.busy=true;c.n++;orient(c);const L=c.el.querySelector(".sblift");L.classList.remove("hop");void L.offsetWidth;L.classList.add("hop");tock();
 const t=G.t;setTimeout(()=>{if(!G||G.t!==t)return;c.busy=false;paint(c,false);
  if(c.L[c.n%6]===c.need){settle(c)}else if(c.q){c.q=0;roll(c)}},430)}
function settle(c){c.done=true;c.q=0;c.el.classList.add("in");const t=G.t;
 setTimeout(()=>{if(!G||G.t!==t)return;clack();if(G.cubes.every(x=>x.done)){win()}else clip("s_"+c.need.toLowerCase())},360)}
function win(){if(G.won)return;G.won=true;const t=G.t,w=G.w;$("#sbcard").classList.add("win");
 addStar(1);P.cnt[G.n]=(P.cnt[G.n]||0)+1;psave();
 setTimeout(()=>{if(!live(t))return;ding([523,659,784,1046],.07);confetti()},250);
 const glow=i=>G.cubes.forEach((c,j)=>c.el.classList.toggle("glow",j===i));
 const L=G.cubes.map((c,i)=>[()=>glow(i),["s_"+c.need.toLowerCase()],200]).flat();
 seq([350,...L,()=>glow(-1),150,["x_blend","Now say it fast!"],120,()=>G.cubes.forEach(c=>c.el.classList.add("glow")),["sb_w_"+w,w],()=>{G&&G.cubes.forEach(c=>c.el.classList.remove("glow"))},200,["sb_win"+(1+rnd(3)),"Great spelling!"]]);
 $("[data-sbx]").classList.remove("hide");$("#sbmenu").classList.remove("hide")}
function fit(){const sg=$("#sbstage"),tr=$("#sbtray");if(!sg||!tr||!G)return;const W=sg.clientWidth,H=sg.clientHeight,N=G.n;
 const side=W/Math.max(1,H)>1.25;tr.classList.toggle("side",side);let s,ch;
 if(side){s=Math.min(124,(W-40)/(N*1.18+.4+1.9),(H-30)/2.95);ch=Math.min(s*2.3,H-60)}
 else{s=Math.min(124,(W-24)/(N*1.18+.3),(H-50)/(2.85+1.45));ch=Math.max(100,Math.min(Math.max(s*2.1,W*.5),H-s*2.95-60,320))}
 s=Math.max(36,Math.floor(s));tr.style.setProperty("--s",s+"px");tr.style.setProperty("--ch",Math.floor(ch)+"px");tr.style.setProperty("--cw",Math.floor(ch*.82)+"px")}
addEventListener("resize",()=>{if($("#spelling").classList.contains("on"))fit()});
document.addEventListener("click",e=>{
 if(e.target.closest("[data-sbo]")){firstGo=true;menu(true);return}
 const b=e.target.closest("[data-sbb]");if(b){if(b.dataset.sbb==="games"){tok++;rStop();show("games")}else menu(false);return}
 const n=e.target.closest("[data-sbn]");if(n){play(+n.dataset.sbn);return}
 if(e.target.closest("[data-sbh]")){P.hint=!P.hint;psave();e.target.closest("[data-sbh]").textContent="💡 Word hint: "+(P.hint?"ON":"OFF");return}
 if(e.target.closest("[data-sbx]")){play(G?G.n:P.len);return}
 const c=e.target.closest("[data-sbc]");if(c&&G){roll(G.cubes[+c.dataset.sbc])}});
window.LLSB={P,WORDS,menu,play,fit,get G(){return G}};
})();
