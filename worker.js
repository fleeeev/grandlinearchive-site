// Grand Line Archive server: serves the static site from dist/ and the Bounty Clash ranking API.
// Rankings live in one SQLite-backed Durable Object (no setup needed, Cloudflare creates it on deploy).
import { DurableObject } from "cloudflare:workers";
import GLA from "./src/data.js";
import CORE from "./src/clash-core.js";

const C = CORE(GLA);
const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
const BAD = /(babi|bodoh|sial|puki|pukimak|lancau|bangsat|anjing|kontol|memek|fuck|shit|bitch|nigg|cunt)/i;

export class Board extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec(`CREATE TABLE IF NOT EXISTS entries(day INTEGER, dev TEXT, nick TEXT, picks TEXT, cap TEXT, score INTEGER, ip TEXT, at INTEGER, PRIMARY KEY(day,dev));
CREATE INDEX IF NOT EXISTS by_day ON entries(day, score DESC, at ASC);`);
  }
  submit(b, ip) {
    const day = C.dayOf(Date.now());
    if (b.day !== day) return { error: "day" };
    if (typeof b.dev !== "string" || !/^[a-z0-9]{16,40}$/.test(b.dev)) return { error: "dev" };
    const nick = String(b.nick || "").replace(/\s+/g, " ").trim();
    if (!/^[\p{L}\p{N} _.-]{3,16}$/u.test(nick) || BAD.test(nick.replace(/[\s_.-]/g, ""))) return { error: "nick" };
    const s = C.score(day, b.picks, b.cap);
    if (!s) return { error: "crew" };
    if (this.sql.exec("SELECT 1 FROM entries WHERE day=? AND dev=?", day, b.dev).toArray().length) return { error: "played" };
    const perIp = this.sql.exec("SELECT COUNT(*) AS n FROM entries WHERE day=? AND ip=?", day, ip).one().n;
    if (perIp >= 5) return { error: "limit" };
    // a nickname belongs to the first device that used it
    const owner = this.sql.exec("SELECT dev FROM entries WHERE nick=? COLLATE NOCASE LIMIT 1", nick).toArray()[0];
    if (owner && owner.dev !== b.dev) return { error: "taken" };
    this.sql.exec("INSERT INTO entries VALUES (?,?,?,?,?,?,?,?)", day, b.dev, nick, b.picks.join(","), b.cap, s.total, ip, Date.now());
    return { ok: true, score: s.total };
  }
  board(dev) {
    const day = C.dayOf(Date.now()), wk = C.weekOf(day);
    const d0 = wk * 7 - 2, d1 = d0 + 6;
    const daily = this.sql.exec("SELECT nick, score, dev FROM entries WHERE day=? ORDER BY score DESC, at ASC LIMIT 20", day).toArray();
    const weekly = this.sql.exec("SELECT MAX(nick) AS nick, SUM(score) AS score, COUNT(*) AS days, dev FROM entries WHERE day BETWEEN ? AND ? GROUP BY dev ORDER BY score DESC, MIN(at) ASC LIMIT 20", d0, d1).toArray();
    const players = this.sql.exec("SELECT COUNT(*) AS n FROM entries WHERE day=?", day).one().n;
    let me = null;
    if (dev) {
      const mine = this.sql.exec("SELECT score, at FROM entries WHERE day=? AND dev=?", day, dev).toArray()[0];
      if (mine) me = { score: mine.score, rank: 1 + this.sql.exec("SELECT COUNT(*) AS n FROM entries WHERE day=? AND (score>? OR (score=? AND at<?))", day, mine.score, mine.score, mine.at).one().n };
      const w = this.sql.exec("SELECT SUM(score) AS s FROM entries WHERE day BETWEEN ? AND ? AND dev=?", d0, d1, dev).one().s;
      if (w) me = Object.assign(me || {}, { week: w });
    }
    const strip = r => r.map(x => ({ nick: x.nick, score: x.score, days: x.days, me: !!dev && x.dev === dev }));
    return { day, players, daily: strip(daily), weekly: strip(weekly), me };
  }
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname.startsWith("/api/clash/")) {
      const stub = env.BOARD.get(env.BOARD.idFromName("main"));
      if (url.pathname === "/api/clash/board" && req.method === "GET")
        return json(await stub.board(url.searchParams.get("dev") || ""));
      if (url.pathname === "/api/clash/submit" && req.method === "POST") {
        let b; try { b = await req.json(); } catch (e) { return json({ error: "body" }, 400); }
        // keep only a daily hash of the IP (to limit entries per network), never the IP itself
        const raw = (req.headers.get("cf-connecting-ip") || "local") + ":" + C.dayOf(Date.now());
        const ip = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(raw)))].slice(0, 8).map(x => x.toString(16).padStart(2, "0")).join("");
        const r = await stub.submit(b, ip);
        return json(r, r.error ? 400 : 200);
      }
      return json({ error: "not found" }, 404);
    }
    return env.ASSETS.fetch(req);
  }
};
