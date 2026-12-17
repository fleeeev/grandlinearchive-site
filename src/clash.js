/* Grand Line Archive: Bounty Clash. Needs data.js and clash-core.js loaded first. */
{
const {T,SAGAS,GCOL}=GLA;
const C=CLASH_CORE(GLA);

const Q={
en:{intro:"Pick 5 character cards within 100 Berry Points, choose a captain (double points) and beat today's rival crew. A hidden twist is revealed when you lock in. New clash every day at midnight (Malaysia time).",
  arena:"Arena",twist:"Twist",hiddenTw:"Hidden until you lock in",x2:s=>s+" counts double",rival:"Rival crew",rivalPow:"Rival power before the twist",
  stats:{p:"Power",h:"Haki",a:"Brains"},budget:"Budget left",crew:"Your crew",empty:"Tap cards below to add them",cap:"Captain",makeCap:"Make captain",
  over:"Over budget",need:n=>`Pick ${n} more`,nick:"Nickname for the ranking",nickPh:"3 to 16 letters or numbers",nickNote:"Leave empty to play without the ranking.",
  lock:"Lock in crew",fruit:"Devil Fruit user",hidden:n=>n+" cards are hidden by your spoiler setting.",showAll:"Show all cards",spoilName:"Hidden (spoiler)",
  win:"You beat the rival crew!",lose:"The rival crew wins today.",draw:"A draw!",you:"You",them:"Rival",total:"Total",
  rankToday:"Today",rankWeek:"This week",rankH:"Ranking",players:n=>n+(n===1?" player today":" players today"),yourRank:(r,s)=>`You are #${r} today with ${s} points.`,
  noRank:"No entries yet. Be the first!",offline:"Ranking is offline right now. Your result is saved on this device.",days:"days",
  errs:{nick:"That nickname isn't allowed. Try another one.",taken:"That nickname is already used by someone else.",played:"You already played today's clash.",limit:"Too many entries from your network today.",day:"A new clash started. Reload the page.",crew:"That crew breaks the rules."},
  share:"Share result",copied:"Copied",next:"Next clash in",shareTxt:(n,s,w)=>`Grand Line Archive Bounty Clash #${n}: ${s} points ${w?"⚔️ won":"💀 lost"}`,
  arenas:{sea:"Open-sea battle",duel:"Haki duel",ruins:"Poneglyph ruins",storm:"Storm at sea",conq:"Clash of the Kings",heist:"Treasure heist"},
  twists:{calm:"Calm seas: no change.",seastone:"Seastone trap: Devil Fruit users -4.",nakama:"Nakama power: every Straw Hat +3.",marines:"Marine raid: Marines and Government +5, other pirates -1.",
    wanted:"Most wanted: every 30 BP card -5.",underdog:"Underdog day: cards costing 10 BP or less +6.",swords:"No fruit, no problem: non-Devil Fruit users +3.",allies:"Unexpected allies: Others group +6.",bigcap:"Captain's day: captain counts triple instead of double."}},
ms:{intro:"Pilih 5 kad watak dalam bajet 100 Berry Point, pilih kapten (markah x2) dan kalahkan kru lawan hari ni. Twist rahsia didedahkan bila kau kunci kru. Clash baru setiap hari tengah malam (waktu Malaysia).",
  arena:"Arena",twist:"Twist",hiddenTw:"Rahsia sampai kau kunci kru",x2:s=>s+" dikira dua kali",rival:"Kru lawan",rivalPow:"Kekuatan lawan sebelum twist",
  stats:{p:"Kuasa",h:"Haki",a:"Akal"},budget:"Baki bajet",crew:"Kru kau",empty:"Tekan kad di bawah untuk tambah",cap:"Kapten",makeCap:"Jadikan kapten",
  over:"Lebih bajet",need:n=>`Pilih ${n} lagi`,nick:"Nickname untuk ranking",nickPh:"3 hingga 16 huruf atau nombor",nickNote:"Biar kosong kalau nak main tanpa ranking.",
  lock:"Kunci kru",fruit:"Pengguna Buah Iblis",hidden:n=>n+" kad disorok oleh tetapan spoiler kau.",showAll:"Tunjuk semua kad",spoilName:"Tersorok (spoiler)",
  win:"Kau kalahkan kru lawan!",lose:"Kru lawan menang hari ni.",draw:"Seri!",you:"Kau",them:"Lawan",total:"Jumlah",
  rankToday:"Hari ni",rankWeek:"Minggu ni",rankH:"Ranking",players:n=>n+" pemain hari ni",yourRank:(r,s)=>`Kau #${r} hari ni dengan ${s} markah.`,
  noRank:"Belum ada sesiapa. Jadi yang pertama!",offline:"Ranking tengah offline. Result kau disimpan dalam device ni.",days:"hari",
  errs:{nick:"Nickname tu tak dibenarkan. Cuba lain.",taken:"Nickname tu dah diguna orang lain.",played:"Kau dah main clash hari ni.",limit:"Terlalu banyak entri dari network kau hari ni.",day:"Clash baru dah mula. Reload page.",crew:"Kru tu langgar peraturan."},
  share:"Share result",copied:"Dah copy",next:"Clash seterusnya dalam",shareTxt:(n,s,w)=>`Bounty Clash Grand Line Archive #${n}: ${s} markah ${w?"⚔️ menang":"💀 kalah"}`,
  arenas:{sea:"Pertempuran laut terbuka",duel:"Duel Haki",ruins:"Runtuhan Poneglyph",storm:"Ribut di laut",conq:"Pertembungan Raja",heist:"Rompakan harta"},
  twists:{calm:"Laut tenang: tiada perubahan.",seastone:"Perangkap seastone: pengguna Buah Iblis -4.",nakama:"Kuasa Nakama: setiap Straw Hat +3.",marines:"Serbuan Marin: Marin dan Kerajaan +5, lanun lain -1.",
    wanted:"Paling dikehendaki: setiap kad 30 BP -5.",underdog:"Hari underdog: kad 10 BP ke bawah +6.",swords:"Takde buah pun boleh: bukan pengguna Buah Iblis +3.",allies:"Sekutu tak dijangka: kumpulan Lain-lain +6.",bigcap:"Hari kapten: kapten dikira x3, bukan x2."}},
id:{intro:"Pilih 5 kartu karakter dalam anggaran 100 Berry Point, pilih kapten (poin x2) dan kalahkan kru lawan hari ini. Twist rahasia terungkap saat kamu mengunci kru. Clash baru setiap hari tengah malam (waktu Malaysia).",
  arena:"Arena",twist:"Twist",hiddenTw:"Rahasia sampai kamu mengunci kru",x2:s=>s+" dihitung dua kali",rival:"Kru lawan",rivalPow:"Kekuatan lawan sebelum twist",
  stats:{p:"Kekuatan",h:"Haki",a:"Kecerdasan"},budget:"Sisa anggaran",crew:"Krumu",empty:"Ketuk kartu di bawah untuk menambah",cap:"Kapten",makeCap:"Jadikan kapten",
  over:"Melebihi anggaran",need:n=>`Pilih ${n} lagi`,nick:"Nickname untuk peringkat",nickPh:"3 sampai 16 huruf atau angka",nickNote:"Kosongkan untuk main tanpa peringkat.",
  lock:"Kunci kru",fruit:"Pengguna Buah Iblis",hidden:n=>n+" kartu disembunyikan oleh pengaturan spoilermu.",showAll:"Tampilkan semua kartu",spoilName:"Tersembunyi (spoiler)",
  win:"Kamu mengalahkan kru lawan!",lose:"Kru lawan menang hari ini.",draw:"Seri!",you:"Kamu",them:"Lawan",total:"Total",
  rankToday:"Hari ini",rankWeek:"Minggu ini",rankH:"Peringkat",players:n=>n+" pemain hari ini",yourRank:(r,s)=>`Kamu #${r} hari ini dengan ${s} poin.`,
  noRank:"Belum ada yang main. Jadilah yang pertama!",offline:"Peringkat sedang offline. Hasilmu tersimpan di perangkat ini.",days:"hari",
  errs:{nick:"Nickname itu tidak diizinkan. Coba yang lain.",taken:"Nickname itu sudah dipakai orang lain.",played:"Kamu sudah main clash hari ini.",limit:"Terlalu banyak entri dari jaringanmu hari ini.",day:"Clash baru sudah mulai. Muat ulang halaman.",crew:"Kru itu melanggar aturan."},
  share:"Bagikan hasil",copied:"Tersalin",next:"Clash berikutnya dalam",shareTxt:(n,s,w)=>`Bounty Clash Grand Line Archive #${n}: ${s} poin ${w?"⚔️ menang":"💀 kalah"}`,
  arenas:{sea:"Pertempuran laut lepas",duel:"Duel Haki",ruins:"Reruntuhan Poneglyph",storm:"Badai di laut",conq:"Bentrokan para Raja",heist:"Perampokan harta"},
  twists:{calm:"Laut tenang: tidak ada perubahan.",seastone:"Jebakan seastone: pengguna Buah Iblis -4.",nakama:"Kekuatan Nakama: setiap Straw Hat +3.",marines:"Serbuan Marinir: Marinir dan Pemerintah +5, bajak laut lain -1.",
    wanted:"Paling dicari: setiap kartu 30 BP -5.",underdog:"Hari underdog: kartu 10 BP ke bawah +6.",swords:"Tanpa buah juga bisa: bukan pengguna Buah Iblis +3.",allies:"Sekutu tak terduga: grup Lainnya +6.",bigcap:"Hari kapten: kapten dihitung x3, bukan x2."}}
};

const store={get(k,d){try{const v=localStorage.getItem("gla-"+k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem("gla-"+k,v)}catch(e){}}};
let lang=document.documentElement.lang;if(!Q[lang])lang="en";
const L=Q[lang],TL=T[lang];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const P=()=>{let p=+store.get("prog","11");if(!(p>=1&&p<=11))p=11;return store.get("shield","1")==="1"?p:11};

const day=C.dayOf(Date.now()),num=day+1;
const today=C.daily(day);
let dev=store.get("dev","");if(!/^[a-z0-9]{16,40}$/.test(dev)){dev=Array.from(crypto.getRandomValues(new Uint8Array(12)),b=>b.toString(36).padStart(2,"0")).join("").slice(0,24);store.set("dev",dev)}
const key="clash-"+day;
let state=JSON.parse(store.get(key,'{"picks":[],"cap":"","done":0}'));
let showAll=false,tab="d",board=null,boardErr=false;
const box=$("#clash");

const vis=c=>showAll||c.s<=P();
const nameOf=c=>vis(c)?c.n:L.spoilName;
const spent=()=>state.picks.reduce((s,k)=>s+C.BY[k].cost,0);
const save=()=>store.set(key,JSON.stringify(state));
const statBar=(c,s)=>`<span class="cs${today.arena.f===s?" focus":""}"><i>${esc(L.stats[s])}</i><b>${c[s]}</b><em style="width:${c[s]*10}%"></em></span>`;
// Card colours: the site-wide pirate colour is near-black, which vanishes on dark cards, so pirates get a lighter violet here
const CCOL={...GCOL,pir:"#a78bfa"};
const card=(c,extra="")=>`<div class="ccard" style="--gc:${CCOL[c.g]}">
<div class="chead"><b>${esc(nameOf(c))}</b><span class="cost">${c.cost} BP</span></div>
<div class="cmeta">${esc(TL.groups[c.g])}${c.fruit?` · <span title="${esc(L.fruit)}">🍇</span>`:""}</div>
<div class="cstats">${statBar(c,"p")}${statBar(c,"h")}${statBar(c,"a")}</div>${extra}</div>`;

function header(){
  const rs=C.score(day,today.rival,today.rcap);
  const preTw=today.rival.reduce((s,k)=>{const c=C.BY[k];return s+(c.p+c.h+c.a+c[today.arena.f])*(k===today.rcap?2:1)},0);
  return `<p class="dnote">#${num} · ${esc(L.intro)}</p>
<div class="carena"><div><small>${esc(L.arena)}</small><b>${esc(L.arenas[today.arena.k])}</b><span>${esc(L.x2(L.stats[today.arena.f]))}</span></div>
<div><small>${esc(L.twist)}</small><b>${state.done?esc(L.twists[today.twist.k]):"❓ "+esc(L.hiddenTw)}</b></div>
<div><small>${esc(L.rival)}</small><b>${today.rival.map(k=>esc(nameOf(C.BY[k]))+(k===today.rcap?" ⭐":"")).join(", ")}</b><span>${state.done?esc(L.total)+": "+rs.total:esc(L.rivalPow)+": "+preTw}</span></div></div>`;
}

function render(){
  if(state.done){renderDone();return}
  const left=C.BUDGET-spent(),need=C.SIZE-state.picks.length;
  const hiddenN=C.CARDS.filter(c=>!vis(c)).length;
  const ok=need===0&&left>=0&&state.cap;
  let h=header();
  h+=`<div class="ctray"><div class="ctop"><h3>${esc(L.crew)}</h3><span class="cbud${left<0?" bad":""}">${esc(L.budget)}: <b>${left} BP</b></span></div>
<div class="cpicked">${state.picks.length?state.picks.map(k=>{const c=C.BY[k];return `<div class="cpick${state.cap===k?" iscap":""}"><button class="crm" data-rm="${k}" aria-label="✕">✕</button><b>${esc(nameOf(c))}</b><span>${c.cost} BP</span><button class="ccap" data-cap="${k}">${state.cap===k?"⭐ "+esc(L.cap):esc(L.makeCap)}</button></div>`}).join(""):`<p class="dnote">${esc(L.empty)}</p>`}</div>
<form id="cform" class="dform" autocomplete="off"><input id="cnick" maxlength="16" placeholder="${esc(L.nickPh)}" aria-label="${esc(L.nick)}" value="${esc(store.get("nick",""))}">
<button class="qbtn big" ${ok?"":"disabled"}>${esc(left<0?L.over:need?L.need(need):!state.cap?L.makeCap:L.lock)}</button></form>
<p class="dleft">${esc(L.nick)}. ${esc(L.nickNote)}</p><p id="cmsg" class="dmsg" aria-live="polite"></p></div>`;
  if(hiddenN&&!showAll)h+=`<p class="dnote">${esc(L.hidden(hiddenN))} <button class="qbtn ghost" id="cshow">${esc(L.showAll)}</button></p>`;
  h+=`<div class="cgrid">${C.CARDS.filter(vis).map(c=>{const on=state.picks.includes(c.k);const dis=!on&&(need===0||c.cost>left);
    return `<button class="cbtn${on?" on":""}" data-k="${c.k}" ${dis?"disabled":""} aria-pressed="${on}">${card(c)}</button>`}).join("")}</div>`;
  box.innerHTML=h;
  box.querySelectorAll(".cbtn").forEach(b=>b.onclick=()=>{const k=b.dataset.k;
    if(state.picks.includes(k)){state.picks=state.picks.filter(x=>x!==k);if(state.cap===k)state.cap=""}
    else if(state.picks.length<C.SIZE){state.picks.push(k);if(!state.cap)state.cap=k}
    save();render()});
  box.querySelectorAll("[data-rm]").forEach(b=>b.onclick=()=>{const k=b.dataset.rm;state.picks=state.picks.filter(x=>x!==k);if(state.cap===k)state.cap=state.picks[0]||"";save();render()});
  box.querySelectorAll("[data-cap]").forEach(b=>b.onclick=()=>{state.cap=b.dataset.cap;save();render()});
  const sh=$("#cshow");if(sh)sh.onclick=()=>{showAll=true;render()};
  $("#cform").onsubmit=e=>{e.preventDefault();lock($("#cnick").value.trim())};
}

async function lock(nick){
  const s=C.score(day,state.picks,state.cap);if(!s)return;
  const m=$("#cmsg");
  if(nick){
    store.set("nick",nick);
    try{
      const r=await fetch("/api/clash/submit",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({day,dev,nick,picks:state.picks,cap:state.cap})});
      const j=await r.json();
      if(j.error&&j.error!=="played"){if(L.errs[j.error]){m.textContent=L.errs[j.error];return}throw 0}
      state.ranked=1;
    }catch(e){state.offline=1}
  }
  state.done=1;state.score=s.total;save();
  setTimeout(()=>box.scrollIntoView({behavior:"smooth",block:"start"}),50);
  const st=JSON.parse(store.get("cstats",'{"played":0,"wins":0,"streak":0,"last":-9}'));
  const rs=C.score(day,today.rival,today.rcap).total,won=s.total>rs;
  st.played++;if(won){st.wins++;st.streak=st.last===day-1?st.streak+1:1;st.last=day}else st.streak=0;
  store.set("cstats",JSON.stringify(st));
  render();
}

function renderDone(){
  const s=C.score(day,state.picks,state.cap),r=C.score(day,today.rival,today.rcap);
  const won=s.total>r.total,draw=s.total===r.total;
  const st=JSON.parse(store.get("cstats",'{"played":0,"wins":0,"streak":0}'));
  const rows=sc=>sc.rows.map(x=>{const c=C.BY[x.k];return `<li><span>${x.cap?"⭐ ":""}${esc(nameOf(c))}</span><span>${x.tw||x.cap?x.base:""}${x.tw?` <i class="${x.tw>0?"g":"r"}">${x.tw>0?"+":""}${x.tw}</i>`:""}${x.cap?` ×${today.twist.cap||2}`:""}</span><b>${x.total}</b></li>`}).join("");
  let h=header()+`<div class="cres"><p class="qq">${esc(draw?L.draw:won?L.win:L.lose)}</p>
<div class="cvs"><div><h3>${esc(L.you)}: ${s.total}</h3><ul class="crows">${rows(s)}</ul></div><div><h3>${esc(L.them)}: ${r.total}</h3><ul class="crows">${rows(r)}</ul></div></div>
<p class="dstats"><span>Streak: <b>${st.streak}</b></span><span>${esc(L.total)}: <b>${st.wins}/${st.played}</b></span><span>${esc(L.next)}: <b id="cnext"></b></span></p>
<div class="qrow"><button class="qbtn big" id="cshare">${esc(L.share)}</button><a class="qbtn ghost" href="/${lang}/play/">${esc(TL.navPlay||"Play")}</a></div>
${state.offline?`<p class="dnote">${esc(L.offline)}</p>`:""}</div>
<div class="crank"><div class="ctop"><h3>${esc(L.rankH)}</h3><div class="ctabs"><button data-t="d" class="${tab==="d"?"on":""}">${esc(L.rankToday)}</button><button data-t="w" class="${tab==="w"?"on":""}">${esc(L.rankWeek)}</button></div></div><div id="cboard"><p class="dnote">…</p></div></div>`;
  box.innerHTML=h;
  $("#cshare").onclick=async()=>{const text=L.shareTxt(num,s.total,won),url=location.origin+`/${lang}/clash/`;
    try{if(navigator.share){await navigator.share({text,url});return}}catch(e){return}
    try{await navigator.clipboard.writeText(text+"\n"+url);$("#cshare").textContent=L.copied}catch(e){}};
  box.querySelectorAll(".ctabs button").forEach(b=>b.onclick=()=>{tab=b.dataset.t;renderDone()});
  const tick=()=>{const now=Date.now()+8*3600e3,left=864e5-(now%864e5),hh=Math.floor(left/36e5),mm=Math.floor(left%36e5/6e4),ss=Math.floor(left%6e4/1e3);const el=$("#cnext");if(el)el.textContent=`${hh}:${String(mm).padStart(2,"0")}:${String(ss).padStart(2,"0")}`};
  tick();clearInterval(window._ct);window._ct=setInterval(tick,1000);
  showBoard();
}

async function showBoard(){
  if(!board&&!boardErr){try{const r=await fetch("/api/clash/board?dev="+dev);if(!r.ok)throw 0;board=await r.json()}catch(e){boardErr=true}}
  const el=$("#cboard");if(!el)return;
  if(boardErr){el.innerHTML=`<p class="dnote">${esc(L.offline)}</p>`;return}
  const list=tab==="d"?board.daily:board.weekly;
  let h=`<p class="dnote">${esc(L.players(board.players))}${board.me&&board.me.rank?" "+esc(L.yourRank(board.me.rank,board.me.score)):""}</p>`;
  h+=list.length?`<ol class="cboard">${list.map(x=>`<li class="${x.me?"me":""}"><span>${esc(x.nick)}</span>${tab==="w"?`<small>${x.days} ${esc(L.days)}</small>`:""}<b>${x.score}</b></li>`).join("")}</ol>`:`<p class="dnote">${esc(L.noRank)}</p>`;
  el.innerHTML=h;
}

document.getElementById("shield").addEventListener("click",()=>setTimeout(()=>state.done?renderDone():render(),0));
render();
}
