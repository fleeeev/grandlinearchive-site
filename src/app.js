/* Grand Line Archive home page logic. Needs data.js loaded first. */
{
const {T,SAGAS,ISL,ROUTE,CH,FR,BT,GCOL,TCOL}=GLA;
let tab="c",q="",flt="all";
let bf="all";
const UN=u=>typeof u==="string"?u:u[lang];
const FV=x=>{const a=(x.alt||[]).filter(z=>z.s<=P()).pop();return a?{...x,...a,d:a.d||x.d}:x};

const store={get(k,d){try{const v=localStorage.getItem("gla-"+k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem("gla-"+k,v)}catch(e){}}};
let lang=document.documentElement.lang;if(!T[lang])lang="en";store.set("lang",lang);
let prog=+store.get("prog","11");if(!(prog>=1&&prog<=11))prog=11;
let shield=store.get("shield","1")==="1";
const P=()=>shield?prog:11;
let sel=store.get("sel","foosha");if(!ISL.some(i=>i.k===sel))sel="foosha";

const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const sagaName=i=>T[lang].sagaFmt(SAGAS[i-1].n[lang]);
const byK=k=>ISL.find(i=>i.k===k);

function drawMap(){
  const L=T[lang];
  const pts=ROUTE.map(byK).filter(i=>i.s<=P()).map(i=>i.x+","+i.y).join(" ");
  const quad=[["East Blue",240,205],["North Blue",745,120],["South Blue",240,450],["West Blue",745,450]];
  let h=`<defs><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e5487"/><stop offset="1" stop-color="#083050"/></linearGradient>
  <pattern id="hatch" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="8" stroke="#ffffff" stroke-opacity=".08" stroke-width="3"/></pattern>
  <linearGradient id="rl" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#a82a1f"/><stop offset=".5" stop-color="#e04a3a"/><stop offset="1" stop-color="#a82a1f"/></linearGradient></defs>
  <rect width="1000" height="560" fill="url(#sea)"/>
  <rect y="212" width="1000" height="38" fill="url(#hatch)"/><rect y="310" width="1000" height="38" fill="url(#hatch)"/>
  <rect y="250" width="1000" height="60" fill="#1c74b0" fill-opacity=".45"/>
  <line x1="0" y1="250" x2="1000" y2="250" stroke="#7fc0ea" stroke-opacity=".5"/><line x1="0" y1="310" x2="1000" y2="310" stroke="#7fc0ea" stroke-opacity=".5"/>
  ${quad.map(q=>`<text x="${q[1]}" y="${q[2]}" text-anchor="middle" font-family="Alfa Slab One,Georgia,serif" font-size="26" fill="#ffffff" fill-opacity=".22" style="stroke:none">${q[0]}</text>`).join("")}
  <text x="240" y="372" text-anchor="middle" font-size="15" font-weight="800" fill="#ffc933" letter-spacing="1">Paradise</text>
  <text x="745" y="372" text-anchor="middle" font-size="15" font-weight="800" fill="#ffc933" letter-spacing="1">New World</text>
  <text x="620" y="236" font-size="13" fill="#bcd8ec">Calm Belt</text><text x="620" y="334" font-size="13" fill="#bcd8ec">Calm Belt</text>
  <text x="620" y="285" font-size="13" font-weight="800" fill="#e6f2fa" style="stroke:none" fill-opacity=".5">Grand Line</text>
  <rect x="0" width="22" height="560" fill="url(#rl)"/><rect x="487" width="26" height="560" fill="url(#rl)"/>
  <rect x="986" width="14" height="560" fill="url(#rl)" opacity=".55"/>
  <text transform="translate(500 480) rotate(-90)" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" style="stroke:none">RED LINE</text>
  <polyline class="route" points="${pts}" fill="none" stroke="#ffc933" stroke-width="2.5" stroke-linejoin="round"/>`;
  h+=ISL.map(i=>{
    const hid=i.s>P(),on=i.k===sel;
    const nm=hid?"???":esc(i.n);
    let tx=i.x,ty=i.p==="a"?i.y-14:i.y+24,anc="middle";
    if(i.p==="x"){tx=30;ty=i.y+5;anc="start"}
    if(i.p==="b2"){ty=i.y+50}
    if(i.k==="laugh"){tx=i.x-4;anc="middle";ty=i.y+24}
    return `<g class="isl" tabindex="0" role="button" data-k="${i.k}" aria-label="${nm}">
      ${on?`<circle cx="${i.x}" cy="${i.y}" r="14" fill="none" stroke="#ffc933" stroke-width="2.5"/>`:""}
      <circle class="dot" cx="${i.x}" cy="${i.y}" r="${on?8:6.5}" fill="${hid?"#5f7f99":on?"#ffc933":"#ffffff"}" stroke="#082a45" stroke-width="2"/>
      <text x="${tx}" y="${ty}" text-anchor="${anc}" font-size="13" font-weight="${on?800:700}" fill="${hid?"#8fb0c8":on?"#ffc933":"#ffffff"}">${nm}</text></g>`;
  }).join("");
  $("#world").innerHTML=h;
}

function drawPanel(){
  const L=T[lang],i=byK(sel),hid=i.s>P();
  const chips=ISL.map(x=>`<button data-k="${x.k}" aria-current="${x.k===sel}" ${x.s>P()?"disabled":""}>${x.s>P()?"???":esc(x.n)}</button>`).join("");
  $("#panel").innerHTML=hid
    ?`<h2>???</h2><div class="tags"><span class="tag red">${esc(L.hidT)}</span></div><p>${esc(L.hidX)}</p><div class="small">${esc(L.jump)}</div><div class="chips">${chips}</div>`
    :`<h2>${esc(i.n)}</h2>
      <div class="tags"><span class="tag">${esc(L.sea)}: ${esc(L.seas[i.sea])}</span><span class="tag red">${esc(sagaName(i.s))}</span>${i.arc!=="—"?`<span class="tag">${esc(L.arc)}: ${esc(i.arc)}</span>`:""}</div>
      <p>${esc(i.d[lang])}</p><div class="small">${esc(L.jump)}</div><div class="chips">${chips}</div>`;
}

function drawSagas(){
  const L=T[lang];
  $("#sgrid").innerHTML=SAGAS.map((s,ix)=>{const n=ix+1,lk=n>P();
    return `<article class="saga${lk?" lock":""}"><div class="num">${n}</div><div><h3>${lk?esc(L.locked):esc(sagaName(n))}</h3><ul>${lk?`<li>${esc(L.hidX)}</li>`:s.arcs.map(a=>`<li>${esc(a)}</li>`).join("")}</ul></div></article>`}).join("");
}

function drawText(){
  const L=T[lang];
  document.documentElement.lang=lang;
  document.querySelectorAll("[data-t]").forEach(e=>{const v=L[e.dataset.t];if(typeof v==="string")e.textContent=v});
  document.querySelectorAll(".lang button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===lang));
  $("#prog").innerHTML=SAGAS.map((s,ix)=>`<button type="button" role="radio" data-v="${ix+1}" aria-checked="${ix+1===prog}">${esc(ix===10?sagaName(11)+" / "+L.all:s.n[lang])}</button>`).join("");
  $("#prog").classList.toggle("off",!shield);
  const cur=$("#prog").querySelector("[aria-checked=true]");if(cur)$("#prog").scrollLeft=cur.offsetLeft-$("#prog").offsetLeft-40;
  $("#shield").setAttribute("aria-pressed",shield);$("#shieldTxt").textContent=L.shield;
  $("#plan").innerHTML=L.plan.map(p=>`<li>${esc(p)}</li>`).join("");
}

function drawDb(){
  const L=T[lang],isC=tab==="c";
  document.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-selected",b.dataset.tab===tab));
  $("#q").placeholder=L.qph;
  const keys=isC?["all","sh","pir","gov","oth"]:["all","Paramecia","Zoan","Logia"];
  $("#filt").innerHTML=keys.map(k=>`<button data-f="${k}" aria-pressed="${k===flt}">${esc(k==="all"?L.allF:isC?L.groups[k]:k)}</button>`).join("");
  const src=isC?CH:FR.map(FV),vis=src.filter(x=>x.s<=P()),hid=src.length-vis.length;
  const needle=q.trim().toLowerCase();
  const fruitName=k=>{const f=FR.find(x=>x.k===k);return f&&f.s<=P()?FV(f).n:""};
  const rows=vis.filter(x=>(flt==="all"||(isC?x.g:x.t)===flt)&&(!needle||[x.n,x.d[lang],isC?fruitName(x.f):UN(x.u)].join(" ").toLowerCase().includes(needle)));
  $("#cards").innerHTML=rows.length?rows.map(x=>{
    if(isC){const ini=x.n.replace(/^(Dr\. )/,"").split(/[ .]+/).filter(Boolean).map(w=>w[0]).slice(0,2).join(""),fn=fruitName(x.f);
      return `<article class="card"><div class="av" style="background:${GCOL[x.g]}">${esc(ini)}</div><div><h3><a href="characters/${x.k}/">${esc(x.n)}</a></h3><div class="tags"><span class="tag">${esc(L.groups[x.g])}</span>${fn?`<span class="tag red">${esc(fn)}</span>`:""}</div><p>${esc(x.d[lang])}</p></div></article>`}
    return `<article class="card"><div class="av" style="background:${TCOL[x.t]}">${esc(x.t[0])}</div><div><h3><a href="devil-fruits/${x.k}/">${esc(x.n)}</a></h3><div class="tags"><span class="tag">${esc(x.t)}</span><span class="tag red">${esc(L.user)}: ${esc(UN(x.u))}</span></div><p>${esc(x.d[lang])}</p></div></article>`;
  }).join(""):`<p class="dbnote">${esc(L.empty)}</p>`;
  $("#dbnote").textContent=hid?L.hiddenN(hid):"";
}

function drawBounty(){
  const L=T[lang],fmt=v=>"฿"+Math.round(v).toLocaleString("en-US");
  $("#bfilt").innerHTML=[["all",L.bAll],["sh",L.bSh]].map(b=>`<button data-b="${b[0]}" aria-pressed="${b[0]===bf}">${esc(b[1])}</button>`).join("");
  const pool=BT.filter(x=>bf==="all"||x.sh);
  const vis=pool.map(x=>({...x,v:x.h.filter(p=>p[0]<=P())})).filter(x=>x.v.length).map(x=>({...x,cur:x.v[x.v.length-1]}));
  vis.sort((a,b)=>b.cur[1]-a.cur[1]);
  const top=vis.length?vis[0].cur[1]:1;
  $("#board").innerHTML=vis.map(x=>`<div class="row${x.sh?" sh":""}"><div class="who">${esc(x.n)}<small>${esc(L.after)} ${esc(sagaName(x.cur[0]))}</small></div><div class="track"><div class="bar" style="width:${(x.cur[1]/top*100).toFixed(2)}%"></div></div><div class="amt">${fmt(x.cur[1])}</div>${x.v.length>1?`<div class="hist">${x.v.map(p=>`<span>${fmt(p[1])}</span>`).join("<span>→</span>")}</div>`:""}</div>`).join("");
  const hid=pool.length-vis.length;
  $("#bnote").textContent=hid?L.bHid(hid):"";
}

function render(){drawText();drawMap();drawPanel();drawDb();drawBounty();drawSagas()}
document.querySelectorAll(".tabs button").forEach(b=>b.addEventListener("click",()=>{tab=b.dataset.tab;flt="all";drawDb()}));
$("#filt").addEventListener("click",e=>{const b=e.target.closest("button[data-f]");if(b){flt=b.dataset.f;drawDb()}});
$("#bfilt").addEventListener("click",e=>{const b=e.target.closest("button[data-b]");if(b){bf=b.dataset.b;drawBounty()}});
$("#q").addEventListener("input",e=>{q=e.target.value;drawDb()});

function pick(k){const i=byK(k);if(!i||i.s>P())return;sel=k;store.set("sel",k);drawMap();drawPanel()}
$("#world").addEventListener("click",e=>{const g=e.target.closest(".isl");if(g)pick(g.dataset.k)});
$("#world").addEventListener("keydown",e=>{if(e.key!=="Enter"&&e.key!==" ")return;const g=e.target.closest(".isl");if(g){e.preventDefault();pick(g.dataset.k);const n=$(`.isl[data-k="${g.dataset.k}"]`);if(n)n.focus()}});
$("#panel").addEventListener("click",e=>{const b=e.target.closest("button[data-k]");if(b)pick(b.dataset.k)});
function refresh(){if(byK(sel).s>P())sel="foosha";drawText();drawMap();drawPanel();drawDb();drawBounty();drawSagas()}
$("#prog").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;prog=+b.dataset.v;store.set("prog",prog);refresh()});
$("#shield").addEventListener("click",()=>{shield=!shield;store.set("shield",shield?"1":"0");refresh()});
render();
}
