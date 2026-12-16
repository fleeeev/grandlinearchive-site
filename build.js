// Grand Line Archive static site builder.
// Run:  node build.js      -> writes the whole site into ./dist
// To move to your own domain later, change SITE below and rebuild.
const SITE = "https://grandlinearchive.com";

// Social media accounts. Paste the full link to each profile between the quotes.
// Empty = the button shows as "coming soon" and is not clickable.
const SOCIAL = {
  TikTok: "",
  Threads: "",
  X: "",
  Instagram: ""
};

const fs = require("fs");
const path = require("path");
const G = require("./src/data.js");
const { T, SAGAS, CH, FR, BT, GCOL, TCOL, ARCS } = G;

const LANGS = ["en", "ms", "id"];
const LABEL = { en: "EN", ms: "BM", id: "ID" };
const HREFLANG = { en: "en", ms: "ms", id: "id" };
const OUT = path.join(__dirname, "dist");

// Strings used only on the generated detail pages
const D = {
  en: {
    homeTitle: "Grand Line Archive: One Piece map, bounties and Devil Fruits",
    homeDesc: "Interactive One Piece world map, bounty board, character and Devil Fruit database with a spoiler filter. In English, Malay and Indonesian.",
    chTitle: n => `${n}: bounty, Devil Fruit and profile`,
    frTitle: n => `${n}: type, user and powers`,
    back: "Back to the archive", firstSeen: "First appears", fruit: "Devil Fruit", noFruit: "No Devil Fruit",
    type: "Type", bountyHist: "Bounty history", related: "More in this group", users: "Linked character",
    later: "Later revealed", guardBtn: "Show anyway", allChars: "All characters", allFruits: "All Devil Fruits",
    pick: "Choose your language", afterSaga: "after",
    quizTitle: "Devil Fruit quiz: how well do you know One Piece?", quizH: "Devil Fruit quiz",
    quizDesc: "10 quick questions on Devil Fruits, their users and types. Beat the clock, build a streak and share your score. Spoiler-safe.",
    quizCta: "Think you know your Devil Fruits? Take the quiz",
    share: "Share this page", copyLink: "Copy link", copied: "Link copied"
  },
  ms: {
    homeTitle: "Grand Line Archive: peta One Piece, bounty dan Buah Iblis",
    homeDesc: "Peta dunia One Piece interaktif, papan bounty, pangkalan data watak dan Buah Iblis dengan tapisan spoiler. Dalam BM, English dan Bahasa Indonesia.",
    chTitle: n => `${n}: bounty, Buah Iblis dan profil`,
    frTitle: n => `${n}: jenis, pengguna dan kuasa`,
    back: "Kembali ke arkib", firstSeen: "Mula muncul", fruit: "Buah Iblis", noFruit: "Tiada Buah Iblis",
    type: "Jenis", bountyHist: "Sejarah bounty", related: "Lain dalam kumpulan ni", users: "Watak berkaitan",
    later: "Didedahkan kemudian", guardBtn: "Tunjuk juga", allChars: "Semua watak", allFruits: "Semua Buah Iblis",
    pick: "Pilih bahasa", afterSaga: "selepas",
    quizTitle: "Kuiz Buah Iblis: sejauh mana kau kenal One Piece?", quizH: "Kuiz Buah Iblis",
    quizDesc: "10 soalan pantas pasal Buah Iblis, pengguna dan jenisnya. Lawan masa, kumpul streak dan share markah kau. Selamat dari spoiler.",
    quizCta: "Rasa dah hafal semua Buah Iblis? Cuba kuiz ni",
    share: "Share page ni", copyLink: "Copy link", copied: "Link dah copy"
  },
  id: {
    homeTitle: "Grand Line Archive: peta One Piece, bounty, dan Buah Iblis",
    homeDesc: "Peta dunia One Piece interaktif, papan bounty, database karakter dan Buah Iblis dengan filter spoiler. Dalam Bahasa Indonesia, Melayu, dan Inggris.",
    chTitle: n => `${n}: bounty, Buah Iblis, dan profil`,
    frTitle: n => `${n}: tipe, pengguna, dan kekuatan`,
    back: "Kembali ke arsip", firstSeen: "Pertama muncul", fruit: "Buah Iblis", noFruit: "Tanpa Buah Iblis",
    type: "Tipe", bountyHist: "Riwayat bounty", related: "Lainnya di grup ini", users: "Karakter terkait",
    later: "Terungkap kemudian", guardBtn: "Tampilkan saja", allChars: "Semua karakter", allFruits: "Semua Buah Iblis",
    pick: "Pilih bahasa", afterSaga: "setelah",
    quizTitle: "Kuis Buah Iblis: seberapa kenal kamu dengan One Piece?", quizH: "Kuis Buah Iblis",
    quizDesc: "10 soal cepat tentang Buah Iblis, penggunanya, dan tipenya. Lawan waktu, kumpulkan streak, dan bagikan skormu. Aman dari spoiler.",
    quizCta: "Merasa hafal semua Buah Iblis? Coba kuisnya",
    share: "Bagikan halaman ini", copyLink: "Salin link", copied: "Link tersalin"
  }
};

const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const sagaName = (lang, i) => T[lang].sagaFmt(SAGAS[i - 1].n[lang]);
const UN = (u, lang) => (typeof u === "string" ? u : u[lang]);
const fmt = v => "฿" + Math.round(v).toLocaleString("en-US");
const write = (rel, html) => {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, html);
};

// ---------- pieces taken from the home template ----------
const home = fs.readFileSync(path.join(__dirname, "src/home.html"), "utf8")
  .replace(/<meta name="claude:search"[^>]*>\n?/, "");
