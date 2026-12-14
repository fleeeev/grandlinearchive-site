/* Grand Line Archive: "Which Straw Hat are you?" personality quiz with real-life growth tips. */
{
// Each answer gives a point to one or two crew members (keys match CH in data.js)
const QS=[
{q:{en:"A free Friday night. What do you do?",ms:"Malam Jumaat kosong. Kau buat apa?",id:"Jumat malam kosong. Kamu ngapain?"},a:[
 [{en:"Last-minute adventure with friends",ms:"Jalan-jalan last minit dengan kawan",id:"Jalan-jalan dadakan bareng teman"},["luffy","brook"]],
 [{en:"Train or work on my craft",ms:"Berlatih atau asah skil sendiri",id:"Latihan atau asah keahlian sendiri"},["zoro","franky"]],
 [{en:"Cook and host people at home",ms:"Masak dan jamu orang di rumah",id:"Masak dan menjamu orang di rumah"},["sanji","jinbe"]],
 [{en:"Read or learn something new",ms:"Membaca atau belajar benda baru",id:"Membaca atau belajar hal baru"},["robin","chopper"]]]},
{q:{en:"In a group project, you usually…",ms:"Dalam projek berkumpulan, kau selalunya…",id:"Dalam proyek kelompok, kamu biasanya…"},a:[
 [{en:"Set the big goal and push everyone",ms:"Tetapkan matlamat besar dan tolak semua orang",id:"Menentukan tujuan besar dan mendorong semua orang"},["luffy","jinbe"]],
 [{en:"Plan the schedule and budget",ms:"Rancang jadual dan bajet",id:"Merencanakan jadwal dan anggaran"},["nami","robin"]],
 [{en:"Build or fix the actual thing",ms:"Bina atau baiki benda tu sendiri",id:"Membangun atau memperbaiki barangnya langsung"},["franky","usopp"]],
 [{en:"Keep everyone fed and in a good mood",ms:"Pastikan semua orang kenyang dan happy",id:"Memastikan semua kenyang dan senang"},["sanji","brook"]]]},
{q:{en:"When something scares you…",ms:"Bila ada benda yang buat kau takut…",id:"Saat ada hal yang menakutkan…"},a:[
 [{en:"I admit it, then do it anyway",ms:"Aku mengaku takut, tapi buat juga",id:"Aku mengaku takut, tapi tetap melakukannya"},["usopp","chopper"]],
 [{en:"I never let it show",ms:"Aku tak tunjuk langsung",id:"Aku tidak pernah menunjukkannya"},["zoro","robin"]],
 [{en:"I make a plan to lower the risk",ms:"Aku buat pelan untuk kurangkan risiko",id:"Aku membuat rencana untuk mengurangi risiko"},["nami","jinbe"]],
 [{en:"I crack a joke to calm everyone down",ms:"Aku buat lawak untuk tenangkan semua",id:"Aku bercanda supaya semua tenang"},["brook","luffy"]]]},
{q:{en:"Your salary just came in. First move?",ms:"Gaji baru masuk. Langkah pertama?",id:"Gaji baru masuk. Langkah pertama?"},a:[
 [{en:"Save it and track every cent",ms:"Simpan dan catat setiap sen",id:"Menabung dan mencatat setiap rupiah"},["nami"]],
 [{en:"Buy tools or parts for a project",ms:"Beli alat atau barang untuk projek",id:"Beli alat atau bahan untuk proyek"},["franky","usopp"]],
 [{en:"Treat friends and family to a good meal",ms:"Belanja kawan dan keluarga makan sedap",id:"Mentraktir teman dan keluarga makan enak"},["sanji","luffy"]],
 [{en:"Honestly, I don't think about money much",ms:"Jujurnya, aku tak fikir sangat pasal duit",id:"Jujur, aku tidak terlalu mikirin uang"},["zoro","brook"]]]},
{q:{en:"A friend is having a rough day. You…",ms:"Kawan kau tengah susah hati. Kau…",id:"Temanmu sedang sedih. Kamu…"},a:[
 [{en:"Listen quietly and let them talk",ms:"Dengar diam-diam dan biar dia bercerita",id:"Mendengarkan dan membiarkannya bercerita"},["robin","jinbe"]],
 [{en:"Bring them food",ms:"Bawa makanan untuk dia",id:"Membawakan makanan"},["sanji"]],
 [{en:"Check they're okay and help with what they need",ms:"Pastikan dia okay dan tolong apa yang dia perlukan",id:"Memastikan dia baik-baik saja dan membantu kebutuhannya"},["chopper"]],
 [{en:"Drag them out for something fun",ms:"Ajak dia keluar buat benda seronok",id:"Mengajaknya keluar untuk bersenang-senang"},["brook","usopp"]]]},
{q:{en:"Your biggest strength?",ms:"Kekuatan terbesar kau?",id:"Kekuatan terbesarmu?"},a:[
 [{en:"I never give up",ms:"Aku tak pernah putus asa",id:"Aku tidak pernah menyerah"},["luffy","zoro"]],
 [{en:"Creativity and imagination",ms:"Kreativiti dan imaginasi",id:"Kreativitas dan imajinasi"},["usopp","franky"]],
 [{en:"Knowledge",ms:"Ilmu pengetahuan",id:"Pengetahuan"},["robin","chopper"]],
 [{en:"Reading people and situations",ms:"Pandai baca orang dan keadaan",id:"Pandai membaca orang dan situasi"},["nami","jinbe"]]]},
{q:{en:"Your ideal morning?",ms:"Pagi yang ideal untuk kau?",id:"Pagi idealmu?"},a:[
 [{en:"An early workout",ms:"Senaman awal pagi",id:"Olahraga pagi-pagi"},["zoro","jinbe"]],
 [{en:"A huge breakfast",ms:"Sarapan yang besar",id:"Sarapan yang besar"},["luffy","sanji"]],
 [{en:"Coffee and planning the day",ms:"Kopi sambil rancang hari",id:"Kopi sambil merencanakan hari"},["nami","robin"]],
 [{en:"Music on, loud",ms:"Pasang muzik kuat-kuat",id:"Putar musik keras-keras"},["brook","franky"]]]},
{q:{en:"Which dream sounds most like you?",ms:"Impian mana yang paling macam kau?",id:"Mimpi mana yang paling mirip kamu?"},a:[
 [{en:"Be the best in the world at one thing",ms:"Jadi yang terbaik di dunia dalam satu bidang",id:"Jadi yang terbaik di dunia dalam satu bidang"},["zoro","sanji"]],
 [{en:"Understand and map the whole world",ms:"Faham dan petakan seluruh dunia",id:"Memahami dan memetakan seluruh dunia"},["nami","robin"]],
 [{en:"Help and heal people",ms:"Bantu dan sembuhkan orang",id:"Membantu dan menyembuhkan orang"},["chopper","jinbe"]],
 [{en:"Total freedom to live my way",ms:"Bebas sepenuhnya hidup cara aku",id:"Bebas sepenuhnya hidup dengan caraku"},["luffy","brook"]]]},
{q:{en:"Someone treats you unfairly. You…",ms:"Ada orang layan kau tak adil. Kau…",id:"Seseorang memperlakukanmu tidak adil. Kamu…"},a:[
 [{en:"Face it head on",ms:"Depan terus",id:"Menghadapinya langsung"},["luffy","zoro"]],
 [{en:"Talk it through calmly",ms:"Bincang elok-elok dengan tenang",id:"Membicarakannya dengan tenang"},["jinbe","robin"]],
 [{en:"Find a clever way around it",ms:"Cari jalan pintas yang bijak",id:"Mencari cara cerdik untuk mengatasinya"},["usopp","nami"]],
 [{en:"Get emotional, but make up fast",ms:"Emosi sekejap, tapi cepat berbaik",id:"Emosi sebentar, tapi cepat baikan"},["chopper","franky"]]]},
{q:{en:"Pick a skill to learn this month",ms:"Pilih satu skil untuk belajar bulan ni",id:"Pilih satu keahlian untuk dipelajari bulan ini"},a:[
 [{en:"Cooking",ms:"Memasak",id:"Memasak"},["sanji"]],
 [{en:"A martial art",ms:"Seni mempertahankan diri",id:"Bela diri"},["zoro"]],
 [{en:"Building or making things",ms:"Membina atau buat barang sendiri",id:"Membangun atau membuat barang sendiri"},["franky","usopp"]],
 [{en:"An instrument",ms:"Alat muzik",id:"Alat musik"},["brook"]]]}
];

const R={
luffy:{n:"Monkey D. Luffy",t:{en:"The Captain",ms:"Si Kapten",id:"Sang Kapten"},
 s:{en:"You chase big dreams and people follow your energy.",ms:"Kau kejar impian besar dan orang ikut semangat kau.",id:"Kamu mengejar mimpi besar dan orang ikut semangatmu."},
 g:{en:["Write your one big goal down and read it every morning.","Pair your boldness with one planner friend who checks the details.","Finish one thing before starting the next adventure."],
    ms:["Tulis satu matlamat besar kau dan baca setiap pagi.","Gandingkan keberanian kau dengan seorang kawan yang pandai merancang.","Habiskan satu benda sebelum mula pengembaraan baru."],
    id:["Tulis satu tujuan besarmu dan baca setiap pagi.","Pasangkan keberanianmu dengan satu teman yang pandai merencanakan.","Selesaikan satu hal sebelum memulai petualangan baru."]}},
zoro:{n:"Roronoa Zoro",t:{en:"The Disciplined One",ms:"Si Berdisiplin",id:"Si Disiplin"},
 s:{en:"Your discipline and loyalty make you the one people can count on.",ms:"Disiplin dan kesetiaan kau buat orang boleh harapkan kau.",id:"Disiplin dan kesetiaanmu membuat orang bisa mengandalkanmu."},
 g:{en:["Keep a daily practice streak: 20 minutes, no excuses.","Rest is training too: protect 7 to 8 hours of sleep.","Ask for directions sometimes. Asking for help is a strength."],
    ms:["Jaga streak latihan harian: 20 minit, tiada alasan.","Rehat pun latihan: jaga tidur 7 hingga 8 jam.","Sesekali tanya arah. Minta tolong tu satu kekuatan."],
    id:["Jaga streak latihan harian: 20 menit, tanpa alasan.","Istirahat juga latihan: jaga tidur 7 sampai 8 jam.","Sesekali tanya arah. Minta tolong itu kekuatan."]}},
nami:{n:"Nami",t:{en:"The Planner",ms:"Si Perancang",id:"Sang Perencana"},
 s:{en:"You see the route ahead and keep everyone safe with smart plans.",ms:"Kau nampak laluan di depan dan selamatkan semua dengan pelan yang bijak.",id:"Kamu melihat rute di depan dan menjaga semua dengan rencana cerdas."},
 g:{en:["Track your money weekly in one simple sheet.","Plan the week every Sunday: three priorities, nothing more.","Leave room for fun money, so saving doesn't feel like a cage."],
    ms:["Catat duit kau setiap minggu dalam satu helaian mudah.","Rancang minggu setiap Ahad: tiga keutamaan, itu je.","Simpan sikit duit untuk seronok, supaya menyimpan tak rasa macam penjara."],
    id:["Catat uangmu tiap minggu di satu lembar sederhana.","Rencanakan minggu setiap Minggu: tiga prioritas, cukup.","Sisihkan uang untuk senang-senang, supaya menabung tidak terasa seperti penjara."]}},
usopp:{n:"Usopp",t:{en:"The Brave Storyteller",ms:"Si Pencerita Berani",id:"Si Pencerita Pemberani"},
 s:{en:"You feel the fear and still show up. That is real courage.",ms:"Kau rasa takut tapi tetap muncul. Itulah keberanian sebenar.",id:"Kamu merasa takut tapi tetap hadir. Itulah keberanian sejati."},
 g:{en:["Do one small scary thing each week and note how it went.","Turn your stories into something: a video, a comic, a post.","Practise aim: pick one skill and train it until it's sharp."],
    ms:["Buat satu benda kecil yang menakutkan setiap minggu dan catat hasilnya.","Jadikan cerita kau sesuatu: video, komik atau post.","Latih ketepatan: pilih satu skil dan asah sampai tajam."],
    id:["Lakukan satu hal kecil yang menakutkan tiap minggu dan catat hasilnya.","Jadikan ceritamu sesuatu: video, komik, atau postingan.","Latih ketepatan: pilih satu keahlian dan asah sampai tajam."]}},
sanji:{n:"Sanji",t:{en:"The Giver",ms:"Si Pemberi",id:"Sang Pemberi"},
 s:{en:"You take care of people, and nobody goes hungry around you.",ms:"Kau jaga orang, dan tiada siapa kelaparan bila dengan kau.",id:"Kamu merawat orang, dan tak ada yang kelaparan di dekatmu."},
 g:{en:["Cook one healthy meal at home each week.","Give to yourself too: one evening a week just for you.","Turn your care into a skill: learn first aid or nutrition basics."],
    ms:["Masak satu hidangan sihat di rumah setiap minggu.","Beri pada diri sendiri juga: satu malam seminggu untuk kau.","Jadikan sifat penyayang kau skil: belajar asas pertolongan cemas atau pemakanan."],
    id:["Masak satu hidangan sehat di rumah tiap minggu.","Beri untuk diri sendiri juga: satu malam seminggu untukmu.","Jadikan kepedulianmu keahlian: pelajari dasar P3K atau gizi."]}},
chopper:{n:"Tony Tony Chopper",t:{en:"The Healer",ms:"Si Penyembuh",id:"Sang Penyembuh"},
 s:{en:"You care deeply and you're always learning how to help.",ms:"Kau sangat ambil berat dan sentiasa belajar cara untuk membantu.",id:"Kamu sangat peduli dan selalu belajar cara membantu."},
 g:{en:["Learn one new thing every day, even for 10 minutes.","Take compliments without hiding. You earned them.","Look after your own health first: water, sleep, a walk."],
    ms:["Belajar satu benda baru setiap hari, walaupun 10 minit.","Terima pujian tanpa menyorok. Kau layak.","Jaga kesihatan sendiri dulu: air, tidur, jalan kaki."],
    id:["Pelajari satu hal baru setiap hari, walau 10 menit.","Terima pujian tanpa bersembunyi. Kamu pantas mendapatkannya.","Jaga kesehatanmu dulu: air, tidur, jalan kaki."]}},
robin:{n:"Nico Robin",t:{en:"The Scholar",ms:"Si Cendekiawan",id:"Sang Cendekia"},
 s:{en:"You stay calm, think deep and understand what others miss.",ms:"Kau tenang, berfikir dalam dan faham apa yang orang lain terlepas.",id:"Kamu tenang, berpikir dalam, dan memahami yang terlewat oleh orang lain."},
 g:{en:["Read 10 pages a day. A book a month adds up fast.","Share what you know: teach one person something this week.","Let people in. You don't have to carry everything alone."],
    ms:["Baca 10 muka surat sehari. Sebuah buku sebulan cepat bertambah.","Kongsi ilmu kau: ajar seseorang satu benda minggu ni.","Biar orang rapat dengan kau. Kau tak perlu pikul semua seorang."],
    id:["Baca 10 halaman sehari. Satu buku sebulan cepat bertambah.","Bagikan ilmumu: ajari seseorang satu hal minggu ini.","Biarkan orang dekat. Kamu tidak harus memikul semuanya sendiri."]}},
franky:{n:"Franky",t:{en:"The Builder",ms:"Si Pembina",id:"Sang Pembangun"},
 s:{en:"You turn ideas into real things with your own hands.",ms:"Kau ubah idea jadi benda sebenar dengan tangan sendiri.",id:"Kamu mengubah ide jadi nyata dengan tanganmu sendiri."},
 g:{en:["Start one build project this month and show your progress.","Document what you make: photos, notes, a short video.","Learn one new tool or software every few months."],
    ms:["Mulakan satu projek bina bulan ni dan tunjuk progres kau.","Dokumentasikan apa yang kau buat: gambar, nota, video pendek.","Belajar satu alat atau perisian baru setiap beberapa bulan."],
    id:["Mulai satu proyek bulan ini dan tunjukkan progresmu.","Dokumentasikan yang kamu buat: foto, catatan, video pendek.","Pelajari satu alat atau software baru setiap beberapa bulan."]}},
brook:{n:"Brook",t:{en:"The Soul of the Party",ms:"Jiwa Majlis",id:"Jiwa Pesta"},
 s:{en:"You bring joy and lift the mood wherever you go.",ms:"Kau bawa keceriaan dan naikkan mood di mana saja kau pergi.",id:"Kamu membawa keceriaan dan menaikkan suasana di mana pun kamu berada."},
 g:{en:["Practise your creative skill 15 minutes a day.","Keep promises small and keep them all. Trust grows fast.","Check in on an old friend this week."],
    ms:["Latih skil kreatif kau 15 minit sehari.","Buat janji kecil dan tepati semuanya. Kepercayaan cepat tumbuh.","Tanya khabar seorang kawan lama minggu ni."],
    id:["Latih keahlian kreatifmu 15 menit sehari.","Buat janji kecil dan tepati semuanya. Kepercayaan cepat tumbuh.","Sapa satu teman lama minggu ini."]}},
jinbe:{n:"Jinbe",t:{en:"The Steady Helmsman",ms:"Jurumudi yang Teguh",id:"Juru Mudi yang Teguh"},
 s:{en:"You're calm under pressure and people trust your judgement.",ms:"Kau tenang bila tertekan dan orang percaya pertimbangan kau.",id:"Kamu tenang di bawah tekanan dan orang percaya penilaianmu."},
 g:{en:["Mentor someone younger: one chat a week.","Speak up earlier. Your calm voice matters before things go wrong.","Keep a steady routine: same wake-up time, even on weekends."],
    ms:["Jadi mentor kepada orang yang lebih muda: satu sembang seminggu.","Bersuara lebih awal. Suara tenang kau penting sebelum keadaan jadi teruk.","Jaga rutin yang tetap: bangun pada masa sama, hujung minggu pun."],
    id:["Jadi mentor bagi yang lebih muda: satu obrolan seminggu.","Bicaralah lebih awal. Suaramu yang tenang penting sebelum semuanya kacau.","Jaga rutin tetap: bangun di jam yang sama, akhir pekan juga."]}}
};

const L={
en:{start:"Start",q:(a,b)=>`Question ${a} of ${b}`,you:"You are",str:"Your strength",grow:"Grow like your crewmate",again:"Retake",share:"Share my result",copied:"Copied",
  friend:n=>`Your friend got ${n}. Which crewmate are you?`,note:"10 questions, about 2 minutes. Includes the whole current crew.",back:"Back",
  shareTxt:(n,t)=>`I got ${n}, ${t}, on the Grand Line Archive crew quiz. Which Straw Hat are you?`,profile:"Read the profile"},
ms:{start:"Mula",q:(a,b)=>`Soalan ${a} daripada ${b}`,you:"Kau ialah",str:"Kekuatan kau",grow:"Berkembang macam kawan kru kau",again:"Cuba lagi",share:"Share result aku",copied:"Dah copy",
  friend:n=>`Kawan kau dapat ${n}. Kau pula ahli kru yang mana?`,note:"10 soalan, lebih kurang 2 minit. Termasuk semua ahli kru semasa.",back:"Balik",
  shareTxt:(n,t)=>`Aku dapat ${n}, ${t}, dalam kuiz kru Grand Line Archive. Kau ahli Straw Hat yang mana?`,profile:"Baca profil"},
id:{start:"Mulai",q:(a,b)=>`Soal ${a} dari ${b}`,you:"Kamu adalah",str:"Kekuatanmu",grow:"Berkembang seperti rekan krumu",again:"Ulangi",share:"Bagikan hasilku",copied:"Tersalin",
  friend:n=>`Temanmu dapat ${n}. Kamu anggota kru yang mana?`,note:"10 soal, sekitar 2 menit. Termasuk seluruh kru saat ini.",back:"Kembali",
  shareTxt:(n,t)=>`Aku dapat ${n}, ${t}, di kuis kru Grand Line Archive. Kamu anggota Topi Jerami yang mana?`,profile:"Baca profil"}
};

let lang=document.documentElement.lang;if(!L[lang])lang="en";
const T=L[lang];
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const box=$("#crew");
const COL={luffy:"#d23a2c",zoro:"#2f7d3a",nami:"#e8762c",usopp:"#a0702a",sanji:"#d9a400",chopper:"#c2577f",robin:"#5b3fa0",franky:"#1f86c8",brook:"#3a3a3a",jinbe:"#1f5f8b"};
let i,pts,hist;

function intro(){
  const r=new URLSearchParams(location.search).get("r");
  const f=R[r]?`<p class="cfriend">${esc(T.friend(R[r].n))}</p>`:"";
  box.innerHTML=`${f}<p class="dnote">${esc(T.note)}</p><button class="qbtn big" id="cgo">${esc(T.start)}</button>`;
  $("#cgo").onclick=start;
}
function start(){i=0;pts={};hist=[];ask()}
function ask(){
  const q=QS[i];
  box.innerHTML=`<div class="qbar"><span>${esc(T.q(i+1,QS.length))}</span></div>
<div class="qtime"><i style="width:${i/QS.length*100}%"></i></div>
<h2 class="qq">${esc(q.q[lang])}</h2>
<div class="qopts">${q.a.map((a,j)=>`<button class="qopt" data-j="${j}">${esc(a[0][lang])}</button>`).join("")}</div>
${i?`<p><button class="qbtn ghost" id="cback">${esc(T.back)}</button></p>`:""}`;
  box.querySelectorAll(".qopt").forEach(b=>b.onclick=()=>{const ks=q.a[+b.dataset.j][1];ks.forEach(k=>pts[k]=(pts[k]||0)+1);hist.push(ks);i++;i<QS.length?ask():end()});
  const bk=$("#cback");if(bk)bk.onclick=()=>{i--;hist.pop().forEach(k=>pts[k]--);ask()};
  box.querySelector(".qopt").focus({preventScroll:true});
}
function end(){
  // highest score; a tie goes to whoever was picked most recently
  let best=null,bs=-1;
  for(let h=hist.length-1;h>=0;h--)for(const k of hist[h])if(pts[k]>bs){bs=pts[k];best=k}
  const r=R[best];
  box.innerHTML=`<div class="cres" style="--c:${COL[best]}">
<p class="dnote">${esc(T.you)}</p>
<h2 class="qq">${esc(r.n)}</h2><p class="ctitle">${esc(r.t[lang])}</p>
<h3>${esc(T.str)}</h3><p>${esc(r.s[lang])}</p>
<h3>${esc(T.grow)}</h3><ol class="ctips">${r.g[lang].map(x=>`<li>${esc(x)}</li>`).join("")}</ol>
<div class="qrow"><button class="qbtn big" id="csh">${esc(T.share)}</button><button class="qbtn ghost" id="cag">${esc(T.again)}</button><a class="qbtn ghost" href="/${lang}/characters/${best}/">${esc(T.profile)}</a></div></div>`;
  try{localStorage.setItem("gla-crew",best)}catch(e){}
  $("#cag").onclick=start;
  $("#csh").onclick=async()=>{
    const text=T.shareTxt(r.n,r.t[lang]),url=location.origin+`/${lang}/crew/?r=${best}`;
    try{if(navigator.share){await navigator.share({text,url});return}}catch(e){return}
    try{await navigator.clipboard.writeText(text+" "+url);$("#csh").textContent=T.copied}catch(e){}
  };
}
intro();
}
