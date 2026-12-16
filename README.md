# Grand Line Archive

Arkib peminat One Piece dalam tiga bahasa (EN / BM / ID): peta interaktif, papan bounty, pangkalan data watak dan Buah Iblis, dengan tapisan spoiler.

## Struktur projek

```
build.js        <- penjana site. Tukar SITE di baris atas bila dah ada domain sendiri
src/data.js     <- SEMUA data: teks 3 bahasa, pulau, watak, buah, bounty
src/app.js      <- logik page utama (peta, carian, bounty, suis spoiler)
src/daily.js    <- Teka Watak Harian (/ms/daily/), watak baru setiap tengah malam waktu Malaysia
src/clash-core.js <- Bounty Clash: stat kad (STATS), arena, twist dan kiraan markah. Dikongsi page dan server
src/clash.js    <- Bounty Clash (/ms/clash/): pilih 5 kad, kapten, lawan kru harian, ranking
worker.js       <- server Cloudflare: serve site + API ranking /api/clash/* (Durable Object SQLite, auto dibuat masa deploy)
src/quiz.js     <- Kuiz Buah Iblis (/en/quiz/, /ms/quiz/, /id/quiz/), soalan dijana dari FR
src/home.html   <- template page utama
dist/           <- hasil build (jangan edit, auto dijana)
```

## Build sendiri (pilihan)

Perlukan Node.js 18 ke atas.

```
npm run build
```

Hasilnya ada dalam `dist/`, iaitu 280 page: `/en/`, `/ms/`, `/id/`, page untuk setiap watak dan buah, `sitemap.xml` dan `robots.txt`.

## Setting Cloudflare (Workers, cara baru)

Fail `wrangler.jsonc` dah ada dalam repo ni.

| Setting | Nilai |
|---|---|
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` |
| Protect with Cloudflare Access | OFF |
| API token | biar Cloudflare buat sendiri |

## Setting Cloudflare Pages (cara lama, kalau guna Pages)

| Setting | Nilai |
|---|---|
| Framework preset | None |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | (kosongkan) |

Setiap kali kau push ke GitHub, Cloudflare akan build dan update site secara automatik.

## Cara update data

Semua data ada dalam `src/data.js`.

- **Bounty baru:** cari nama watak dalam `BT`, lepas tu tambah `[saga, jumlah]` di hujung `h`.
  Contoh: `[11, 4500*M]` bermaksud ฿4.5 bilion, didedahkan dalam Saga Akhir (11).
- **Watak baru:** tambah satu baris dalam `CH`. Medan yang diperlukan: `k` (slug URL), `n` (nama), `g` (kumpulan: `sh`/`pir`/`gov`/`oth`), `s` (saga pertama muncul), `f` (kunci buah, kalau ada), dan `d` (penerangan dalam `en`/`ms`/`id`).
- **Buah baru:** tambah satu baris dalam `FR`. Kalau nama atau pengguna buah tu berubah kemudian dalam cerita, guna `alt`.

Nombor saga: 1 East Blue · 2 Alabasta · 3 Pulau Langit · 4 Water 7 · 5 Thriller Bark · 6 Summit War · 7 Fish-Man Island · 8 Dressrosa · 9 Whole Cake Island · 10 Wano · 11 Akhir

## Bila dah ada domain sendiri

1. Tukar `SITE` dalam `build.js`, contohnya `https://grandlinearchive.com`.
2. Push ke GitHub.
3. Sambungkan domain dalam Cloudflare Pages (tab Custom domains).
4. Hantar semula `sitemap.xml` dalam Google Search Console.

Projek peminat tidak rasmi. One Piece © Eiichiro Oda / Shueisha / Toei Animation.