const styles = [...home.matchAll(/<style>[\s\S]*?<\/style>/g)].map(m => m[0]);
const baseCss = styles[0] + "\n" + styles.find(s => s.includes(".top{")) + "\n" + styles.find(s => s.includes("footer{"));
const headerTpl = home.match(/<header class="top">[\s\S]*?<\/header>/)[0];
const footerTpl = home.match(/<footer[\s\S]*?<\/footer>/)[0];
const fontLinks = home.match(/<link rel="preconnect"[\s\S]*?display=swap" rel="stylesheet">/)[0];

// Language links for a page that exists at /<lang>/<rest>
const langLinks = (cur, rest) =>
  LANGS.map(l => `      <a href="/${l}/${rest}" hreflang="${HREFLANG[l]}" ${l === cur ? 'aria-current="page"' : ""}>${LABEL[l]}</a>`).join("\n");

const headTags = (lang, rest) => {
  const alts = LANGS.map(l => `<link rel="alternate" hreflang="${HREFLANG[l]}" href="${SITE}/${l}/${rest}">`).join("\n");
  return `<link rel="canonical" href="${SITE}/${lang}/${rest}">
${alts}
<link rel="alternate" hreflang="x-default" href="${SITE}/en/${rest}">
<meta property="og:site_name" content="Grand Line Archive">
<meta property="og:url" content="${SITE}/${lang}/${rest}">
<meta property="og:type" content="website">`;
};

// Pre-fill every data-t element with the right language so search engines see real text
// "Latest from the One Piece world" on the home page.
// Add a post: paste its link (an X post, or a YouTube video) and who posted it.
// note is optional: one short line in each language. Empty list = section hidden.
// Works with: an X post, an X profile, a YouTube video, or a YouTube channel (/channel/UC...),
// which shows that channel's latest uploads and updates by itself.
const FEED = [
  // { url: "https://x.com/SOME_ACCOUNT/status/1234567890", who: "@SOME_ACCOUNT", note: { en: "...", ms: "...", id: "..." } },
  { url: "https://www.youtube.com/channel/UCdAHaWcKdpbT5XkN2Er6BUQ", who: "ONE PIECE Official YouTube",
    note: { en: "The latest trailers and videos from the official One Piece channel.", ms: "Trailer dan video terbaru dari channel rasmi One Piece.", id: "Trailer dan video terbaru dari kanal resmi One Piece." } },
  { url: "https://x.com/Eiichiro_Staff", who: "@Eiichiro_Staff",
    note: { en: "Official One Piece staff account on X: news straight from the manga team.", ms: "Akaun rasmi staf One Piece di X: berita terus dari team manga.", id: "Akun resmi staf One Piece di X: kabar langsung dari tim manga." } },
];
const FEEDTXT = {
  en: { h: "Latest from the One Piece world", sub: "Posts from the creators, the official accounts and fellow fan projects. Tap a card to load it.", load: "Tap to load post", loadYt: "Tap to load video", loadCh: "Tap to load latest videos", visit: "Visit on X", open: "Open original", note: "Loading shows content from X or YouTube, which may set their cookies." },
  ms: { h: "Terkini dari dunia One Piece", sub: "Post dari pencipta, akaun rasmi dan projek peminat lain. Tekan kad untuk muat.", load: "Tekan untuk muat post", loadYt: "Tekan untuk muat video", loadCh: "Tekan untuk muat video terbaru", visit: "Lawat di X", open: "Buka asal", note: "Bila dimuat, kandungan datang dari X atau YouTube, yang mungkin letak cookie mereka." },
  id: { h: "Terbaru dari dunia One Piece", sub: "Postingan dari kreator, akun resmi, dan proyek penggemar lain. Ketuk kartu untuk memuat.", load: "Ketuk untuk memuat postingan", loadYt: "Ketuk untuk memuat video", loadCh: "Ketuk untuk memuat video terbaru", visit: "Kunjungi di X", open: "Buka asli", note: "Saat dimuat, konten berasal dari X atau YouTube, yang mungkin memasang cookie mereka." }
};
const ytId = u => (u.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/)([\w-]{11})/) || [])[1];
const feedSection = lang => {
  if (!FEED.length) return "";
  const t = FEEDTXT[lang];
  const cards = FEED.map(p => {
    const yt = ytId(p.url), url = p.url.replace("://twitter.com/", "://x.com/").replace(/\?.*$/, "");
    const ch = (p.url.match(/youtube\.com\/channel\/UC([\w-]{22})/) || [])[1];
    const xPost = /x\.com\/[^/]+\/status\/\d+/.test(url);
    const note = p.note && p.note[lang] ? `<p>${esc(p.note[lang])}</p>` : "";
    const head = `<article class="fcard"><div class="fwho"><b>${esc(p.who || "")}</b><span>${yt || ch ? "YouTube" : "X"}</span></div>${note}`;
    if (!yt && !ch && !xPost) // an X profile: X no longer allows timeline embeds for logged-out visitors, so link to it
      return head + `<a class="fload fvisit" href="${esc(url)}" target="_blank" rel="noopener">${esc(t.visit)}</a></article>`;
    const kind = ch ? "ch" : yt ? "yt" : "x", src = ch ? "UU" + ch : yt || url;
    return head + `<button type="button" class="fload" data-kind="${kind}" data-src="${esc(src)}">${esc(ch ? t.loadCh : yt ? t.loadYt : t.load)}</button>
<a class="fopen" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(t.open)}</a></article>`;
  }).join("");
  return `<style>
.feed .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:16px;margin-top:22px;align-items:start}
.feed .sub{color:var(--mute);margin:10px 0 0;max-width:62ch}
.fcard{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px;display:flex;flex-direction:column;gap:10px}
.fwho{display:flex;justify-content:space-between;gap:10px}
.fwho span{font-size:13px;font-weight:800;color:var(--mute)}
.fcard p{margin:0}
.fload{min-height:48px;border-radius:10px;border:2px dashed var(--sea);background:transparent;color:var(--ink);font-weight:800;cursor:pointer}
.fload:hover{border-style:solid;border-color:var(--sun)}
a.fvisit{display:flex;align-items:center;justify-content:center;text-decoration:none}
.fopen{font-size:14px;color:var(--mute)}
.fyt{position:relative;aspect-ratio:16/9}.fyt iframe{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:10px}
.feed small{display:block;margin-top:14px;color:var(--mute)}
</style>
<section class="band feed" id="latest"><div class="wrap">
<h2>${esc(t.h)}</h2><p class="sub">${esc(t.sub)}</p>
<div class="grid">${cards}</div>
<small>${esc(t.note)}</small>
</div></section>
<script>
document.querySelector(".feed").addEventListener("click",e=>{
  const b=e.target.closest("button.fload");if(!b)return;
  if(b.dataset.kind==="yt"||b.dataset.kind==="ch"){
    const w=document.createElement("div");w.className="fyt";
    const f=document.createElement("iframe");f.src=b.dataset.kind==="ch"?"https://www.youtube-nocookie.com/embed/videoseries?list="+encodeURIComponent(b.dataset.src):"https://www.youtube-nocookie.com/embed/"+encodeURIComponent(b.dataset.src)+"?autoplay=1";
    f.allow="autoplay; encrypted-media; picture-in-picture";f.allowFullscreen=true;f.title="YouTube";w.appendChild(f);b.replaceWith(w);return;
  }
  const q=document.createElement("blockquote");q.className="twitter-tweet";q.dataset.dnt="true";
  if(matchMedia("(prefers-color-scheme: dark)").matches)q.dataset.theme="dark";
  const a=document.createElement("a");a.href=b.dataset.src;a.textContent=b.dataset.src;q.appendChild(a);b.replaceWith(q);
  if(window.twttr&&twttr.widgets)twttr.widgets.load(q.parentNode);
  else if(!document.getElementById("xw")){const s=document.createElement("script");s.id="xw";s.async=true;s.src="https://platform.twitter.com/widgets.js";document.body.appendChild(s)}
});
</script>`;
};

