/* Grand Line Archive: daily mystery character. Needs data.js loaded first. */
{
const {T,SAGAS,CH,FR,BT}=GLA;
const TRIES=6, START=Date.UTC(2026,11,15); // puzzle #1 = 15 Dec 2026 (Malaysia time)

const Q={
en:{intro:"A new mystery character every day. Each wrong guess reveals another clue. You have 6 tries.",
  ph:"Type a character name",go:"Guess",clue:"Clue",group:"Group",first:"First appears",fruit:"Devil Fruit",noFruit:"No Devil Fruit",
  bounty:"Latest bounty",noBounty:"No known bounty",initials:"Initials",about:"About them",
  over1b:"over ฿1 billion",over100m:"฿100 million to ฿1 billion",under100m:"under ฿100 million",
  yes:"same",no:"different",earlier:"mystery character appears earlier",later:"mystery character appears later",same:"same saga",
  win:n=>`Got it in ${n}!`,lose:"Out of tries.",was:"Today's character:",streak:"Streak",played:"Played",next:"Next character in",
  share:"Share result",copied:"Copied",unknown:"Pick a name from the list.",dup:"You already guessed that.",
  spoil:"Today's character first appears after your spoiler setting.",show:"Play anyway",
  shareTxt:(n,r)=>`Grand Line Archive daily character #${n} ${r}`},
ms:{intro:"Watak misteri baru setiap hari. Setiap kali salah, satu klu baru keluar. Kau ada 6 cubaan.",
  ph:"Taip nama watak",go:"Teka",clue:"Klu",group:"Kumpulan",first:"Mula muncul",fruit:"Buah Iblis",noFruit:"Tiada Buah Iblis",
  bounty:"Bounty terkini",noBounty:"Tiada bounty diketahui",initials:"Huruf awal",about:"Pasal dia",
  over1b:"lebih ฿1 bilion",over100m:"฿100 juta hingga ฿1 bilion",under100m:"bawah ฿100 juta",
  yes:"sama",no:"lain",earlier:"watak misteri muncul lebih awal",later:"watak misteri muncul lebih lewat",same:"saga sama",
  win:n=>`Betul dalam ${n} cubaan!`,lose:"Cubaan dah habis.",was:"Watak hari ni:",streak:"Streak",played:"Dimainkan",next:"Watak seterusnya dalam",
  share:"Share result",copied:"Dah copy",unknown:"Pilih nama dari senarai.",dup:"Kau dah teka nama tu.",
  spoil:"Watak hari ni muncul selepas tetapan spoiler kau.",show:"Main juga",
  shareTxt:(n,r)=>`Teka Watak Harian Grand Line Archive #${n} ${r}`},
id:{intro:"Karakter misteri baru setiap hari. Setiap tebakan salah membuka satu petunjuk baru. Kamu punya 6 kesempatan.",
  ph:"Ketik nama karakter",go:"Tebak",clue:"Petunjuk",group:"Kelompok",first:"Pertama muncul",fruit:"Buah Iblis",noFruit:"Tanpa Buah Iblis",
  bounty:"Bounty terbaru",noBounty:"Tidak ada bounty diketahui",initials:"Huruf awal",about:"Tentang dia",
  over1b:"lebih dari ฿1 miliar",over100m:"฿100 juta sampai ฿1 miliar",under100m:"di bawah ฿100 juta",
  yes:"sama",no:"beda",earlier:"karakter misteri muncul lebih awal",later:"karakter misteri muncul lebih akhir",same:"saga sama",
  win:n=>`Benar dalam ${n} tebakan!`,lose:"Kesempatan habis.",was:"Karakter hari ini:",streak:"Streak",played:"Dimainkan",next:"Karakter berikutnya dalam",
  share:"Bagikan hasil",copied:"Tersalin",unknown:"Pilih nama dari daftar.",dup:"Kamu sudah menebak itu.",
  spoil:"Karakter hari ini muncul setelah pengaturan spoiler kamu.",show:"Main saja",
  shareTxt:(n,r)=>`Tebak Karakter Harian Grand Line Archive #${n} ${r}`}
};

const store={get(k,d){try{const v=localStorage.getItem("gla-"+k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem("gla-"+k,v)}catch(e){}}};
let lang=document.documentElement.lang;if(!Q[lang])lang="en";
const L=Q[lang],TL=T[lang];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const P=()=>{let p=+store.get("prog","11");if(!(p>=1&&p<=11))p=11;return store.get("shield","1")==="1"?p:11};
const sagaName=i=>TL.sagaFmt(SAGAS[i-1].n[lang]);

// Day number in Malaysia time (UTC+8), so everyone in MY/ID gets the new character at midnight
const now=()=>Date.now()+8*3600e3;
const day=Math.floor((now()-START)/864e5);
const num=day+1;

// Same order for everyone: a seeded shuffle of all characters, cycled
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const order=CH.map((_,i)=>i);{const r=rng(1987+Math.floor(day/CH.length));for(let i=order.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[order[i],order[j]]=[order[j],order[i]]}}
const ans=CH[order[((day%CH.length)+CH.length)%CH.length]];

const fruitOf=c=>FR.find(f=>f.k===c.f);
const bountyOf=c=>{const b=BT.find(x=>x.n===c.n);return b?b.h[b.h.length-1][1]:0};
const band=v=>!v?L.noBounty:v>=1e9?L.over1b:v>=1e8?L.over100m:L.under100m;
const initials=n=>n.replace(/^Dr\. /,"").split(/[ .]+/).filter(Boolean).map(w=>w[0]).join(". ")+".";

const clues=[
  [L.group,TL.groups[ans.g]],
  [L.first,sagaName(ans.s)],
  [L.fruit,fruitOf(ans)?fruitOf(ans).t:L.noFruit],
  [L.bounty,band(bountyOf(ans))],
  [L.initials,initials(ans.n)],
  [L.about,ans.d[lang]]
];

const key="daily-"+day;
let state=JSON.parse(store.get(key,'{"g":[],"done":0}'));
let forced=false;
const box=$("#daily");

function compare(c){
  const g=c.g===ans.g,s=c.s===ans.s?L.same:c.s<ans.s?L.later:L.earlier;
  const fa=fruitOf(ans),fc=fruitOf(c);
  const ft=(fa?fa.t:"")===(fc?fc.t:"");
  return `<span class="${g?"ok":"no"}">${esc(L.group)}: ${esc(g?L.yes:L.no)}</span><span class="${c.s===ans.s?"ok":"no"}">${esc(s)}</span><span class="${ft?"ok":"no"}">${esc(L.fruit)}: ${esc(ft?L.yes:L.no)}</span>`;
}

function render(){
  if(ans.s>P()&&!forced&&!state.g.length){
    box.innerHTML=`<p class="dnote">${esc(L.spoil)}</p><button class="qbtn big" id="dshow">${esc(L.show)}</button>`;
    $("#dshow").onclick=()=>{forced=true;render()};return;
  }
  const won=state.g.includes(ans.k),over=won||state.g.length>=TRIES;
  const shown=over?clues.length:Math.min(clues.length,state.g.length+1);
  const pool=CH.filter(c=>c.s<=Math.max(P(),forced?11:0)||c.k===ans.k&&forced);
  let h=`<p class="dnote">#${num} · ${esc(L.intro)}</p>
<ol class="clues">${clues.map((c,i)=>i<shown?`<li><b>${esc(c[0])}</b><span>${esc(c[1])}</span></li>`:`<li class="hid"><b>${esc(L.clue)} ${i+1}</b><span>?</span></li>`).join("")}</ol>`;
  if(!over){
    h+=`<form id="dform" class="dform" autocomplete="off"><input id="dg" list="dnames" placeholder="${esc(L.ph)}" aria-label="${esc(L.ph)}"><button class="qbtn big">${esc(L.go)}</button>
<datalist id="dnames">${pool.filter(c=>!state.g.includes(c.k)).map(c=>`<option value="${esc(c.n)}">`).join("")}</datalist></form><p id="dmsg" class="dmsg" aria-live="polite"></p>
<p class="dleft">${TRIES-state.g.length} / ${TRIES}</p>`;
  }
  h+=`<ul class="guesses">${state.g.map(k=>{const c=CH.find(x=>x.k===k);return `<li class="${k===ans.k?"win":""}"><b>${esc(c.n)}</b>${k===ans.k?"":`<div>${compare(c)}</div>`}</li>`}).join("")}</ul>`;
  if(over){
    const st=JSON.parse(store.get("dstats",'{"streak":0,"played":0,"last":-9}'));
    const res=state.g.map(k=>k===ans.k?"🟩":"🟥").join("")+(won?` ${state.g.length}/${TRIES}`:` X/${TRIES}`);
    h+=`<div class="dend"><p class="qq">${esc(won?L.win(state.g.length):L.lose)}</p>
<p>${esc(L.was)} <a href="/${lang}/characters/${ans.k}/"><b>${esc(ans.n)}</b></a></p>
<p class="dstats"><span>${esc(L.streak)}: <b>${st.streak}</b></span><span>${esc(L.played)}: <b>${st.played}</b></span><span>${esc(L.next)}: <b id="dnext"></b></span></p>
<div class="qrow"><button class="qbtn big" id="dshare">${esc(L.share)}</button><a class="qbtn ghost" href="/${lang}/quiz/">${esc(TL.navQuiz||"Quiz")}</a></div></div>`;
    box.innerHTML=h;
    $("#dshare").onclick=async()=>{const text=L.shareTxt(num,res),url=location.origin+`/${lang}/daily/`;
      try{if(navigator.share){await navigator.share({text,url});return}}catch(e){return}
      try{await navigator.clipboard.writeText(text+"\n"+url);$("#dshare").textContent=L.copied}catch(e){}};
    const tick=()=>{const left=864e5-(now()%864e5),hh=Math.floor(left/36e5),mm=Math.floor(left%36e5/6e4),ss=Math.floor(left%6e4/1e3);const el=$("#dnext");if(el)el.textContent=`${hh}:${String(mm).padStart(2,"0")}:${String(ss).padStart(2,"0")}`};
    tick();clearInterval(window._dt);window._dt=setInterval(tick,1000);
    return;
  }
  box.innerHTML=h;
  $("#dform").onsubmit=e=>{e.preventDefault();guess($("#dg").value)};
  $("#dg").focus({preventScroll:true});
}

function guess(v){
  const c=CH.find(x=>x.n.toLowerCase()===v.trim().toLowerCase());
  const m=$("#dmsg");
  if(!c){m.textContent=L.unknown;return}
  if(state.g.includes(c.k)){m.textContent=L.dup;return}
  state.g.push(c.k);
  const won=c.k===ans.k,over=won||state.g.length>=TRIES;
  if(over){
    state.done=1;
    const st=JSON.parse(store.get("dstats",'{"streak":0,"played":0,"last":-9}'));
    st.played++;st.streak=won?(st.last===day-1?st.streak+1:1):0;st.last=won?day:st.last;
    store.set("dstats",JSON.stringify(st));
  }
  store.set(key,JSON.stringify(state));
  render();
}

document.getElementById("shield").addEventListener("click",()=>setTimeout(render,0));
render();
}
