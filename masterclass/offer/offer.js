/* =====================================================================
   Eva Vogel · Holiday Masterclass · Angebotsseite VOYA (/masterclass/offer/)
   ---------------------------------------------------------------------
   NUR HIER Stripe-Links, Preise und Schalter dieser Seite ändern.
   Frist kommt aus ../mc.js (MC.deadline), Test-Uhr wie dort:
     ?testnow=2026-12-23T23:30:00Z  -> Seite so zeigen, als wäre es dann
   Nur lokal (file://, localhost): ?demolinks=1 setzt Fantasie-Stripe-Links,
   damit man die UTM-Weitergabe prüfen kann, ohne echte Links.
   ===================================================================== */
window.MC.offer = {
  /* Stripe-Bezahllinks (buy.stripe.com/...). Leer = Demo: Knopf zeigt „Link folgt“. */
  full:    "https://buy.stripe.com/cNibJ18V51X41JMfGb63K05",   // VOYA, eine Zahlung, Weihnachtspreis 297 € („Christmas Special“, von Eva 15.12. 13:39, live geprüft)
  plan:    "https://buy.stripe.com/8x2fZh6MXatA4VYeC763K06",   // VOYA, 3 Raten, 99 €/Monat als Abo „bis Sie kündigen“ (von Eva 15.12. 14:04, live geprüft) – Eva stoppt nach Rate 3 selbst
  vip:     "https://buy.stripe.com/7sY14nb3d0T0coq65B63K02",   // VOYA VIP, eine Zahlung (897 €, bestehender Link von evavogel.com/voya, geprüft 10.12.)
  vipPlan: "https://buy.stripe.com/bJe9AT0ozgRYfACgKf63K03",   // VOYA VIP, 3 Raten (3 × 329 €, bestehender Link von evavogel.com/voya, geprüft 10.12.)
  gift:    "",   // VOYA als Geschenk
  regularPage: "https://evavogel.com/voya",   // nach der Frist: Link zur regulären VOYA-Seite

  /* Preise wie im Skript (Kapitel 6). Ein Ort für alle Stellen der Seite. */
  prices: {
    regular:     "€397",     regularPlan: "€149",   // ...Plan = Betrag je Rate (3 Raten)
    holiday:     "€297",     holidayPlan: "€99",
    vip:         "€897",     vipPlan:     "€329",
    gift:        "€297"
  },
  /* false = offen, Seite markiert den Preis gelb mit [Eva bestätigt].
     Auf true setzen, sobald Eva den Preis bestätigt hat. */
  confirmed: { holiday: true, holidayPlan: true, vip: true, vipPlan: true, gift: true },   // 09.12.: Jan entscheidet (Eva kann widersprechen)

  vipSpots: "6",            // Skript: „I only take [6] VIP singers at a time“
  vipSpotsConfirmed: false, // true, sobald Eva die Zahl bestätigt (vorher gelb)
  vipSoldOut: false,        // true = VIP-Knöpfe weg, ehrlicher Hinweis „alle Plätze vergeben“

  /* Schnellkäufer-Bonus aus dem Skript (Option-Box K6, noch nicht entschieden):
     null = gelber Platzhalter · true = Bonus zeigen · false = ausblenden */
  bonusCall: false,   // 09.12.: Jan streicht den Januar-Call (FernUSG)

  /* Diese UTM-Werte bekommt der Stripe-Link nur, wenn die Seite ohne sie aufgerufen wurde
     (z. B. Mail ohne UTM). So bleiben Käufe über diese Seite in Stripe erkennbar. */
  utmDefaults: { utm_campaign: "holiday_2026" }
};

