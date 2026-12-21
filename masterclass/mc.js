/* =====================================================================
   Eva Vogel · Holiday Masterclass · gemeinsame Konfiguration + Helfer
   ---------------------------------------------------------------------
   NUR HIER Termine, Links und Frist ändern. Alle Seiten (Anmeldung,
   Bestätigung, Kalender, Raum) lesen diese Datei.
   Nach einer Terminänderung zusätzlich die .ics-Dateien neu erzeugen:
     python3 ../../tools/make_ics.py
   Zeiten immer in UTC (Berlin im Dezember = UTC+1).
   ===================================================================== */
window.MC = {
  title: "The Audition Nerves Masterclass",
  subtitle: "Free holiday masterclass with Eva Vogel",

  /* 8 Termine (Jan 05.12., Mi 23.12. dazu am 21.12.). chat:true = Eva sitzt im Chat (So 19, Mo 17 + 20, Di 17 Berlin; Stand 21.12.).
     Bei chat:false sagt keine Seite und keine Mail „Eva ist im Chat“.
     day = Gruppe für die Terminwahl, time = Berliner Uhrzeit für die Anzeige. */
  sessions: {
    // So 20.12. 19:00 Berlin = 13:00 New York = 10:00 Los Angeles
    sun:   { id: "sun",   label: "Sunday, December 20",  start: "2026-12-20T18:00:00Z", minutes: 50,
             day: "Sunday, December 20",  time: "7 pm",  chat: true,  room: "https://evavogel-masterclass.webinargeek.com/holiday-masterclass-with-eva-vogel/join/pccwdzmo" },
    // Mo 21.12. 12:00 / 17:00 / 20:00 Berlin
    mon12: { id: "mon12", label: "Monday, December 21",  start: "2026-12-21T11:00:00Z", minutes: 40,
             day: "Monday, December 21",  time: "12 pm", chat: false, room: "https://evavogel-masterclass.webinargeek.com/holiday-masterclass-with-eva-vogel-1/join/nb1xplwv" },
    mon17: { id: "mon17", label: "Monday, December 21",  start: "2026-12-21T16:00:00Z", minutes: 40,
             day: "Monday, December 21",  time: "5 pm",  chat: true,  room: "https://evavogel-masterclass.webinargeek.com/holiday-masterclass-with-eva-vogel-1/join/nb1xplwv" },
    mon:   { id: "mon",   label: "Monday, December 21",  start: "2026-12-21T19:00:00Z", minutes: 50,
             day: "Monday, December 21",  time: "8 pm",  chat: true,  room: "https://evavogel-masterclass.webinargeek.com/holiday-masterclass-with-eva-vogel/join/pccwdzmo" },
    // Di 22.12. 12:00 / 17:00 / 20:00 Berlin
    tue12: { id: "tue12", label: "Tuesday, December 22", start: "2026-12-22T11:00:00Z", minutes: 40,
             day: "Tuesday, December 22", time: "12 pm", chat: false, room: "https://evavogel-masterclass.webinargeek.com/holiday-masterclass-with-eva-vogel-1/join/nb1xplwv" },
    tue17: { id: "tue17", label: "Tuesday, December 22", start: "2026-12-22T16:00:00Z", minutes: 40,
             day: "Tuesday, December 22", time: "5 pm",  chat: true,  room: "https://evavogel-masterclass.webinargeek.com/holiday-masterclass-with-eva-vogel-1/join/nb1xplwv" },
    tue20: { id: "tue20", label: "Tuesday, December 22", start: "2026-12-22T19:00:00Z", minutes: 40,
             day: "Tuesday, December 22", time: "8 pm",  chat: false, room: "https://evavogel-masterclass.webinargeek.com/holiday-masterclass-with-eva-vogel-1/join/nb1xplwv" },
    // Mi 23.12. 17:00 Berlin, letzter Tag vom Angebot (Jan 21.12.), Raum A mit Fragerunde.
    // chat:false, bis Eva 17:00 bestätigt hat; dann auf true stellen (sonst sitzt Jan als Team im Chat).
    wed:   { id: "wed",   label: "Wednesday, December 23", start: "2026-12-23T16:00:00Z", minutes: 50,
             day: "Wednesday, December 23", time: "5 pm", chat: false, room: "https://evavogel-masterclass.webinargeek.com/holiday-masterclass-with-eva-vogel/join/pccwdzmo" }
  },
  // room: Raum-Link je Termin (WebinarGeek oder YouTube-Premiere), leer = gemeinsamer Link `room` unten

  /* Plattform-Wechsel mit 1 Link (Check 10.12.): `room` gilt für alle Termine ohne eigenen Raum-Link.
     WebinarGeek mit einem Zuschauer-Link für alle Termine = nur hier eintragen. */
  room:        "",
  /* NOTFALL-SCHALTER (Generalprobe 17.12. üben): Läuft der Raum nicht, hier einen funktionierenden
     Link eintragen (z. B. nicht gelistetes YouTube-Video der Aufzeichnung) und pushen. Dann zeigen
     Raum-Button UND Replay-Button aller Termine auf diesen Link, mit ehrlichem Hinweis. Sonst leer lassen. */
  fallbackUrl: "",

  offerFromMin: 30,                       // ab dieser Minute zeigt die Raum-Seite den Angebots-Button auch während des Termins
  roomOpensMin: 15,                       // so viele Minuten vor Start erscheint der Raum-Button
  replayUrl:   "https://evavogel-masterclass.webinargeek.com/holiday-masterclass-with-eva-vogel-2/join/irbclp7y",                        // Replay (gleicher Raum oder eigener Link), leer = ausgeblendet

  /* Freiwilliges WhatsApp-Feld im Formular (Entscheidung B4, Check 10.12.): aus, solange die
     Flodesk-Felder MC_PHONE_FIELD/MC_PHONE_CONSENT_FIELD fehlen (sonst verwirft der Worker die Nummer,
     obwohl die Person zugestimmt hat) und Eva niemandem per WhatsApp schreibt. true = Feld zeigen. */
  whatsapp:    true,   // 15.12.: an (Jan, Eva einverstanden), Flodesk-Felder mcphone + mcconsent, Worker bae1161a
  offerUrl:    "https://reset.evavogel.com/masterclass/offer/",   // neue VOYA-Seite mit Weihnachtspreis
  deadline:    "2026-12-23T22:59:00Z",    // Mi 23.12. 23:59 Berlin: danach Replay + Angebot weg

  // Formular -> Cloudflare-Worker -> Flodesk. Leer = Demo-Modus (nichts wird gesendet).
  workerUrl:   "https://eva-reset-optin.smblmedia.workers.dev",
  siteUrl:     "https://reset.evavogel.com/masterclass/"
};

