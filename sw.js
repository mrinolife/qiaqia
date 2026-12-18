/* yaha sw — stale-while-revalidate: instant load from cache offline.
   Silently refetches in the background so the next open gets updates.
   No version bumps or reinstalls needed when files change on the server. */
const CACHE = "yaha-v29";
importScripts("mainland.js", "hsk20-exam.js");
/* Opportunistically-fetched media (1300+ audio clips, character art, show GIFs)
   lives in its OWN unversioned cache. It used to share the versioned shell
   cache, so every version bump deleted ~38MB the user had already downloaded
   and left them re-fetching it — offline and mid-trip, that meant silence. */
const MEDIA = "yaha-media";
const MEDIA_RE = /\.(mp3|gif|png|jpe?g|webp|woff2?)(\?|$)/i;
/* Media is served cache-first and never revalidated, so anything whose BYTES
   changed in a release must be evicted explicitly or users keep the old file
   forever. The cast clips were re-rendered in v14 (the pitch-shifted and
   voice-cloned takes were unintelligible), so drop them on activate. */
const MEDIA_STALE_RE = /\/audio\/cast\//i;
const ASSETS = ["./", "index.html", "style.css", "app.js", "engine.js", "path.js",
                "locale.js", "learning-sync.js", "hsk20-exam.js", "data.js", "hsk2.js", "hsk2x.js", "taiwan.js", "chats.js", "mainland.js",
                "trad.js", "strokes.js", "vendor-hanzi-writer.js", "manifest.webmanifest",
                "icon-180.png", "icon-512.png", "icon-512-maskable.png", "audio/index.json", "audio/cast/index.json",
                "chars/manifest.json", "chars/chiikawa.png", "chars/hachiware.png", "chars/usagi.png", "chars/momonga.png", "chars/rakko.png", "chars/kurimanju.png", "chars/shisa.png", "chars/yoroi.png", "chars/kani.png", "chars/chimera.png",
                "fonts/mplus-500.woff2", "fonts/mplus-700.woff2", "fonts/mplus-800.woff2", "fonts/mplus-900.woff2"];
self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const shell = await caches.open(CACHE);
    await shell.addAll(ASSETS);
    const index = await (await shell.match("audio/index.json")).json();
    const courseAudio = YAHA_MAINLAND_AUDIO.concat(YAHA_HSK20_VOCAB.map(word => word.audioText || word.hanzi));
    const clips = new Set(courseAudio.map(text => index[text]));
    if (clips.has(undefined)) throw new Error("Missing course audio in the index");
    await shell.addAll([...clips].map(file => "audio/" + file));
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const media = await caches.open(MEDIA);
    // evict media whose bytes changed this release
    for (const req of await media.keys()) {
      if (MEDIA_STALE_RE.test(req.url)) await media.delete(req);
    }
    const keys = await caches.keys();
    // Rescue already-downloaded media out of the old versioned caches before
    // dropping them, so an update never costs the user their offline audio.
    for (const k of keys) {
      if (k === CACHE || k === MEDIA) continue;
      const old = await caches.open(k);
      for (const req of await old.keys()) {
        if (!MEDIA_RE.test(req.url)) continue;
        if (MEDIA_STALE_RE.test(req.url)) continue;   // don't rescue the old cast takes
        if (await media.match(req)) continue;
        const res = await old.match(req);
        if (res) await media.put(req, res);
      }
      await caches.delete(k);
    }
    await self.clients.claim();
  })());
});
self.addEventListener("message", e => {
  if (!e.data || e.data.type !== "FORCE_REFRESH") return;
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    await Promise.all(ASSETS.map(async url => {
      try {
        const res = await fetch(url, { cache: "no-cache" });
        if (res && res.ok) await c.put(new Request(url, { cache: "no-cache" }), res);
      } catch (err) { /* offline: keep whatever's cached */ }
    }));
    const client = await self.clients.get(e.source.id);
    if (client) client.postMessage({ type: "REFRESH_DONE" });
  })());
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const isMedia = MEDIA_RE.test(e.request.url);
  const work = caches.open(isMedia ? MEDIA : CACHE).then(async c => {
    if (isMedia) {
      // Media is immutable and expensive: serve from cache forever, only fetch
      // (and store) on a miss. No background revalidation, no re-download.
      // Fall back to the shell cache too — fonts and character art are in
      // ASSETS, so install() precached them there, not here.
      let hit = await c.match(e.request);
      if (!hit) hit = await caches.open(CACHE).then(sc => sc.match(e.request));
      if (hit) return { hit, refetch: Promise.resolve(hit) };
      const refetch = fetch(e.request).then(async res => {
        if (res && res.ok) await c.put(e.request, res.clone());
        return res;
      });
      return { hit: null, refetch };
    }
    const hit = await c.match(e.request);
    // no-cache: bypass the HTTP cache so a server-side update is actually seen
    const refetch = fetch(e.request, { cache: "no-cache" }).then(async res => {
      if (res && res.ok) await c.put(e.request, res.clone());
      return res;
    }).catch(() => hit);
    // keep the sw alive until the background refresh lands in the cache
    e.waitUntil(refetch.catch(() => {}));
    return { hit, refetch };
  });
  e.respondWith(work.then(({ hit, refetch }) => hit || refetch));
});
