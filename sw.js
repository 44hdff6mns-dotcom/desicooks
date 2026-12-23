// Automatisch erzeugt (vite.config.ts). Version 1a4fb4a03541
const CACHE = 'desicooks-1a4fb4a03541';
const FILES = ["./","./assets/nunito-latin-ext-wght-normal-CXYtwYOx.woff2","./assets/nunito-latin-wght-normal-BzFMHfZw.woff2","./assets/anim_desi_freut_sich_poster-B_FxESFT.webp","./assets/anim_desi_freut_sich_xmas_poster-Ks-dgV1N.webp","./assets/anim_desi_jubelt_lasagne_xmas_poster-B12X4K9S.webp","./assets/avatar-CMupW14Y.webp","./assets/anim_desi_jubelt_xmas_poster-Bw2F1ah3.webp","./assets/avatar_xmas-BKOPd5TW.webp","./assets/face_blinzeln-BynEDocN.webp","./assets/face_feuert_an-Bhc7_s0V.webp","./assets/face_freut_sich-BAt4qBFt.webp","./assets/face_neutral-D-GjoAFo.webp","./assets/face_spricht-DUfvHOZI.webp","./assets/face_staunt-BCUUmEOX.webp","./assets/anim_desi_jubelt_poster-BNgVBldU.webp","./assets/poster-Dx70Norc.webp","./assets/promo_chriscuckoo_badge-BFALV_ic.webp","./assets/poster_xmas-BY31nvJp.webp","./assets/special_dish_grillspiesse-CHBqjIO9.webp","./assets/special_dish_ossobuco-C_xpT1T6.webp","./assets/special_dish_rouladen-BzqhATtq.webp","./assets/special_dish_sonntagsbraten-j4OaGRRj.webp","./assets/special_dish_gans-BjzrOogV.webp","./assets/tile_apple-CEZqRO61.webp","./assets/tile_bacon-DDnFM748.webp","./assets/tile_blueberry-C7Yr4CZ3.webp","./assets/tile_carrot-BtsqwBWW.webp","./assets/tile_cheese-ByBNisl6.webp","./assets/tile_chestnut-DCpDQJRF.webp","./assets/tile_chili-H06xvWRU.webp","./assets/tile_broccoli-BMMbtyAE.webp","./assets/tile_cinnamon-C83WtpYu.webp","./assets/tile_corn-O6X4nXKo.webp","./assets/tile_dumpling-C2XnoCsM.webp","./assets/tile_eggplant-CfKbC0BB.webp","./assets/tile_garlic--T4uU5XE.webp","./assets/tile_goose-Denn7RDw.webp","./assets/tile_gherkin-CQUUueUV.webp","./assets/tile_egg-i3ZGw2GY.webp","./assets/tile_herbs-F1qKPtik.webp","./assets/tile_leek-CM_I1vw4.webp","./assets/tile_lemon-CsNShfPC.webp","./assets/tile_olive-BvuZVGHl.webp","./assets/tile_mushroom-DON6J6fS.webp","./assets/tile_orange-DZPfNCkr.webp","./assets/tile_onion-BntpRaSz.webp","./assets/tile_peas-CfjXJ9cw.webp","./assets/tile_plum-DNmMKo2-.webp","./assets/tile_potato-DVtompyM.webp","./assets/tile_potatosalad-DrHkg5Qw.webp","./assets/tile_pepper-NvS-jTIM.webp","./assets/tile_pumpkin-wvTwl6DC.webp","./assets/tile_redcabbage-BMF9vR1Y.webp","./assets/tile_rice-B8xuVfxD.webp","./assets/tile_salmon-BMns8xNn.webp","./assets/tile_sauerkraut-f6Gn_KjX.webp","./assets/tile_sausage-L6LxHpCa.webp","./assets/tile_shrimp-D6E-ZXy-.webp","./assets/tile_zucchini-D0tckNIm.webp","./assets/collect-BqW0rwly.mp3","./assets/combo-D-RPq0aJ.mp3","./assets/desi-Bb2A5yva.mp3","./assets/tile_tomato-B7_RFPD4.webp","./assets/dish-nBaFuEEO.mp3","./assets/finale-DLE8_nka.mp3","./assets/foil-B5uWB6Yf.mp3","./assets/invalid-s8i5Hx14.mp3","./assets/ice-C65OJ3of.mp3","./assets/jar-DJkKqfeV.mp3","./assets/gift-8krsgewt.mp3","./assets/match-DS-HFgdA.mp3","./assets/lose-XOhTfB8L.mp3","./assets/shuffle-BkejzbuB.mp3","./assets/special-BeB0WIvT.mp3","./assets/stain-BAgOiHvu.mp3","./assets/star-BGkuaJ0n.mp3","./assets/swap-COAw6UjF.mp3","./assets/tap-DlOu6O0J.mp3","./assets/win-B0oVQAkJ.mp3","./assets/desi_freut_sich-6KVeogd5.mp4","./assets/unlock-De1ywWwm.mp3","./assets/desi_freut_sich_xmas-B4sKeakJ.mp4","./assets/desi_jubelt-sQSrye-_.mp4","./assets/desi_jubelt_lasagne_xmas-oij3sVCB.mp4","./assets/desi_jubelt_xmas-DbDAgKQu.mp4","./assets/music_kitchen-BI7TbORj.mp3","./assets/music_xmas-B5AmH5TW.mp3","./assets/index-D5mcRf7r.css","./assets/index-B_TQjJig.js","./manifest.webmanifest","./favicon.png","./apple-touch-icon.png","./icon-192.png","./icon-512.png","./icon-maskable-512.png"];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('desicooks-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  // Startseite: erst Netz (für Updates), sonst aus dem Speicher.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Fehlerseiten des Servers nie als Startseite merken.
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put('./', copy));
            return response;
          }
          return caches.match('./', { ignoreSearch: true }).then((hit) => hit || response);
        })
        .catch(() => caches.match('./', { ignoreSearch: true })),
    );
    return;
  }
  // Musik: Safari fragt Teilstücke an (Range). Aus dem Speicher passend zuschneiden, sonst spielt nichts.
  const range = request.headers.get('range');
  if (range) {
    event.respondWith(caches.match(request.url, { ignoreSearch: true }).then(async (hit) => {
      if (!hit) return fetch(request);
      const body = await hit.arrayBuffer();
      const match = /bytes=(\d*)-(\d*)/.exec(range);
      const start = match && match[1] ? Number(match[1]) : 0;
      const end = match && match[2] ? Math.min(Number(match[2]), body.byteLength - 1) : body.byteLength - 1;
      return new Response(body.slice(start, end + 1), {
        status: 206,
        headers: {
          'Content-Type': hit.headers.get('Content-Type') || 'audio/mpeg',
          'Content-Range': 'bytes ' + start + '-' + end + '/' + body.byteLength,
          'Content-Length': String(end - start + 1),
          'Accept-Ranges': 'bytes',
        },
      });
    }));
    return;
  }
  // Alles andere trägt eine Prüfsumme im Namen: aus dem Speicher, sonst Netz.
  event.respondWith(caches.match(request, { ignoreSearch: true }).then((hit) => hit || fetch(request)));
});