(function () {
  "use strict";
  var MC = window.MC;

  /* Test-Uhr für die Generalprobe: ?testnow=2026-12-20T18:05:00Z zeigt die Seite
     so, als wäre es diese Uhrzeit (nur für diesen Aufruf, ändert nichts live). */
  /* Schutz (Check 10.12.): Auf der echten Domain darf die Test-Uhr nur VOR der echten Frist und nur
     in die Zukunft springen. Sonst könnte jemand nach dem 23.12. mit ?testnow=… den Weihnachtspreis
     wieder sichtbar machen oder sich für vergangene Termine anmelden. Lokal (file://, localhost) frei. */
  var tn = new URLSearchParams(location.search).get("testnow");
  var isLocal = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  var tnOk = tn && !isNaN(Date.parse(tn)) &&
    (isLocal || (Date.now() < Date.parse(MC.deadline) && Date.parse(tn) > Date.now()));
  if (tnOk) {
    var off = Date.parse(tn) - Date.now(), realNow = Date.now;
    Date.now = function () { return realNow() + off; };
  }
  MC.isLocal = isLocal;

  /* Raum- und Replay-Link je Termin, mit Notfall-Schalter */
  MC.roomOf = function (s) { return MC.fallbackUrl || (s && s.room) || MC.room || ""; };
  MC.replayLink = function () { return MC.fallbackUrl || MC.replayUrl || ""; };

  MC.$ = function (id) { return document.getElementById(id); };
  MC.param = function (k) { return new URLSearchParams(location.search).get(k); };
  /* „7 pm Berlin time“ aus time ableiten (Seiten nutzen s.berlin) */
  Object.keys(MC.sessions).forEach(function (k) {
    var s = MC.sessions[k]; if (!s.berlin) s.berlin = s.time + " Berlin time";
  });
  MC.session = function (id) { return MC.sessions[id] || null; };
  /* alle Termine nach Startzeit sortiert */
  MC.order = Object.keys(MC.sessions).sort(function (a, b) {
    return Date.parse(MC.sessions[a].start) - Date.parse(MC.sessions[b].start);
  });
  /* Angebots-Link mit Termin-Kennung, damit Stripe/Analytics Verkäufe je Termin zeigt */
  MC.offerLink = function (id) {
    if (!MC.offerUrl) return "";
    return MC.offerUrl + (MC.offerUrl.indexOf("?") > -1 ? "&" : "?") +
      "utm_source=masterclass&utm_medium=room&utm_content=" + encodeURIComponent(id || "replay");
  };
  MC.startOf = function (s) { return new Date(s.start); };
  MC.endOf = function (s) { return new Date(new Date(s.start).getTime() + s.minutes * 60000); };

  /* Ortszeit des Besuchers, z. B. „1:00 PM in New York“ */
  MC.cityName = function () {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      var city = tz.split("/").pop().replace(/_/g, " ");
      return city || "your time zone";
    } catch (e) { return "your time zone"; }
  };
  MC.localTime = function (s) {
    var d = MC.startOf(s);
    try {
      return d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    } catch (e) { return d.toTimeString().slice(0, 5); }
  };
  MC.localDay = function (s) {
    var d = MC.startOf(s);
    try {
      return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" });
    } catch (e) { return s.label; }
  };
  /* Satz für die Seite: „That's Sunday, December 20 at 1:00 PM in New York.“ */
  MC.localLine = function (s) {
    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) {}
    if (tz === "Europe/Berlin") return "";
    return "That's " + MC.localDay(s) + " at " + MC.localTime(s) + " in " + MC.cityName() + ".";
  };

  /* Countdown in ein Element schreiben (Tage, Std, Min, Sek). onDone wird einmal aufgerufen. */
  MC.countdown = function (el, target, onDone) {
    var done = false, gen = el._cdGen = (el._cdGen || 0) + 1;   // neuer Countdown stoppt den alten
    function pad(n) { return (n < 10 ? "0" : "") + n; }
    function tick() {
      if (el._cdGen !== gen) return;
      var ms = new Date(target).getTime() - Date.now();
      if (ms <= 0) {
        if (!done) { done = true; if (onDone) onDone(); }
        return;
      }
      var s = Math.floor(ms / 1000),
          d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600),
          m = Math.floor(s % 3600 / 60), sec = s % 60;
      el.innerHTML =
        '<span><b>' + d + '</b><i>' + (d === 1 ? "day" : "days") + '</i></span>' +
        '<span><b>' + pad(h) + '</b><i>hrs</i></span>' +
        '<span><b>' + pad(m) + '</b><i>min</i></span>' +
        '<span><b>' + pad(sec) + '</b><i>sec</i></span>';
      setTimeout(tick, 1000 - (Date.now() % 1000));
    }
    tick();
  };

  /* Kalender-Links. Apple + Outlook (Desktop) bekommen eine echte .ics-Datei,
     weil iPhone-Safari Blob-/Data-Links in Mail-Apps oft nicht öffnet. */
  function utcStamp(d) { return d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, ""); }
  MC.calendar = function (s) {
    var start = MC.startOf(s), end = MC.endOf(s),
        room = MC.siteUrl + "live/?s=" + s.id,
        title = MC.title + " (free, with Eva Vogel)",
        details = "Free holiday masterclass with Eva Vogel (recorded, about 35 minutes). " +
          (s.chat ? "Eva is in the chat during this session to answer your questions."
                  : "Questions? Just reply to Eva's email, she reads every one herself.") +
          "\n\nJoin here: " + room;
    return {
      google: "https://calendar.google.com/calendar/render?action=TEMPLATE" +
        "&text=" + encodeURIComponent(title) +
        "&dates=" + utcStamp(start) + "/" + utcStamp(end) +
        "&details=" + encodeURIComponent(details) +
        "&location=" + encodeURIComponent(room),
      outlookWeb: "https://outlook.live.com/calendar/0/action/compose?rru=addevent" +
        "&subject=" + encodeURIComponent(title) +
        "&startdt=" + encodeURIComponent(start.toISOString()) +
        "&enddt=" + encodeURIComponent(end.toISOString()) +
        "&body=" + encodeURIComponent(details) +
        "&location=" + encodeURIComponent(room),
      ics: MC.siteUrl + "cal/" + s.id + ".ics",
      room: room
    };
  };

  /* Kalender-Buttons in einen Container rendern (relativer .ics-Pfad für lokale Vorschau) */
  MC.renderCalendar = function (el, s, icsBase) {
    var c = MC.calendar(s), ics = (icsBase || "../cal/") + s.id + ".ics";
    el.innerHTML =
      '<a class="calbtn" href="' + c.google + '" target="_blank" rel="noopener">Google Calendar</a>' +
      '<a class="calbtn" href="' + ics + '">Apple / iPhone</a>' +
      '<a class="calbtn" href="' + ics + '">Outlook</a>' +
      '<a class="calbtn ghost" href="' + c.outlookWeb + '" target="_blank" rel="noopener">Outlook.com</a>';
  };

  MC.year = function () {
    var y = document.getElementById("yr");
    if (y) y.textContent = new Date().getFullYear();
  };
})();
