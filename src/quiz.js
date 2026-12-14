/* Grand Line Archive: Devil Fruit quiz. Needs data.js loaded first. */
{
const {T,SAGAS,FR,TCOL}=GLA;
const ROUNDS=10, SECS=15;

const Q={
en:{start:"Start quiz",again:"Play again",next:"Next",of:(a,b)=>`Question ${a} of ${b}`,score:"Score",streak:"Streak",best:"Best",
  qUser:f=>`Who ate the ${f}?`,qFruit:u=>`Which Devil Fruit did ${u} eat?`,qType:f=>`What type is the ${f}?`,qDesc:d=>`Which fruit is this? “${d}”`,
  right:"Correct!",wrong:"Not quite.",late:"Time's up!",answer:"Answer",
  done:"Voyage complete",got:(c,n)=>`You got ${c} of ${n} right`,newBest:"New personal best!",
  review:"Learn the ones you missed",share:"Share my score",copied:"Copied to clipboard",
  shareTxt:(s,c,n)=>`I scored ${s} points (${c}/${n}) on the Grand Line Archive Devil Fruit quiz. Can you beat me?`,
  ranks:["Cabin boy","Rookie pirate","Supernova","Warlord of the Sea","Emperor of the Sea"],
  few:"Your spoiler setting hides too many fruits for a quiz. Turn off \"Hide spoilers\" or read further first.",
  spoilNote:n=>`Only fruits up to the ${n} are used, so nothing here spoils you.`,allNote:"All fruits are in play. Spoilers possible."},
ms:{start:"Mula kuiz",again:"Main lagi",next:"Seterusnya",of:(a,b)=>`Soalan ${a} daripada ${b}`,score:"Markah",streak:"Streak",best:"Terbaik",
  qUser:f=>`Siapa yang makan ${f}?`,qFruit:u=>`Buah Iblis apa yang ${u} makan?`,qType:f=>`${f} jenis apa?`,qDesc:d=>`Buah mana satu ni? “${d}”`,
  right:"Betul!",wrong:"Salah tu.",late:"Masa tamat!",answer:"Jawapan",
  done:"Pelayaran selesai",got:(c,n)=>`Kau jawab ${c} daripada ${n} dengan betul`,newBest:"Rekod peribadi baru!",
  review:"Belajar yang kau salah",share:"Share markah aku",copied:"Dah copy",
  shareTxt:(s,c,n)=>`Aku dapat ${s} markah (${c}/${n}) dalam Kuiz Buah Iblis Grand Line Archive. Berani lawan?`,
  ranks:["Budak kapal","Lanun baru","Supernova","Shichibukai","Yonko"],
  few:"Tetapan spoiler kau sorok terlalu banyak buah untuk kuiz. Matikan \"Sorok spoiler\" atau baca lagi dulu.",
  spoilNote:n=>`Hanya buah sampai ${n} yang keluar, jadi takde spoiler.`,allNote:"Semua buah keluar. Mungkin ada spoiler."},
id:{start:"Mulai kuis",again:"Main lagi",next:"Berikutnya",of:(a,b)=>`Soal ${a} dari ${b}`,score:"Skor",streak:"Streak",best:"Terbaik",
  qUser:f=>`Siapa yang memakan ${f}?`,qFruit:u=>`Buah Iblis apa yang dimakan ${u}?`,qType:f=>`${f} termasuk tipe apa?`,qDesc:d=>`Buah yang mana ini? “${d}”`,
  right:"Benar!",wrong:"Kurang tepat.",late:"Waktu habis!",answer:"Jawaban",
  done:"Pelayaran selesai",got:(c,n)=>`Kamu menjawab ${c} dari ${n} dengan benar`,newBest:"Rekor pribadi baru!",
  review:"Pelajari yang kamu salah",share:"Bagikan skorku",copied:"Sudah disalin",
  shareTxt:(s,c,n)=>`Aku dapat ${s} poin (${c}/${n}) di Kuis Buah Iblis Grand Line Archive. Berani tantang?`,
  ranks:["Anak kapal","Bajak laut pemula","Supernova","Shichibukai","Yonko"],
  few:"Pengaturan spoiler kamu menyembunyikan terlalu banyak buah untuk kuis. Matikan \"Sembunyikan spoiler\" atau baca lebih jauh dulu.",
  spoilNote:n=>`Hanya buah sampai ${n} yang dipakai, jadi aman dari spoiler.`,allNote:"Semua buah dipakai. Mungkin ada spoiler."}
};

const store={get(k,d){try{const v=localStorage.getItem("gla-"+k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem("gla-"+k,v)}catch(e){}}};
let lang=document.documentElement.lang;if(!Q[lang])lang="en";
const L=Q[lang];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const P=()=>{let p=+store.get("prog","11");if(!(p>=1&&p<=11))p=11;return store.get("shield","1")==="1"?p:11};
// A fruit as the reader knows it at their progress (later reveals applied)
const view=(f,p)=>{const a=(f.alt||[]).filter(z=>z.s<=p).pop();return a?{...f,...a,d:a.d||f.d}:f};

function pool(){
  const p=P();
  return FR.filter(f=>f.s<=p).map(f=>view(f,p));
}

// Build one question. Each kind picks its answer and up to 3 wrong options.
function makeQ(kind,f,fr){
  const others=shuffle(fr.filter(x=>x.k!==f.k));
  // fruits whose user is a single plain name that never changes hands
  const simple=x=>typeof x.u==="string"&&!(FR.find(o=>o.k===x.k).alt||[]).some(a=>a.u);
  if(kind==="type")return{q:L.qType(f.n),a:f.t,opts:["Paramecia","Zoan","Logia"],f};
  if(kind==="user"&&simple(f)){
    const wrong=[...new Set(others.filter(simple).map(x=>x.u).filter(u=>u!==f.u))].slice(0,3);
    if(wrong.length>=2)return{q:L.qUser(f.n),a:f.u,opts:shuffle([f.u,...wrong]),f};
  }
  if(kind==="fruit"&&simple(f)){
    const wrong=others.map(x=>x.n).filter(n=>n!==f.n).slice(0,3);
    if(wrong.length>=2)return{q:L.qFruit(f.u),a:f.n,opts:shuffle([f.n,...wrong]),f};
  }
  const wrong=others.map(x=>x.n).slice(0,3);
  if(wrong.length>=2)return{q:L.qDesc(f.d[lang]),a:f.n,opts:shuffle([f.n,...wrong]),f};
  return{q:L.qType(f.n),a:f.t,opts:["Paramecia","Zoan","Logia"],f};
}

function makeGame(){
  const fr=pool();
  if(fr.length<3)return null;
  const kinds=["user","fruit","desc","type"];
  const picks=[];
  while(picks.length<ROUNDS)picks.push(...shuffle(fr));
  return picks.slice(0,ROUNDS).map((f,i)=>makeQ(kinds[(i+Math.floor(Math.random()*4))%4],f,fr));
}

const box=$("#quiz");
let game,idx,score,streak,correct,missed,timer,left,locked;

function intro(){
  clearInterval(timer);
  const p=P(),best=+store.get("quizbest","0");
  const note=p<11?L.spoilNote(T[lang].sagaFmt(SAGAS[p-1].n[lang])):L.allNote;
  box.innerHTML=`<p class="qnote">${esc(note)}</p>${best?`<p class="qbest">${esc(L.best)}: <b>${best}</b></p>`:""}<button class="qbtn big" id="qgo">${esc(L.start)}</button>`;
  $("#qgo").onclick=start;
}

function start(){
  game=makeGame();
  if(!game){box.innerHTML=`<p class="qnote">${esc(L.few)}</p>`;return}
  idx=0;score=0;streak=0;correct=0;missed=[];
  ask();
}

function ask(){
  const g=game[idx];locked=false;left=SECS;
  box.innerHTML=`<div class="qbar"><span>${esc(L.of(idx+1,game.length))}</span><span>${esc(L.score)}: <b id="qs">${score}</b></span><span>${esc(L.streak)}: <b>${streak}</b></span></div>
<div class="qtime"><i id="qt"></i></div>
<h2 class="qq">${esc(g.q)}</h2>
<div class="qopts">${g.opts.map((o,i)=>`<button class="qopt" data-i="${i}"${TCOL[o]?` style="--tc:${TCOL[o]}"`:""}>${esc(o)}</button>`).join("")}</div>
<div class="qfeed" id="qf" aria-live="polite"></div>`;
  box.querySelectorAll(".qopt").forEach(b=>b.onclick=()=>pick(g.opts[+b.dataset.i]));
  tick();clearInterval(timer);timer=setInterval(()=>{left-=.1;tick();if(left<=0)pick(null)},100);
  box.querySelector(".qopt").focus({preventScroll:true});
}

function tick(){const t=$("#qt");if(t)t.style.width=Math.max(0,left/SECS*100)+"%"}

function pick(o){
  if(locked)return;locked=true;clearInterval(timer);
  const g=game[idx],ok=o===g.a;
  box.querySelectorAll(".qopt").forEach(b=>{const v=g.opts[+b.dataset.i];b.disabled=true;if(v===g.a)b.classList.add("ok");else if(v===o)b.classList.add("no")});
  if(ok){streak++;correct++;score+=100+Math.round(Math.max(0,left)*10)+(streak>=3?50:0)}
  else{streak=0;missed.push(g.f)}
  $("#qs").textContent=score;
  const last=idx===game.length-1;
  $("#qf").innerHTML=`<b class="${ok?"g":"r"}">${esc(ok?L.right:o===null?L.late:L.wrong)}</b>${ok?"":` ${esc(L.answer)}: ${esc(g.a)}.`} <a href="/${lang}/devil-fruits/${g.f.k}/">${esc(g.f.n)}</a>
<button class="qbtn" id="qn">${esc(last?L.done:L.next)}</button>`;
  $("#qn").onclick=()=>{if(last)end();else{idx++;ask()}};
  $("#qn").focus({preventScroll:true});
}

function end(){
  const n=game.length,best=+store.get("quizbest","0"),isBest=score>best;
  if(isBest)store.set("quizbest",String(score));
  const rank=L.ranks[Math.min(4,Math.floor(correct/n*5))];
  const seen=new Set();
  const miss=missed.filter(f=>!seen.has(f.k)&&seen.add(f.k));
  box.innerHTML=`<p class="qnote">${esc(L.done)}</p>
<h2 class="qq">${esc(rank)}</h2>
<p class="qbig">${score}</p>
<p>${esc(L.got(correct,n))}${isBest?` · <b class="g">${esc(L.newBest)}</b>`:` · ${esc(L.best)}: ${Math.max(best,score)}`}</p>
<div class="qrow"><button class="qbtn big" id="qa">${esc(L.again)}</button><button class="qbtn ghost" id="qsh">${esc(L.share)}</button></div>
${miss.length?`<h3>${esc(L.review)}</h3><div class="links">${miss.map(f=>`<a href="/${lang}/devil-fruits/${f.k}/">${esc(f.n)}</a>`).join("")}</div>`:""}`;
  $("#qa").onclick=start;
  $("#qsh").onclick=async()=>{
    const text=L.shareTxt(score,correct,n),url=location.origin+`/${lang}/quiz/`;
    try{if(navigator.share){await navigator.share({text,url});return}}catch(e){return}
    try{await navigator.clipboard.writeText(text+" "+url);$("#qsh").textContent=L.copied}catch(e){}
  };
}

// The spoiler switch on this page changes which fruits are used, so go back to the start screen
document.getElementById("shield").addEventListener("click",()=>setTimeout(intro,0));
intro();
}
