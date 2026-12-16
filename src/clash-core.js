/* Bounty Clash rules engine. Shared by the page (assets/clash.js) and the ranking server (worker.js),
   so the score you see is exactly the score the server records.
   Edit STATS to add a card: p = power, h = Haki, a = brains (1 to 10). Ratings are our own fan ratings. */
var CLASH_CORE=function(GLA){
const {CH,FR}=GLA;
const STATS={
  luffy:[10,10,3],zoro:[9,9,2],nami:[3,2,9],usopp:[3,5,7],sanji:[8,8,5],chopper:[5,2,8],robin:[6,5,10],
  franky:[7,3,8],brook:[6,6,5],jinbe:[8,7,7],shanks:[9,10,8],buggy:[3,1,6],mihawk:[10,9,6],smoker:[6,6,6],
  vivi:[2,1,8],crocodile:[7,5,8],ace:[8,7,5],enel:[7,6,4],blackbeard:[9,6,8],doflamingo:[8,8,8],lucci:[8,6,6],
  whitebeard:[10,9,6],law:[8,7,9],hancock:[7,8,6],bigmom:[10,8,4],kaido:[10,9,4],vegapunk:[1,1,10]
};
const BUDGET=100,SIZE=5;
// cost in Berry Points from total stats
const cost=t=>t>=24?30:t>=21?22:t>=17?16:t>=13?10:5;
const CARDS=CH.filter(c=>STATS[c.k]).map(c=>{const [p,h,a]=STATS[c.k];return {k:c.k,n:c.n,g:c.g,s:c.s,fruit:!!c.f,p,h,a,cost:cost(p+h+a)}});
const BY={};CARDS.forEach(c=>BY[c.k]=c);

// Day number in Malaysia time (UTC+8). Day 0 = 16 Dec 2026. A week runs Monday to Sunday.
const START=Date.UTC(2026,11,16);
const dayOf=(ms)=>Math.floor((ms+8*3600e3-START)/864e5);
const weekOf=d=>Math.floor((d+2)/7); // day 0 is a Wednesday, so +2 makes weeks start on Monday

function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}

// Arenas: shown before you pick. The focus stat counts double.
const ARENAS=[
  {k:"sea",f:"p"},{k:"duel",f:"h"},{k:"ruins",f:"a"},{k:"storm",f:"p"},{k:"conq",f:"h"},{k:"heist",f:"a"}
];
// Twists: hidden until you lock in your crew. Each returns a bonus for one card.
const TWISTS=[
  {k:"calm",fn:()=>0},
  {k:"seastone",fn:c=>c.fruit?-4:0},
  {k:"nakama",fn:c=>c.g==="sh"?3:0},
  {k:"marines",fn:c=>c.g==="gov"?5:c.g==="pir"?-1:0},
  {k:"wanted",fn:c=>c.cost===30?-5:0},
  {k:"underdog",fn:c=>c.cost<=10?6:0},
  {k:"swords",fn:c=>c.fruit?0:3},
  {k:"allies",fn:c=>c.g==="oth"?6:0},
  {k:"bigcap",fn:()=>0,cap:3}
];

function daily(d){
  const r=rng(7700+d*131);
  const arena=ARENAS[Math.floor(r()*ARENAS.length)];
  const twist=TWISTS[Math.floor(r()*TWISTS.length)];
  // Rival crew: 5 random cards within budget, strongest is captain
  let rival=null;
  for(let tries=0;tries<200&&!rival;tries++){
    const pick=[],pool=CARDS.slice();
    while(pick.length<SIZE){pick.push(pool.splice(Math.floor(r()*pool.length),1)[0])}
    const spend=pick.reduce((s,c)=>s+c.cost,0);
    if(spend<=BUDGET&&spend>=75)rival=pick;
  }
  if(!rival)rival=CARDS.slice(0,SIZE);
  const base=c=>c.p+c.h+c.a+c[arena.f];
  const rcap=rival.slice().sort((x,y)=>base(y)-base(x))[0].k;
  return {d,arena,twist,rival:rival.map(c=>c.k),rcap};
}

// Score a crew. Returns null if the crew breaks a rule.
function score(d,keys,cap){
  if(!Array.isArray(keys)||keys.length!==SIZE||new Set(keys).size!==SIZE)return null;
  const cs=keys.map(k=>BY[k]);
  if(cs.some(c=>!c)||!keys.includes(cap))return null;
  if(cs.reduce((s,c)=>s+c.cost,0)>BUDGET)return null;
  const {arena,twist}=daily(d);
  const mult=twist.cap||2;
  const rows=cs.map(c=>{
    const base=c.p+c.h+c.a+c[arena.f];
    const tw=twist.fn(c);
    const isCap=c.k===cap;
    const total=(base+tw)*(isCap?mult:1);
    return {k:c.k,base,tw,cap:isCap,total};
  });
  return {rows,total:rows.reduce((s,x)=>s+x.total,0)};
}

return {STATS,CARDS,BY,BUDGET,SIZE,ARENAS,TWISTS,START,dayOf,weekOf,daily,score};
};
if(typeof module!=="undefined")module.exports=CLASH_CORE;