const SOC = {
  en: { follow: "Follow us", soon: "soon" },
  ms: { follow: "Ikuti kami", soon: "akan datang" },
  id: { follow: "Ikuti kami", soon: "segera" }
};
const socialRow = lang => `<div class="social"><b>${SOC[lang].follow}</b>${Object.entries(SOCIAL).map(([n, u]) =>
  u ? `<a href="${esc(u)}" target="_blank" rel="noopener me">${n}</a>` : `<span class="soon" aria-disabled="true">${n}<small>${SOC[lang].soon}</small></span>`).join("")}</div>`;

const fillText = (html, lang) =>
  html.replace(/(<([a-z0-9]+)[^>]*\sdata-t="([A-Za-z]+)"[^>]*>)([^<]*)(<\/\2>)/g, (all, open, tag, key, txt, close) => {
    const v = T[lang][key];
    return typeof v === "string" ? open + esc(v) + close : all;
  });

const header = (lang, rest) =>
  fillText(headerTpl, lang)
    .replace(/href="#/g, `href="/${lang}/#`)
    .replace("{{LANG_LINKS}}", langLinks(lang, rest))
    .replace(/\{\{LANG\}\}/g, lang)
    .replace(">Hide spoilers<", ">" + esc(T[lang].shield) + "<");

// Small script for detail pages: spoiler switch + hiding anything past the reader's progress
const guardJs = `<script>
{
const S={get(k,d){try{const v=localStorage.getItem("gla-"+k);return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem("gla-"+k,v)}catch(e){}}};
S.set("lang",document.documentElement.lang);
let prog=+S.get("prog","11");if(!(prog>=1&&prog<=11))prog=11;
let shield=S.get("shield","1")==="1";
const sw=document.getElementById("shield");
function apply(){
  const P=shield?prog:11;
  sw.setAttribute("aria-pressed",shield);
  document.querySelectorAll("[data-s]").forEach(e=>{if(e.dataset.open)return;e.classList.toggle("locked",+e.dataset.s>P)});
}
sw.addEventListener("click",()=>{shield=!shield;S.set("shield",shield?"1":"0");apply()});
document.addEventListener("click",e=>{const b=e.target.closest(".reveal");if(!b)return;const box=b.closest("[data-s]");box.dataset.open="1";box.classList.remove("locked")});
apply();
}
</script>`;

const detailCss = `<style>
main.band{max-width:900px;margin:0 auto}
.crumb{font-size:14px;margin-bottom:18px}
.crumb a{color:var(--mute)}
.hero{display:flex;gap:20px;align-items:center;flex-wrap:wrap;margin-bottom:22px}
.av{flex:none;width:84px;height:84px;border-radius:50%;display:grid;place-items:center;font-family:"Alfa Slab One",Georgia,serif;font-size:30px;color:#fff}
h1{font-size:clamp(32px,5vw,48px)}
.tags{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.tag{font-size:14px;font-weight:800;padding:4px 10px;border-radius:999px;background:color-mix(in srgb,var(--sea) 14%,transparent);color:var(--ink);text-decoration:none}
a.tag:hover{text-decoration:underline}
.tag.red{background:color-mix(in srgb,var(--red) 18%,transparent)}
.lead{font-size:19px;max-width:65ch;margin:0 0 28px}
h2{font-size:26px;margin:34px 0 14px}
.hist{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
.hist li{display:flex;justify-content:space-between;gap:12px;padding:12px 0;border-bottom:1px solid var(--line)}
.hist b{font-family:"Alfa Slab One",Georgia,serif;font-weight:400;font-size:18px;white-space:nowrap;font-variant-numeric:tabular-nums}
.hist span{color:var(--mute)}
.box{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:16px 18px}
.box h3{font-size:20px;margin-bottom:6px}
.box p{margin:6px 0 0}
.links{display:flex;flex-wrap:wrap;gap:8px}
.links a{border:1px solid var(--line);border-radius:999px;padding:8px 14px;color:var(--ink);text-decoration:none;font-weight:700;font-size:15px;background:var(--card)}
.links a:hover{border-color:var(--sea)}
[data-s]{position:relative}
.reveal{display:none}
.locked>*:not(.reveal){filter:blur(9px);user-select:none;pointer-events:none}
.locked>.reveal{display:flex;position:absolute;inset:0;z-index:2;align-items:center;justify-content:center;text-align:center;flex-direction:column;gap:10px;padding:12px}
.reveal button{min-height:44px;padding:0 18px;border-radius:999px;border:0;background:var(--sun);color:#0b1d2b;font-weight:800;font:inherit;font-weight:800;cursor:pointer}
.reveal strong{background:var(--bg);padding:4px 10px;border-radius:8px}
a.locked{display:none}
.hist .locked>.reveal{flex-direction:row;justify-content:flex-end}
.hist .reveal strong{display:none}
.cta{margin:30px 0 0}
.share{margin-top:40px;padding-top:6px;border-top:1px solid var(--line)}
.share .copy{border:1px solid var(--line);border-radius:999px;padding:8px 14px;color:var(--ink);font-weight:700;font-size:15px;background:var(--card);cursor:pointer;font-family:inherit}
.share .copy:hover{border-color:var(--sea)}
.cta a{display:inline-block;background:var(--hot);color:#0b1d2b;font-weight:800;text-decoration:none;padding:12px 18px;border-radius:999px}
</style>`;

const reveal = (lang, s) =>
  `<div class="reveal"><strong>${esc(T[lang].hidT)} · ${esc(sagaName(lang, s))}</strong><button type="button">${esc(D[lang].guardBtn)}</button></div>`;

// Share buttons for any page. Plain links, so they work without JavaScript.
const shareBar = (lang, rest, title) => {
  const d = D[lang], url = `${SITE}/${lang}/${rest}`, u = encodeURIComponent(url), t = encodeURIComponent(title + " | Grand Line Archive");
  const nets = [
    ["WhatsApp", `https://wa.me/?text=${t}%20${u}`],
    ["Threads", `https://www.threads.net/intent/post?text=${t}%20${u}`],
    ["X", `https://x.com/intent/post?text=${t}&url=${u}`],
    ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${u}`],
    ["Telegram", `https://t.me/share/url?url=${u}&text=${t}`]
  ];
  return `<div class="share"><h2>${esc(d.share)}</h2><div class="links">${nets.map(([n, h]) => `<a href="${esc(h)}" target="_blank" rel="noopener">${n}</a>`).join("")}<button type="button" class="copy" data-url="${esc(url)}" data-done="${esc(d.copied)}">${esc(d.copyLink)}</button></div></div>`;
};
const shareJs = `<script>
document.addEventListener("click",async e=>{const b=e.target.closest(".copy");if(!b)return;try{await navigator.clipboard.writeText(b.dataset.url);b.textContent=b.dataset.done}catch(x){}});
</script>`;

const page = (lang, rest, title, desc, body, extra = "") => `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | Grand Line Archive</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${headTags(lang, rest)}
${fontLinks}
${baseCss}
${detailCss}
${extra}
</head>
<body>
${header(lang, rest)}
<main class="band">
${body}
${shareBar(lang, rest, title)}
</main>
${fillText(footerTpl, lang).replace("{{SOCIAL}}", socialRow(lang))}
${guardJs}
${shareJs}
</body>
</html>
`;

const initials = n => n.replace(/^Dr\. /, "").split(/[ .]+/).filter(Boolean).map(w => w[0]).slice(0, 2).join("");
const urls = []; // [restPath] for the sitemap

// ---------- character pages ----------
for (const c of CH) {
  const rest = `characters/${c.k}/`;
  urls.push(rest);
  for (const lang of LANGS) {
    const L = T[lang], d = D[lang];
    const f = FR.find(x => x.k === c.f);
    const b = BT.find(x => x.n === c.n);
    const fruitTag = f
      ? `<a class="tag red" href="/${lang}/devil-fruits/${f.k}/" data-s="${f.s}">${esc(f.n)}</a>` +
        (f.alt || []).filter(a => a.n).map(a => `<a class="tag red" href="/${lang}/devil-fruits/${f.k}/" data-s="${a.s}">${esc(a.n)}</a>`).join("")
      : `<span class="tag">${esc(d.noFruit)}</span>`;
    const hist = b
      ? `<h2>${esc(d.bountyHist)}</h2><ul class="hist">${b.h.map(([s, v]) => `<li data-s="${s}"><b>${fmt(v)}</b><span>${esc(d.afterSaga)} ${esc(sagaName(lang, s))}</span>${reveal(lang, s)}</li>`).join("")}</ul>`
      : "";
    const rel = CH.filter(x => x.g === c.g && x.k !== c.k);
    const body = `<div class="crumb"><a href="/${lang}/#database">${esc(d.back)}</a></div>
<div data-s="${c.s}">
<div class="hero"><div class="av" style="background:${GCOL[c.g]}">${esc(initials(c.n))}</div>
<div><h1>${esc(c.n)}</h1><div class="tags"><span class="tag">${esc(L.groups[c.g])}</span><span class="tag">${esc(d.firstSeen)}: ${esc(sagaName(lang, c.s))}</span>${fruitTag}</div></div></div>
<p class="lead">${esc(c.d[lang])}</p>
${hist}
${reveal(lang, c.s)}
</div>
<h2>${esc(d.related)}</h2>
<div class="links">${rel.map(x => `<a href="/${lang}/characters/${x.k}/" data-s="${x.s}">${esc(x.n)}</a>`).join("")}</div>`;
    write(`${lang}/${rest}index.html`, page(lang, rest, d.chTitle(c.n), c.d[lang], body));
  }
}

// ---------- Devil Fruit pages ----------
for (const f of FR) {
  const rest = `devil-fruits/${f.k}/`;
  urls.push(rest);
  for (const lang of LANGS) {
    const L = T[lang], d = D[lang];
    const users = CH.filter(x => x.f === f.k);
    const alts = (f.alt || []).map(a => `<div class="box" data-s="${a.s}"><h3>${esc(d.later)}${a.n ? ": " + esc(a.n) : ""}</h3>${a.t ? `<div class="tags"><span class="tag" style="background:${TCOL[a.t]};color:#fff">${esc(a.t)}</span></div>` : ""}${a.u ? `<p>${esc(L.user)}: ${esc(UN(a.u, lang))}</p>` : ""}${a.d ? `<p>${esc(a.d[lang])}</p>` : ""}${reveal(lang, a.s)}</div>`).join("");
    const body = `<div class="crumb"><a href="/${lang}/#database">${esc(d.back)}</a></div>
<div data-s="${f.s}">
<div class="hero"><div class="av" style="background:${TCOL[f.t]}">${esc(f.t[0])}</div>
<div><h1>${esc(f.n)}</h1><div class="tags"><span class="tag">${esc(d.type)}: ${esc(f.t)}</span><span class="tag red">${esc(L.user)}: ${esc(UN(f.u, lang))}</span><span class="tag">${esc(d.firstSeen)}: ${esc(sagaName(lang, f.s))}</span></div></div></div>
<p class="lead">${esc(f.d[lang])}</p>
${alts}
${users.length ? `<h2>${esc(d.users)}</h2><div class="links">${users.map(x => `<a href="/${lang}/characters/${x.k}/">${esc(x.n)}</a>`).join("")}</div>` : ""}
${reveal(lang, f.s)}
</div>
<p class="cta"><a href="/${lang}/quiz/">${esc(d.quizCta)}</a></p>
<h2>${esc(d.allFruits)}</h2>
<div class="links">${FR.filter(x => x.k !== f.k).map(x => `<a href="/${lang}/devil-fruits/${x.k}/" data-s="${x.s}">${esc(x.n)}</a>`).join("")}</div>`;
    write(`${lang}/${rest}index.html`, page(lang, rest, d.frTitle(f.n), f.d[lang], body));
  }
}

// ---------- Devil Fruit quiz ----------
const quizCss = `<style>
#quiz{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:clamp(18px,3vw,30px);margin-top:22px}
.qnote{color:var(--mute);margin:0 0 14px}
.qbest{margin:0 0 18px}
.qbtn{min-height:46px;padding:0 20px;border-radius:999px;border:0;background:var(--sea);color:#fff;font-weight:800;cursor:pointer}
.qbtn.big{background:var(--hot);color:#0b1d2b;font-size:18px;padding:0 28px}
.qbtn.ghost{background:transparent;color:var(--ink);border:2px solid var(--line)}
.qbar{display:flex;flex-wrap:wrap;gap:6px 20px;font-size:15px;color:var(--mute)}
.qbar b{color:var(--ink)}
.qtime{height:8px;border-radius:99px;background:var(--line);overflow:hidden;margin:12px 0 20px}
.qtime i{display:block;height:100%;background:var(--hot);transition:width .1s linear}
.qq{font-size:clamp(22px,3.4vw,30px);margin:0 0 18px}
.qopts{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px}
.qopt{min-height:56px;text-align:left;padding:12px 16px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);font-weight:700;font-size:16px;cursor:pointer;border-left:6px solid var(--tc,var(--sea))}
.qopt:hover:not(:disabled){border-color:var(--sun)}
.qopt.ok{background:color-mix(in srgb,#2f9d4a 22%,var(--bg));border-color:#2f9d4a}
.qopt.no{background:color-mix(in srgb,var(--red) 22%,var(--bg));border-color:var(--red)}
.qopt:disabled{cursor:default}
.qfeed{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin-top:18px;min-height:46px}
.qfeed a{color:var(--ink)}
.qfeed .qbtn{margin-left:auto}
.g{color:#2f9d4a}.r{color:var(--red)}
.qbig{font-family:"Alfa Slab One",Georgia,serif;font-size:64px;line-height:1;margin:6px 0}
.qrow{display:flex;flex-wrap:wrap;gap:10px;margin:18px 0 6px}
#quiz h3{font-size:20px;margin:26px 0 12px}
</style>`;
urls.push("quiz/");
for (const lang of LANGS) {
  const d = D[lang];
  const body = `<div class="crumb"><a href="/${lang}/#database">${esc(d.back)}</a></div>
<h1>${esc(d.quizH)}</h1>
<p class="lead" style="margin:12px 0 0">${esc(d.quizDesc)}</p>
<section id="quiz" aria-live="polite"></section>
<script src="/assets/data.js"></script>
<script src="/assets/quiz.js"></script>`;
  write(`${lang}/quiz/index.html`, page(lang, "quiz/", d.quizTitle, d.quizDesc, body, quizCss));
}

// ---------- daily character + games hub ----------
const DY = {
  en: { title: "Daily One Piece character: guess today's mystery pirate", h: "Daily character", desc: "A new mystery One Piece character every day. Six guesses, a new clue after each miss. Keep your streak going and share your result.",
    hub: "Play: One Piece mini games", hubH: "Play", hubDesc: "Mini games for One Piece fans. A new daily puzzle every day, plus quick quizzes. All spoiler-safe.",
    dTag: "New every day", qTag: "10 questions",
    cTitle: "Which Straw Hat are you? One Piece personality quiz", cH: "Which Straw Hat are you?", cTag: "Personality + growth",
    cDesc: "Answer 10 questions about how you live and work. Find your Straw Hat crewmate, your real strength and three practical tips to grow.",
    bTitle: "Bounty Clash: daily One Piece card battle with a ranking", bH: "Bounty Clash", bTag: "Daily ranking",
    bDesc: "Pick 5 character cards on a 100 Berry Point budget, choose your captain and beat today's rival crew. A hidden twist every day. Climb the daily and weekly ranking." },
  ms: { title: "Teka Watak Harian One Piece: siapa watak misteri hari ni?", h: "Teka Watak Harian", desc: "Watak One Piece misteri baru setiap hari. Enam cubaan, klu baru setiap kali salah. Jaga streak kau dan share result.",
    hub: "Main: mini game One Piece", hubH: "Main", hubDesc: "Mini game untuk peminat One Piece. Teka-teki baru setiap hari, dan kuiz pantas. Semua selamat dari spoiler.",
    dTag: "Baru setiap hari", qTag: "10 soalan",
    cTitle: "Kau ahli kru Straw Hat yang mana? Kuiz personaliti One Piece", cH: "Kau ahli kru yang mana?", cTag: "Personaliti + perkembangan diri",
    cDesc: "Jawab 10 soalan pasal cara kau hidup dan bekerja. Kenal ahli kru Straw Hat kau, kekuatan sebenar kau dan tiga tips praktikal untuk berkembang.",
    bTitle: "Bounty Clash: lawan kad One Piece harian dengan ranking", bH: "Bounty Clash", bTag: "Ranking harian",
    bDesc: "Pilih 5 kad watak dengan bajet 100 Berry Point, pilih kapten dan kalahkan kru lawan hari ni. Twist rahsia setiap hari. Panjat ranking harian dan mingguan." },
  id: { title: "Tebak Karakter Harian One Piece: siapa karakter misteri hari ini?", h: "Tebak Karakter Harian", desc: "Karakter One Piece misteri baru setiap hari. Enam tebakan, petunjuk baru setiap kali salah. Jaga streak dan bagikan hasilmu.",
    hub: "Main: mini game One Piece", hubH: "Main", hubDesc: "Mini game untuk penggemar One Piece. Teka-teki baru setiap hari, plus kuis cepat. Semua aman dari spoiler.",
    dTag: "Baru setiap hari", qTag: "10 soal",
    cTitle: "Kamu anggota kru Topi Jerami yang mana? Kuis kepribadian One Piece", cH: "Kamu anggota kru yang mana?", cTag: "Kepribadian + pengembangan diri",
    cDesc: "Jawab 10 soal tentang caramu hidup dan bekerja. Temukan rekan kru Topi Jerami-mu, kekuatan aslimu, dan tiga tips praktis untuk berkembang.",
    bTitle: "Bounty Clash: duel kartu One Piece harian dengan peringkat", bH: "Bounty Clash", bTag: "Peringkat harian",
    bDesc: "Pilih 5 kartu karakter dengan anggaran 100 Berry Point, pilih kapten, dan kalahkan kru lawan hari ini. Twist rahasia setiap hari. Naiki peringkat harian dan mingguan." }
};
const dailyCss = `<style>
#daily{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:clamp(18px,3vw,30px);margin-top:22px}
.dnote{color:var(--mute);margin:0 0 14px}
.clues{list-style:none;margin:0 0 18px;padding:0;display:grid;gap:8px}
.clues li{display:flex;flex-wrap:wrap;gap:4px 12px;align-items:baseline;padding:10px 14px;border-radius:12px;background:var(--bg);border:1px solid var(--line)}
.clues li b{min-width:9em;font-size:14px;color:var(--mute)}
.clues li span{font-weight:800}
.clues li.hid{opacity:.5;border-style:dashed}
.dform{display:flex;gap:8px;flex-wrap:wrap}
.dform input{flex:1 1 220px;min-height:48px;font:inherit;font-size:17px;padding:8px 14px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}
.dform input:focus{border-color:var(--sun);outline:0}
.dmsg{min-height:1.4em;margin:8px 0 0;color:var(--red);font-weight:700}
.dleft{margin:0;color:var(--mute);font-weight:800}
.guesses{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:8px}
.guesses li{padding:10px 14px;border-radius:12px;border:1px solid var(--line);background:var(--bg)}
.guesses li.win{border-color:#2f9d4a;background:color-mix(in srgb,#2f9d4a 18%,var(--bg))}
.guesses li div{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
.guesses span{font-size:13px;font-weight:800;padding:3px 9px;border-radius:999px}
.guesses span.ok{background:color-mix(in srgb,#2f9d4a 25%,transparent)}
.guesses span.no{background:color-mix(in srgb,var(--red) 20%,transparent)}
.dend{margin-top:20px}
.dend a{color:var(--ink)}
.dstats{display:flex;flex-wrap:wrap;gap:6px 20px;color:var(--mute)}
.dstats b{color:var(--ink)}
a.qbtn{display:inline-flex;align-items:center;text-decoration:none}
.games{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px;margin-top:24px}
.game{position:relative;display:flex;flex-direction:column;gap:8px;padding:22px;border-radius:18px;background:var(--grad);color:#fff;text-decoration:none;min-height:180px;transition:transform .15s}
.game:hover{transform:translateY(-3px)}
.game h2{font-size:28px;margin:0}
.game p{margin:0;color:#e6eef5}
.game .tag{align-self:flex-start;background:var(--hot);color:#0b1d2b;font-size:13px;font-weight:800;padding:4px 10px;border-radius:999px}
.game.alt{background:linear-gradient(135deg,#d23a2c,#7a2c6e 60%,#0a3557)}
.game.crew{background:linear-gradient(135deg,#2f7d3a,#1f5f8b 55%,#4b2a86)}
#crew{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:clamp(18px,3vw,30px);margin-top:22px}
.cfriend{font-weight:800;font-size:18px;margin:0 0 10px}
.cres{border-left:6px solid var(--c);padding-left:16px}
.ctitle{font-weight:800;color:var(--c);font-size:18px;margin:-8px 0 10px}
.cres h3{font-size:19px;margin:18px 0 6px}
.cres p{margin:0}
.ctips{margin:0;padding-left:22px;display:grid;gap:6px}
.game.clash{background:linear-gradient(135deg,#b8860b,#d23a2c 55%,#0a3557)}
#clash{margin-top:22px;display:grid;gap:18px}
#clash>.dnote{margin:0}
.carena{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:10px}
.carena>div,.ctray,.crank,.cres{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:14px 16px;display:flex;flex-direction:column;gap:4px}
.carena small{font-size:13px;font-weight:800;color:var(--mute);text-transform:uppercase;letter-spacing:.04em}
.carena span{color:var(--mute);font-size:15px}
.ctop{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}
.ctop h3,.cres h3{margin:0;font-size:19px}
.cbud b{font-size:18px}.cbud.bad b{color:var(--red)}
.cpicked{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:10px 0}
.cpick{position:relative;display:flex;flex-direction:column;gap:2px;padding:10px 12px;border-radius:12px;background:var(--bg);border:2px solid var(--line)}
.cpick.iscap{border-color:var(--sun)}
.cpick span{font-size:13px;color:var(--mute);font-weight:700}
.crm{position:absolute;top:4px;right:4px;width:28px;height:28px;border:0;border-radius:50%;background:transparent;color:var(--mute);cursor:pointer;font-weight:800}
.ccap{margin-top:6px;min-height:34px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--ink);font-weight:800;font-size:13px;cursor:pointer}
.iscap .ccap{background:var(--sun);color:#0b1d2b;border-color:var(--sun)}
.ctray .qbtn:disabled{opacity:.55;cursor:default}
.cgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,200px),1fr));gap:10px}
.cbtn{all:unset;cursor:pointer;display:block;border-radius:14px}
.cbtn:focus-visible{outline:3px solid var(--sun)}
.cbtn:disabled{cursor:default;opacity:.45}
.ccard{height:100%;box-sizing:border-box;padding:12px 14px;border-radius:14px;background:var(--card);border:2px solid var(--line);border-top:6px solid var(--gc);display:flex;flex-direction:column;gap:6px;transition:transform .12s}
.cbtn:not(:disabled):hover .ccard{transform:translateY(-2px)}
.cbtn.on .ccard{border-color:var(--sun);background:color-mix(in srgb,var(--sun) 12%,var(--card))}
.chead{display:flex;justify-content:space-between;gap:8px;align-items:baseline}
.cost{flex:none;font-weight:800;font-size:13px;background:var(--hot);color:#0b1d2b;padding:2px 8px;border-radius:999px}
.cmeta{font-size:13px;color:var(--mute);font-weight:700}
.cstats{display:grid;gap:4px}
.cs{position:relative;display:flex;justify-content:space-between;font-size:13px;padding:2px 8px;border-radius:6px;background:var(--bg);overflow:hidden}
.cs i{font-style:normal;position:relative}.cs b{position:relative}
.cs em{position:absolute;left:0;top:0;bottom:0;background:color-mix(in srgb,var(--gc) 30%,transparent)}
.cs.focus{outline:2px solid var(--sun)}
.cvs{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px;margin:10px 0}
.crows,.cboard{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px}
.crows li,.cboard li{display:flex;gap:10px;justify-content:space-between;align-items:baseline;padding:8px 12px;border-radius:10px;background:var(--bg)}
.crows li span:first-child,.cboard li span{flex:1}
.crows i{font-style:normal;font-weight:800}
.cboard{counter-reset:r}
.cboard li:before{counter-increment:r;content:"#" counter(r);font-weight:800;color:var(--mute);min-width:2.4em}
.cboard li.me{outline:2px solid var(--sun)}
.cboard small{color:var(--mute)}
.ctabs{display:flex;gap:6px}
.ctabs button{min-height:38px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:transparent;color:var(--ink);font-weight:800;cursor:pointer}
.ctabs button.on{background:var(--sea);color:#fff;border-color:var(--sea)}
</style>`;
urls.push("daily/", "play/", "crew/", "clash/");
for (const lang of LANGS) {
  const y = DY[lang], d = D[lang];
  const body = `<div class="crumb"><a href="/${lang}/play/">${esc(y.hubH)}</a></div>
<h1>${esc(y.h)}</h1>
<p class="lead" style="margin:12px 0 0">${esc(y.desc)}</p>
<section id="daily" aria-live="polite"></section>
<script src="/assets/data.js"></script>
<script src="/assets/daily.js"></script>`;
  write(`${lang}/daily/index.html`, page(lang, "daily/", y.title, y.desc, body, quizCss + dailyCss));
  const hub = `<div class="crumb"><a href="/${lang}/">${esc(d.back)}</a></div>
<h1>${esc(y.hubH)}</h1>
<p class="lead" style="margin:12px 0 0">${esc(y.hubDesc)}</p>
<div class="games">
<a class="game clash" href="/${lang}/clash/"><span class="tag">${esc(y.bTag)}</span><h2>${esc(y.bH)}</h2><p>${esc(y.bDesc)}</p></a>
<a class="game" href="/${lang}/daily/"><span class="tag">${esc(y.dTag)}</span><h2>${esc(y.h)}</h2><p>${esc(y.desc)}</p></a>
<a class="game crew" href="/${lang}/crew/"><span class="tag">${esc(y.cTag)}</span><h2>${esc(y.cH)}</h2><p>${esc(y.cDesc)}</p></a>
<a class="game alt" href="/${lang}/quiz/"><span class="tag">${esc(y.qTag)}</span><h2>${esc(d.quizH)}</h2><p>${esc(d.quizDesc)}</p></a>
</div>`;
  const crewBody = `<div class="crumb"><a href="/${lang}/play/">${esc(y.hubH)}</a></div>
<h1>${esc(y.cH)}</h1>
<p class="lead" style="margin:12px 0 0">${esc(y.cDesc)}</p>
<section id="crew" aria-live="polite"></section>
<script src="/assets/crew.js"></script>`;
  write(`${lang}/crew/index.html`, page(lang, "crew/", y.cTitle, y.cDesc, crewBody, quizCss + dailyCss));
  const clashBody = `<div class="crumb"><a href="/${lang}/play/">${esc(y.hubH)}</a></div>
<h1>${esc(y.bH)}</h1>
<section id="clash" aria-live="polite"></section>
<script src="/assets/data.js"></script>
<script src="/assets/clash-core.js"></script>
<script src="/assets/clash.js"></script>`;
  write(`${lang}/clash/index.html`, page(lang, "clash/", y.bTitle, y.bDesc, clashBody, quizCss + dailyCss));
  write(`${lang}/play/index.html`, page(lang, "play/", y.hub, y.hubDesc, hub, dailyCss));
}

// ---------- manga guide: every arc and its chapters ----------
const MG = {
  en: { title: "One Piece manga guide: every arc and chapter range", h: "Manga guide: every arc and chapter",
    desc: "Every One Piece arc in order with its chapter range, saga and a spoiler-light summary. Find which arc any chapter belongs to.",
    find: "Which arc is a chapter in?", ph: "Chapter number, e.g. 650", inArc: (c, a, s) => `Chapter ${c} is in the ${a} arc (${s}).`, beyond: c => `Chapter ${c} hasn't been mapped yet.`,
    setProg: "I've read up to here: hide spoilers after this", chap: (a, b) => b ? `Chapters ${a}–${b}` : `Chapter ${a} onwards`, count: n => `${n} chapters`, ongoing: "ongoing",
    arcs: "arcs", read: "Read it legally", readTxt: "MANGA Plus by Shueisha publishes One Piece officially and for free, including the newest chapters. Buying the volumes supports Oda and the team.", readBtn: "Open MANGA Plus" },
  ms: { title: "Panduan manga One Piece: setiap arc dan julat chapter", h: "Panduan manga: setiap arc dan chapter",
    desc: "Semua arc One Piece ikut turutan, dengan julat chapter, saga dan ringkasan tanpa spoiler besar. Cari chapter mana masuk arc apa.",
    find: "Chapter ni dalam arc apa?", ph: "Nombor chapter, contoh 650", inArc: (c, a, s) => `Chapter ${c} dalam arc ${a} (${s}).`, beyond: c => `Chapter ${c} belum dimasukkan lagi.`,
    setProg: "Aku dah baca sampai sini: sorok spoiler selepas ni", chap: (a, b) => b ? `Chapter ${a}–${b}` : `Chapter ${a} dan seterusnya`, count: n => `${n} chapter`, ongoing: "sedang berjalan",
    arcs: "arc", read: "Baca secara sah", readTxt: "MANGA Plus dari Shueisha terbitkan One Piece secara rasmi dan percuma, termasuk chapter terbaru. Beli volume pula sokong Oda dan team dia.", readBtn: "Buka MANGA Plus" },
  id: { title: "Panduan manga One Piece: setiap arc dan rentang chapter", h: "Panduan manga: setiap arc dan chapter",
    desc: "Semua arc One Piece berurutan, dengan rentang chapter, saga, dan ringkasan minim spoiler. Cari chapter tertentu ada di arc mana.",
    find: "Chapter ini ada di arc apa?", ph: "Nomor chapter, misalnya 650", inArc: (c, a, s) => `Chapter ${c} ada di arc ${a} (${s}).`, beyond: c => `Chapter ${c} belum dimasukkan.`,
    setProg: "Aku sudah baca sampai sini: sembunyikan spoiler setelahnya", chap: (a, b) => b ? `Chapter ${a}–${b}` : `Chapter ${a} dan seterusnya`, count: n => `${n} chapter`, ongoing: "sedang berjalan",
    arcs: "arc", read: "Baca secara legal", readTxt: "MANGA Plus dari Shueisha menerbitkan One Piece secara resmi dan gratis, termasuk chapter terbaru. Membeli volume mendukung Oda dan timnya.", readBtn: "Buka MANGA Plus" }
};
const mangaCss = `<style>
.mfind{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:18px;margin:22px 0 8px}
.mfind label{font-weight:800;display:block;margin-bottom:8px}
.mfind input{width:100%;max-width:320px;min-height:48px;font:inherit;font-size:17px;padding:8px 14px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}
.mfind input:focus{border-color:var(--sun);outline:0}
#mres{margin:12px 0 0;min-height:1.5em;font-weight:700}
#mset{display:none;margin-top:10px;min-height:44px;padding:0 18px;border-radius:999px;border:0;background:var(--hot);color:#0b1d2b;font:inherit;font-weight:800;cursor:pointer}
.saga{margin-top:34px}
.saga h2{display:flex;justify-content:space-between;align-items:baseline;gap:12px;flex-wrap:wrap}
.saga h2 small{font-family:"Nunito Sans",system-ui,sans-serif;font-size:15px;color:var(--mute);font-weight:700}
.arcs{list-style:none;margin:0;padding:0;display:grid;gap:10px}
.arc{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:14px 16px}
.arc.hit{border-color:var(--sun);box-shadow:0 0 0 3px color-mix(in srgb,var(--sun) 35%,transparent)}
.arc h3{font-size:19px}
.arc .meta{display:flex;flex-wrap:wrap;gap:6px 14px;font-size:14px;font-weight:800;color:var(--mute);margin:4px 0 6px}
.arc p{margin:0}
.read{margin-top:40px;background:var(--grad);color:#fff;border-radius:16px;padding:20px}
.read h2{margin:0 0 8px}.read p{margin:0 0 14px;color:#e6eef5}
.read a{display:inline-flex;align-items:center;min-height:46px;padding:0 20px;border-radius:999px;background:var(--hot);color:#0b1d2b;font-weight:800;text-decoration:none}
</style>`;
urls.push("manga/");
for (const lang of LANGS) {
  const m = MG[lang];
  const groups = SAGAS.map((sg, i) => {
    const s = i + 1, arcs = ARCS.filter(a => a.s === s);
    const from = arcs[0].a, to = arcs[arcs.length - 1].b;
    return `<section class="saga" data-s="${s}"><h2>${esc(sagaName(lang, s))}<small>${esc(m.chap(from, to))} · ${arcs.length} ${esc(m.arcs)}</small></h2>
<ul class="arcs">${arcs.map(a => `<li class="arc" id="arc-${a.a}" data-a="${a.a}"><h3>${esc(a.n)}</h3><div class="meta"><span>${esc(m.chap(a.a, a.b))}</span><span>${a.b ? esc(m.count(a.b - a.a + 1)) : esc(m.ongoing)}</span></div><p>${esc(a.d[lang])}</p></li>`).join("")}</ul>
${reveal(lang, s)}</section>`;
  }).join("\n");
  const arcData = JSON.stringify(ARCS.map(a => [a.n, a.s, a.a, a.b]));
  const sagaNames = JSON.stringify(SAGAS.map((_, i) => sagaName(lang, i + 1)));
  const body = `<div class="crumb"><a href="/${lang}/">${esc(D[lang].back)}</a></div>
<h1>${esc(m.h)}</h1>
<p class="lead" style="margin:12px 0 0">${esc(m.desc)}</p>
<div class="mfind"><label for="mq">${esc(m.find)}</label><input id="mq" type="number" inputmode="numeric" min="1" placeholder="${esc(m.ph)}">
<p id="mres" aria-live="polite"></p><button type="button" id="mset">${esc(m.setProg)}</button></div>
${groups}
<div class="read"><h2>${esc(m.read)}</h2><p>${esc(m.readTxt)}</p><a href="https://mangaplus.shueisha.co.jp/" target="_blank" rel="noopener">${esc(m.readBtn)}</a></div>
<script>
{const A=${arcData},SN=${sagaNames},q=document.getElementById("mq"),res=document.getElementById("mres"),set=document.getElementById("mset");
const T={inArc:${m.inArc.toString()},beyond:${m.beyond.toString()}};let hit=null;
q.addEventListener("input",()=>{document.querySelectorAll(".arc.hit").forEach(e=>e.classList.remove("hit"));set.style.display="none";
  const c=Math.floor(+q.value);if(!c||c<1){res.textContent="";return}
  hit=c>1250?null:A.find(a=>c>=a[2]&&(a[3]===null||c<=a[3]));
  if(!hit){res.textContent=T.beyond(c);return}
  res.textContent=T.inArc(c,hit[0],SN[hit[1]-1]);set.style.display="inline-flex";
  const el=document.getElementById("arc-"+hit[2]);const box=el.closest("[data-s]");if(!box.classList.contains("locked")){el.classList.add("hit")}});
set.addEventListener("click",()=>{if(!hit)return;try{localStorage.setItem("gla-prog",String(hit[1]));localStorage.setItem("gla-shield","1")}catch(e){}location.reload()});}
</script>`;
  write(`${lang}/manga/index.html`, page(lang, "manga/", m.title, m.desc, body, mangaCss));
}

// ---------- language home pages ----------
urls.unshift("");
for (const lang of LANGS) {
  const d = D[lang];
  const html = fillText(home, lang)
    .replace(/\{\{LANG\}\}/g, lang)
    .replace(/\{\{SOCIAL\}\}/g, socialRow(lang))
    .replace("{{FEED}}", feedSection(lang))
    .replace("{{TITLE}}", esc(d.homeTitle))
    .replace("{{DESC}}", esc(d.homeDesc))
    .replace("{{HEAD}}", headTags(lang, ""))
    .replace("{{LANG_LINKS}}", langLinks(lang, ""))
    .replace(">Hide spoilers<", ">" + esc(T[lang].shield) + "<");
  write(`${lang}/index.html`, html);
}

// ---------- root: send visitors to their language ----------
write("index.html", `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Grand Line Archive</title>
<meta name="description" content="${esc(D.en.homeDesc)}">
${LANGS.map(l => `<link rel="alternate" hreflang="${HREFLANG[l]}" href="${SITE}/${l}/">`).join("\n")}
<link rel="alternate" hreflang="x-default" href="${SITE}/en/">
<script>
{let l="";try{l=localStorage.getItem("gla-lang")||""}catch(e){}
if(!/^(en|ms|id)$/.test(l)){const n=(navigator.language||"en").toLowerCase();l=n.startsWith("ms")?"ms":(n.startsWith("id")||n.startsWith("in"))?"id":"en"}
location.replace("/"+l+"/")}
</script>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0d4a75;color:#fff;font:18px system-ui,sans-serif}a{color:#ffc933;margin:0 12px;font-weight:800}</style>
</head>
<body><p>Grand Line Archive: <a href="/en/">English</a><a href="/ms/">Bahasa Melayu</a><a href="/id/">Bahasa Indonesia</a></p></body>
</html>
`);

// ---------- assets, sitemap, robots, 404 ----------
fs.mkdirSync(path.join(OUT, "assets"), { recursive: true });
fs.copyFileSync(path.join(__dirname, "src/data.js"), path.join(OUT, "assets/data.js"));
fs.copyFileSync(path.join(__dirname, "src/app.js"), path.join(OUT, "assets/app.js"));
fs.copyFileSync(path.join(__dirname, "src/quiz.js"), path.join(OUT, "assets/quiz.js"));
fs.copyFileSync(path.join(__dirname, "src/daily.js"), path.join(OUT, "assets/daily.js"));
fs.copyFileSync(path.join(__dirname, "src/crew.js"), path.join(OUT, "assets/crew.js"));
fs.copyFileSync(path.join(__dirname, "src/clash-core.js"), path.join(OUT, "assets/clash-core.js"));
fs.copyFileSync(path.join(__dirname, "src/clash.js"), path.join(OUT, "assets/clash.js"));

const today = new Date();
const lastmod = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.flatMap(rest => LANGS.map(lang => `<url><loc>${SITE}/${lang}/${rest}</loc><lastmod>${lastmod}</lastmod>${LANGS.map(l => `<xhtml:link rel="alternate" hreflang="${HREFLANG[l]}" href="${SITE}/${l}/${rest}"/>`).join("")}<xhtml:link rel="alternate" hreflang="x-default" href="${SITE}/en/${rest}"/></url>`)).join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
write("404.html", `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Lost at sea | Grand Line Archive</title><style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0d4a75;color:#fff;font:18px system-ui,sans-serif;text-align:center}a{color:#ffc933;font-weight:800}</style></head><body><div><h1>404: lost on the Grand Line</h1><p><a href="/">Back to the archive</a></p></div></body></html>`);

const count = urls.length * LANGS.length + 1;
console.log(`Built ${count} pages into dist/ for ${SITE}`);