(function () {
  "use strict";
  var MC = window.MC, O = MC.offer, $ = MC.$;
  var UTM = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  var BUY = ["full", "plan", "vip", "vipPlan", "gift"];
  var q = new URLSearchParams(location.search);
  var deadline = Date.parse(MC.deadline);
  var isLocal = location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);

  if (isLocal && q.get("demolinks")) {
    BUY.forEach(function (k) { if (!O[k]) O[k] = "https://buy.stripe.com/test_" + k; });
  }

  function each(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function ended() { return Date.now() >= deadline; }

  /* UTM der eingehenden URL an den Ziel-Link hängen (wie showit_voya_tracking_v2.html),
     inkl. utm_content = Termin-ID bzw. „replay“ aus der Raum-Seite */
  function withUtm(base) {
    var u;
    try { u = new URL(base); } catch (e) { return base; }
    UTM.forEach(function (k) { var v = q.get(k); if (v) u.searchParams.set(k, v); });
    Object.keys(O.utmDefaults || {}).forEach(function (k) {
      if (!u.searchParams.get(k)) u.searchParams.set(k, O.utmDefaults[k]);
    });
    return u.toString();
  }

  /* Preise eintragen, offene gelb markieren */
  function isOk(k) { return !O.confirmed || O.confirmed[k] !== false; }
  function paintPrices() {
    each("[data-price]", function (el) {
      var k = el.getAttribute("data-price");
      if (O.prices[k]) el.textContent = O.prices[k];
      el.classList.toggle("ph", !isOk(k));
    });
    each("[data-confirm]", function (el) {
      el.hidden = el.getAttribute("data-confirm").split(" ").every(isOk);
    });
    each("[data-vipspots]", function (el) {
      el.textContent = O.vipSpots;
      el.classList.toggle("ph", !O.vipSpotsConfirmed);
    });
  }

  /* Kauf-Knöpfe: Link mit UTM setzen oder Demo-Hinweis „Link folgt“ */
  function wireBuy() {
    each("a[data-buy]", function (a) {
      var k = a.getAttribute("data-buy"), link = O[k];
      var badge = a.querySelector(".demo-badge");
      if (!badge) {
        badge = document.createElement("small");
        badge.className = "demo-badge"; badge.textContent = "Link folgt";
        (a.querySelector("span") || a).appendChild(badge);
      }
      if (link && !ended()) {          // Check 10.12.: nach der Frist keine Stripe-Links mehr im Seitenquelltext
        a.href = withUtm(link);
        a.classList.remove("is-demo"); a.removeAttribute("aria-disabled");
      } else {
        a.href = "#join";
        a.classList.add("is-demo"); a.setAttribute("aria-disabled", "true");
      }
    });
    var reg = $("regular");
    if (reg) reg.href = withUtm(O.regularPage);
  }

  /* Kaufklick: erst InitiateCheckout an Meta, dann nach 0,4 s zu Stripe (gleiches Fenster).
     Grund: im Instagram-App-Browser ist die Seite sonst weg, bevor das Event raus ist. */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-buy]");
    if (!a) return;
    var k = a.getAttribute("data-buy");
    if (!O[k]) { e.preventDefault(); demoToast(k); return; }
    if (ended()) { e.preventDefault(); render(); window.scrollTo(0, 0); return; }
    var ziel = withUtm(O[k]);
    if (!window.fbq) { a.href = ziel; return; }
    var data = { content_name: "voya_holiday_" + k, content_category: "holiday_masterclass" };
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) {   // neuer Tab: Seite bleibt, kein Warten nötig
      fbq("track", "InitiateCheckout", data); a.href = ziel; return;
    }
    e.preventDefault();
    e.stopImmediatePropagation();
    fbq("track", "InitiateCheckout", data);
    setTimeout(function () { window.location.href = ziel; }, 400);
  }, true);

  var toastT;
  function demoToast(k) {
    console.log("[DEMO] Stripe-Link fehlt in offer.js:", k);
    var t = $("toast");
    if (!t) return;
    t.textContent = "Demo: Stripe-Link „" + k + "“ fehlt noch (offer.js).";
    t.hidden = false;
    clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 2600);
  }

  /* Auswahl eine Zahlung / drei Zahlungen in der Preis-Karte */
  function wireChoice() {
    var box = $("opts"), btn = $("joinBtn");
    if (!box || !btn) return;
    function upd() {
      var sel = box.querySelector("input:checked"), k = sel ? sel.value : "full";
      btn.setAttribute("data-buy", k);
      $("joinX").hidden = k !== "plan";
      $("joinPrice").setAttribute("data-price", k === "plan" ? "holidayPlan" : "holiday");
      paintPrices(); wireBuy();
    }
    box.addEventListener("change", upd);
    upd();
  }

  /* „Who is VOYA for?“ zum Abhaken: ab 3 von 4 passt es (Skript K6) */
  function wireFit() {
    var list = $("fit"), out = $("fitOut");
    if (!list || !out) return;
    var base = out.textContent;
    list.addEventListener("change", function () {
      var n = list.querySelectorAll("input:checked").length;
      if (!n) { out.textContent = base; out.className = "fit-out"; return; }
      out.className = "fit-out " + (n >= 3 ? "yes" : "maybe");
      out.textContent = n >= 3
        ? n + " of 4. VOYA was made for you."
        : n + " of 4. Not sure yet? Reply to any of my emails and tell me where you are. I'll answer you personally.";
    });
  }

  /* Optionen aus der Konfiguration */
  function applySwitches() {
    var b = $("bonus");
    if (b) {
      if (O.bonusCall === false) b.remove();
      else if (O.bonusCall === true) { var t = $("bonusTag"); if (t) t.remove(); b.classList.remove("is-option"); }
    }
    each(".vip-open", function (el) { el.hidden = !!O.vipSoldOut; });
    each(".vip-full", function (el) { el.hidden = !O.vipSoldOut; });
  }

  /* Frist in Ortszeit des Besuchers, z. B. „That's Wednesday, December 23 at 5:59 PM in New York.“ */
  function tz() { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return ""; } }
  function localDeadline() {
    var d = new Date(deadline);
    try {
      return d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) + " at " +
             d.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
    } catch (e) { return ""; }
  }
  function paintLocal() {
    var z = tz(), when = localDeadline();
    var line = (z && z !== "Europe/Berlin" && when) ? "That's " + when + " in " + MC.cityName() + "." : "";
    each("[data-local]", function (el) {
      var skipNY = el.getAttribute("data-local") === "notny" && z === "America/New_York";
      el.textContent = skipNY ? "" : line;
      el.hidden = !el.textContent;
    });
  }

  /* Zustand nach Uhrzeit: bis zur Frist Angebot, danach ehrlich beendet */
  var timer = null;
  function render() {
    clearTimeout(timer);
    var done = ended();
    document.documentElement.classList.toggle("is-ended", done);
    $("offerMain").hidden = done;
    $("endedMain").hidden = !done;
    $("chip").textContent = done ? "Holiday offer · ended" : "Holiday price · until Dec 23";
    each(".cd", function (el) { el._cdGen = (el._cdGen || 0) + 1; el.innerHTML = ""; });
    if (done) { wireBuy(); document.title = "The holiday offer has ended · VOYA · Eva Vogel"; return; }
    MC.countdown($("cd1"), MC.deadline, render);
    MC.countdown($("cd2"), MC.deadline);
    // falls der Tab im Hintergrund schläft: zur Frist sicher umschalten
    timer = setTimeout(render, Math.min(Math.max(1000, deadline - Date.now() + 500), 2147483000));
  }

  /* Abschnitte sanft einblenden (wie Anmeldeseite) */
  function reveal() {
    var rev = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) { each(".reveal", function (el) { el.classList.add("in"); }); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    Array.prototype.forEach.call(rev, function (el) { io.observe(el); });
  }

  MC.year();
  applySwitches();
  paintPrices();
  wireBuy();
  wireChoice();
  wireFit();
  paintLocal();
  render();
  reveal();
})();
