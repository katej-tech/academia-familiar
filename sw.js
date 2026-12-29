/* Service worker: la app funciona sin internet y se actualiza sola al abrir con conexión. */
const VERSION = "af-v13.19.0";
const CORE = [
  ".",
  "index.html",
  "css/styles.css",
  "icons/icon.svg",
  "js/core.js",
  "js/polish3d.js",
  "js/content.js",
  "js/content-extra.js",
  "js/content-exam.js",
  "js/kid.js",
  "js/teen.js",
  "js/stage.js",
  "js/agents.js",
  "js/agent-talk.js",
  "js/agent-story.js",
  "js/agent-math.js",
  "js/agent-math2.js",
  "js/agent-de.js",
  "js/agent-de2.js","js/agent-rom.js","js/agent-pt.js","js/agent-it.js",
  "js/estudio.js",
  "js/lectura.js",
  "js/saber.js","js/shorts.js","js/plan10.js","js/plan23.js","js/plan2b.js","js/bases.js","js/plan.js","js/ruta.js","js/clases.js","js/clases2.js","js/clases3.js","js/clases4.js","js/clases5.js","js/clases6.js","js/clases7.js","js/clases8.js","js/clases9.js","js/presencia.js","js/nose.js","js/sonido.js","js/suf-en.js","js/suf-idi.js","js/suficiencia.js","js/kaizen.js","js/frases.js","js/expedicion.js","js/plania.js","js/recordar.js","js/panel.js",
  "js/home2.js",
  "js/avatar-shop.js",
  "js/games2.js",
  "js/games3.js",
  "js/pet.js",
  "js/clock-lab.js",
  "js/missions.js",
  "js/space.js",
  "js/tutor.js",
  "js/board.js", "js/tablas.js", "js/isla3d.js",
  "js/game-money.js",
  "js/game-origami.js",
  "js/parts3d.js",
  "js/creature3d.js",
  "js/color3d.js",
  "js/pet3d.js",
  "js/body3d.js",
  "js/guide3d.js",
  "js/flag3d.js",
  "js/planet3d.js",
  "js/bricks3d.js",
  "js/planetchar3d.js",
  "js/planetlab.js",
  "js/bricks.js",
  "js/ecoplanet3d.js",
  "js/ecoplanet.js",
  "js/brain.js",
  "js/chess3d.js",
  "js/chess.js",
  "js/brain3d.js",
  "js/logic3d.js",
  "js/logic.js",
  "js/reading.js",
  "js/syllables3d.js",
  "js/literacy.js",
  "js/grammar3d.js",
  "js/grammar.js",
  "js/gender.js",
  "js/words2.js",
  "js/accent.js",
  "js/nouns.js",
  "js/punct.js",
  "js/calm.js",
  "js/emotions.js",
  "js/routine.js",
  "js/world3d.js",
  "js/worldgame.js",
  "js/ludo.js",
  "js/factor.js",
  "js/mathteen.js",
  "js/teen10.js",
  "js/english-hub.js",
  "js/rooms.js",
  "js/conquista.js",
  "js/book3d.js",
  "js/audiobooks.js",
  "js/audiobooks-more.js",
  "js/mathtricks.js",
  "js/drawmethod.js",
  "js/english-academy.js",
  "js/english-stories.js",
  "js/english-levels.js",
  "js/scene3d.js",
  "js/english-scenes.js",
  "js/flaps3d.js",
  "js/english-play.js",
  "js/capsules.js",
  "js/videos.js",
  "js/exam.js",
  "js/exam2.js",
  "js/grado2.js",
  "js/grado3.js",
  "js/galaxia.js",
  "js/memory-game.js",
  "js/languages-content.js",
  "js/languages.js",
  "js/lang-video.js",
  "js/lang-listening.js",
  "js/lang-reading.js",
  "js/lang-comics.js",
  "js/python-course.js",
  "js/adult.js",
  "js/parent.js",
  "js/invites.js",
  "js/fusion.js",
  "js/firebase-sync.js",
  "js/gate.js",
  "js/app.js",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-192.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png",
  "favicon.ico"
];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== "af-datos").map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Red primero para los archivos de la app (siempre la última versión si hay internet),
   caché como respaldo offline. Las fuentes y la API de Gemini van directo a la red. */
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (url.origin !== location.origin) return; // fuentes de Google y Gemini: red directa
  e.respondWith(
    fetch(e.request)
      .then(res => {
        const copy = res.clone();
        caches.open(VERSION).then(c => c.put(e.request, copy));
        return res;
      })
      .catch(() => caches.match(e.request, { ignoreSearch: true }))
  );
});

/* Recordatorio diario: en Android con la app instalada, el navegador despierta esto de vez en cuando
   (no hay hora garantizada). La lista {h, last, sent} la escribe js/recordar.js; no lleva nombres. */
async function recordar() {
  const c = await caches.open("af-datos"), r = await c.match("af-rem.json");
  if (!r) return;
  const L = await r.json(), d = new Date(), z = n => String(n).padStart(2, "0");
  const hoy = d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate()), hm = z(d.getHours()) + ":" + z(d.getMinutes());
  const due = L.filter(x => x.last !== hoy && x.sent !== hoy && hm >= x.h);
  if (!due.length) return;
  await self.registration.showNotification("🎓 Hora de tu reto", { body: "Tu quiz de hoy te espera: son 5 minutos.", icon: "icons/icon-192.png", badge: "icons/icon-192.png", tag: "af-rem" });
  due.forEach(x => { x.sent = hoy; });
  await c.put("af-rem.json", new Response(JSON.stringify(L)));
}
self.addEventListener("periodicsync", e => { if (e.tag === "af-recordar") e.waitUntil(recordar()); });
self.addEventListener("notificationclick", e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(L => L.length ? L[0].focus() : self.clients.openWindow(".")));
});
