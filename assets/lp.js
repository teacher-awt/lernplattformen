/* Lernplattform-Engine – FB Wirtschaft/Digitale Medien, KGS Gronau
   Inhalte kommen aus window.LP (siehe inhalt.js der jeweiligen Plattform).
   Der Lernstand bleibt nur im Browser (localStorage); ein Fortsetzungscode
   überträgt ihn auf ein anderes Gerät. Es werden keine Daten an einen Server gesendet. */
(function () {
  "use strict";
  var LP = window.LP;
  var KEY = "lp-" + LP.id;
  var app = document.getElementById("app");

  /* ---------- Speicher ---------- */
  function leer() { return { v: 1, r: {}, n: {} }; }
  var stand = laden();
  function laden() {
    try {
      var s = JSON.parse(localStorage.getItem(KEY));
      if (s && s.v === 1) { s.r = s.r || {}; s.n = s.n || {}; return s; }
    } catch (e) {}
    return leer();
  }
  function speichern() { try { localStorage.setItem(KEY, JSON.stringify(stand)); } catch (e) {} }

  function codeErzeugen() {
    var json = JSON.stringify({ id: LP.id, r: stand.r, n: stand.n });
    return LP.kuerzel + "-" + btoa(unescape(encodeURIComponent(json)));
  }
  function codeEinlesen(code) {
    code = (code || "").trim();
    var i = code.indexOf("-");
    if (i < 0) throw new Error("Das ist kein gültiger Code.");
    var obj = JSON.parse(decodeURIComponent(escape(atob(code.slice(i + 1)))));
    if (obj.id !== LP.id) throw new Error("Dieser Code gehört zu einer anderen Lernplattform.");
    Object.keys(obj.r || {}).forEach(function (k) {
      var neu = obj.r[k], alt = stand.r[k];
      if (!alt || neu.s / neu.m > alt.s / alt.m) stand.r[k] = neu;
    });
    Object.keys(obj.n || {}).forEach(function (k) { if (!stand.n[k]) stand.n[k] = obj.n[k]; });
    speichern();
  }

  /* ---------- Hilfen ---------- */
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === "class") e.className = attrs[k]; else if (k.slice(0, 2) === "on") e.addEventListener(k.slice(2), attrs[k]); else e.setAttribute(k, attrs[k]);
    });
    if (html != null) e.innerHTML = html;
    return e;
  }
  function mischen(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function alleUebungen(b) { return b.uebungen || []; }
  function fortschritt(b) {
    var s = 0, m = 0;
    alleUebungen(b).forEach(function (u) {
      var r = stand.r[u.id]; m += 1; if (r) s += r.s / r.m;
    });
    return m ? Math.round(100 * s / m) : 0;
  }
  function gesamt() {
    var s = 0, n = 0;
    LP.bausteine.forEach(function (b) { if ((b.uebungen || []).length) { s += fortschritt(b); n++; } });
    return n ? Math.round(s / n) : 0;
  }

  /* ---------- Rahmen ---------- */
  function rahmen() {
    document.title = LP.titel + " – Lernplattform " + LP.fach;
    document.documentElement.style.setProperty("--fach", LP.farbe);
    document.documentElement.style.setProperty("--fach-hell", LP.farbeHell || "#eceef3");
    var nav = document.getElementById("nav");
    var links = [["#start", "Übersicht"]];
    LP.bausteine.forEach(function (b) { links.push(["#" + b.id, b.kurz || b.titel]); });
    links.push(["#glossar", "Glossar"], ["#sichern", "Lernstand sichern"]);
    nav.innerHTML = "";
    var inner = el("div", { class: "nav-in" });
    links.forEach(function (l) { inner.appendChild(el("a", { href: l[0], "data-r": l[0].slice(1) }, l[1])); });
    nav.appendChild(inner);
  }
  function navAktiv(r) {
    [].forEach.call(document.querySelectorAll(".nav a"), function (a) { a.classList.toggle("aktiv", a.getAttribute("data-r") === r); });
  }

  /* ---------- Seiten ---------- */
  function seiteStart() {
    var h = '<div class="karte"><h1>' + LP.titel + "</h1>" + LP.einleitung +
      '<p class="prozent" style="margin-top:12px">Dein Gesamtfortschritt: <strong id="ges"></strong></p><div class="balken"><span id="gesb"></span></div></div>';
    app.innerHTML = h;
    document.getElementById("ges").textContent = gesamt() + " %";
    setTimeout(function () { document.getElementById("gesb").style.width = gesamt() + "%"; }, 30);
    var k = el("div", { class: "kacheln" });
    LP.bausteine.forEach(function (b) {
      var p = fortschritt(b);
      k.appendChild(el("a", { class: "kachel", href: "#" + b.id },
        "<h3>" + b.titel + "</h3><p>" + (b.untertitel || "") + "</p>" +
        '<div class="balken"><span style="width:' + p + '%"></span></div><div class="prozent">' + p + " % geschafft</div>"));
    });
    app.appendChild(k);
  }

  function seiteBaustein(b) {
    app.innerHTML = "";
    var kopf = el("div", { class: "karte" }, "<h1>" + b.titel + "</h1>" + (b.untertitel ? '<p class="hinweis">' + b.untertitel + "</p>" : ""));
    app.appendChild(kopf);
    (b.lernen || []).forEach(function (l) {
      app.appendChild(el("section", { class: "karte" }, (l.titel ? "<h2>" + l.titel + "</h2>" : "") + l.html));
    });
    if ((b.uebungen || []).length) {
      app.appendChild(el("h2", { style: "margin:28px 0 12px" }, "Übungen"));
      b.uebungen.forEach(function (u) { app.appendChild(uebung(u)); });
    }
    (b.danach || []).forEach(function (l) {
      var s = el("section", { class: "karte" }, (l.titel ? "<h2>" + l.titel + "</h2>" : "") + l.html);
      if (l.notiz) notizfeld(s, l.notiz);
      app.appendChild(s);
    });
    var i = LP.bausteine.indexOf(b), weiter = LP.bausteine[i + 1];
    var leiste = el("div", { class: "leiste" });
    leiste.appendChild(el("a", { class: "btn zweit", href: "#start" }, "← Übersicht"));
    if (weiter) leiste.appendChild(el("a", { class: "btn", href: "#" + weiter.id }, "Weiter: " + (weiter.kurz || weiter.titel) + " →"));
    app.appendChild(leiste);
  }

  function notizfeld(s, id) {
    var t = el("textarea", { "aria-label": "Dein Text", placeholder: "Schreibe hier deinen Text …" });
    t.value = stand.n[id] || "";
    t.addEventListener("input", function () { stand.n[id] = t.value; speichern(); });
    s.appendChild(t);
    s.appendChild(el("p", { class: "hinweis", style: "margin-top:6px" }, "Dein Text wird nur auf diesem Gerät gespeichert."));
  }

  function seiteGlossar() {
    app.innerHTML = '<div class="karte"><h1>Glossar</h1><input type="search" id="gs" placeholder="Begriff suchen …" aria-label="Begriff suchen"><dl class="glossar" id="gl"></dl></div>';
    var dl = document.getElementById("gl");
    function zeig(q) {
      q = (q || "").toLowerCase(); dl.innerHTML = "";
      LP.glossar.slice().sort(function (a, b) { return a[0].localeCompare(b[0], "de"); }).forEach(function (g) {
        if (q && (g[0] + " " + g[1]).toLowerCase().indexOf(q) < 0) return;
        dl.appendChild(el("dt", null, g[0])); dl.appendChild(el("dd", null, g[1]));
      });
    }
    document.getElementById("gs").addEventListener("input", function (e) { zeig(e.target.value); });
    zeig("");
  }

  function seiteSichern() {
    app.innerHTML =
      '<div class="karte"><h1>Lernstand sichern</h1>' +
      "<p>Dein Lernstand wird <strong>nur auf diesem Gerät</strong> im Browser gespeichert. Es gibt kein Konto und es werden keine Daten an einen Server geschickt.</p>" +
      "<p>Willst du auf einem anderen Gerät weitermachen oder deinen Stand sichern? Kopiere deinen <strong>Fortsetzungscode</strong> und bewahre ihn auf, z. B. in deinen Notizen.</p>" +
      '<textarea class="code" id="code" readonly aria-label="Dein Fortsetzungscode"></textarea>' +
      '<div class="leiste"><button class="btn" id="kop">Code kopieren</button><span id="kopok" class="hinweis"></span></div></div>' +
      '<div class="karte"><h2>Code eingeben</h2><p>Füge hier einen Fortsetzungscode ein. Bereits erledigte Übungen bleiben erhalten, es zählt jeweils das bessere Ergebnis.</p>' +
      '<textarea class="code" id="ein" aria-label="Fortsetzungscode einfügen" placeholder="' + LP.kuerzel + '-…"></textarea>' +
      '<div class="leiste"><button class="btn" id="laden">Lernstand übernehmen</button><span id="ladok" class="hinweis"></span></div></div>' +
      '<div class="karte"><h2>Neu anfangen</h2><p>Löscht deinen Lernstand auf diesem Gerät.</p><div class="leiste"><button class="btn zweit" id="reset">Lernstand löschen</button></div></div>';
    var code = document.getElementById("code");
    code.value = codeErzeugen();
    document.getElementById("kop").onclick = function () {
      code.select();
      var ok = function () { document.getElementById("kopok").textContent = "Kopiert ✓"; };
      if (navigator.clipboard) navigator.clipboard.writeText(code.value).then(ok, function () { document.execCommand("copy"); ok(); });
      else { document.execCommand("copy"); ok(); }
    };
    document.getElementById("laden").onclick = function () {
      var m = document.getElementById("ladok");
      try { codeEinlesen(document.getElementById("ein").value); m.textContent = "Übernommen ✓"; code.value = codeErzeugen(); }
      catch (e) { m.textContent = e.message && e.message.indexOf("Plattform") > 0 ? e.message : "Der Code ist ungültig. Bitte vollständig kopieren."; }
    };
    document.getElementById("reset").onclick = function () {
      if (window.confirm("Wirklich den ganzen Lernstand auf diesem Gerät löschen?")) { stand = leer(); speichern(); code.value = codeErzeugen(); }
    };
  }

  /* ---------- Übungen ---------- */
  function uebung(u) {
    var box = el("section", { class: "karte", id: "u-" + u.id });
    function statusText() {
      var r = stand.r[u.id];
      return r ? '<span class="status fertig">Bestes Ergebnis: ' + r.s + "/" + r.m + "</span>" : '<span class="status">noch offen</span>';
    }
    box.appendChild(el("div", { class: "uebung-kopf" }, "<h3>" + u.titel + "</h3>" + statusText()));
    if (u.anleitung) box.appendChild(el("p", { class: "hinweis" }, u.anleitung));
    if (u.material) box.appendChild(el("div", { class: "material" }, u.material));
    var koerper = el("div");
    box.appendChild(koerper);
    var leiste = el("div", { class: "leiste" });
    var pruefen = el("button", { class: "btn" }, "Prüfen");
    var neu = el("button", { class: "btn zweit", style: "display:none" }, "Nochmal üben");
    leiste.appendChild(pruefen); leiste.appendChild(neu);
    box.appendChild(leiste);
    var erg = el("div");
    box.appendChild(erg);

    var engine;
    function aufbauen() {
      koerper.innerHTML = ""; erg.innerHTML = ""; erg.className = "";
      pruefen.style.display = ""; neu.style.display = "none";
      engine = ({ mc: mc, zuordnen: zuordnen, luecke: luecke })[u.typ](u, koerper);
    }
    pruefen.onclick = function () {
      var r = engine.pruefen();
      if (r.offen) { erg.className = "ergebnis mittel"; erg.textContent = "Bitte zuerst alles beantworten (" + r.offen + " offen)."; return; }
      var alt = stand.r[u.id];
      if (!alt || r.s / r.m >= alt.s / alt.m) { stand.r[u.id] = { s: r.s, m: r.m }; speichern(); }
      erg.className = "ergebnis " + (r.s / r.m >= 0.8 ? "gut" : "mittel");
      erg.textContent = r.s + " von " + r.m + " richtig. " + (r.s === r.m ? "Super, alles richtig!" : r.s / r.m >= 0.8 ? "Sehr gut!" : "Schau dir die Erklärungen an und versuch es nochmal.");
      box.querySelector(".uebung-kopf").lastChild.outerHTML = statusText();
      pruefen.style.display = "none"; neu.style.display = "";
    };
    neu.onclick = aufbauen;
    aufbauen();
    return box;
  }

  // Multiple Choice: u.fragen = [{f, a:[...], k:Index richtig, e:Erklärung}]
  function mc(u, ziel) {
    var wahl = [];
    var fragen = u.fragen.map(function (q, qi) {
      var d = el("div", { class: "frage" });
      d.appendChild(el("div", { class: "f" }, (qi + 1) + ". " + q.f));
      var o = el("div", { class: "optionen" });
      var btns = [];
      mischen(q.a.map(function (t, i) { return { t: t, i: i }; })).forEach(function (x) {
        var b = el("button", { class: "opt", type: "button" }, x.t);
        b._i = x.i;
        b.onclick = function () { if (d._fertig) return; wahl[qi] = x.i; btns.forEach(function (y) { y.classList.toggle("gewaehlt", y === b); }); };
        btns.push(b); o.appendChild(b);
      });
      d.appendChild(o); ziel.appendChild(d);
      return { d: d, btns: btns, q: q };
    });
    return {
      pruefen: function () {
        var offen = fragen.filter(function (x, i) { return wahl[i] == null; }).length;
        if (offen) return { offen: offen };
        var s = 0;
        fragen.forEach(function (x, i) {
          x.d._fertig = true;
          var ok = wahl[i] === x.q.k; if (ok) s++;
          x.btns.forEach(function (b) {
            b.classList.remove("gewaehlt");
            if (b._i === x.q.k) b.classList.add("richtig"); else if (b._i === wahl[i]) b.classList.add("falsch");
          });
          if (x.q.e) x.d.appendChild(el("div", { class: "erkl " + (ok ? "ok" : "nok") }, x.q.e));
        });
        return { s: s, m: fragen.length };
      }
    };
  }

  // Zuordnen: u.kategorien = [...], u.items = [[Text, Kategorie-Index], ...]
  function zuordnen(u, ziel) {
    var zeilen = mischen(u.items).map(function (it) {
      var z = el("div", { class: "zeile" });
      z.appendChild(el("div", { class: "txt" }, it[0]));
      var w = el("div", { class: "wahl" });
      var btns = u.kategorien.map(function (k, ki) {
        var b = el("button", { type: "button" }, k);
        b.onclick = function () { if (z._fertig) return; z._w = ki; btns.forEach(function (y) { y.classList.toggle("gewaehlt", y === b); }); };
        w.appendChild(b); return b;
      });
      z.appendChild(w); ziel.appendChild(z);
      return { z: z, k: it[1], e: it[2] };
    });
    return {
      pruefen: function () {
        var offen = zeilen.filter(function (x) { return x.z._w == null; }).length;
        if (offen) return { offen: offen };
        var s = 0;
        zeilen.forEach(function (x) {
          x.z._fertig = true;
          var ok = x.z._w === x.k; if (ok) s++;
          x.z.classList.add(ok ? "richtig" : "falsch");
          if (!ok) x.z.appendChild(el("div", { class: "loesung" }, "Richtig: " + u.kategorien[x.k] + (x.e ? " – " + x.e : "")));
        });
        return { s: s, m: zeilen.length };
      }
    };
  }

  // Lückentext: u.text mit [[richtig|falsch|falsch]]; Zeilen mit \n getrennt
  function luecke(u, ziel) {
    var sel = [];
    var html = u.text.split("\n").map(function (zeile) {
      return '<span class="zl">' + zeile.replace(/\[\[([^\]]+)\]\]/g, function (m, inh) {
        var opts = inh.split("|"), id = sel.length;
        sel.push(opts[0]);
        return '<select data-i="' + id + '" aria-label="Lücke ' + (id + 1) + '"><option value="">…</option>' +
          mischen(opts).map(function (o) { return "<option>" + o + "</option>"; }).join("") + "</select>";
      }) + "</span>";
    }).join("");
    var d = el("div", { class: "lueckentext" }, html);
    ziel.appendChild(d);
    var felder = [].slice.call(d.querySelectorAll("select"));
    return {
      pruefen: function () {
        var offen = felder.filter(function (f) { return !f.value; }).length;
        if (offen) return { offen: offen };
        var s = 0;
        felder.forEach(function (f, i) {
          var ok = f.value === sel[i]; if (ok) s++;
          f.classList.add(ok ? "richtig" : "falsch"); f.disabled = true;
          if (!ok) f.insertAdjacentHTML("afterend", ' <small style="color:var(--fehler)">(' + sel[i] + ")</small>");
        });
        return { s: s, m: felder.length };
      }
    };
  }

  /* ---------- Router ---------- */
  function route() {
    var r = (location.hash || "#start").slice(1);
    var b = LP.bausteine.filter(function (x) { return x.id === r; })[0];
    if (b) seiteBaustein(b);
    else if (r === "glossar") seiteGlossar();
    else if (r === "sichern") seiteSichern();
    else { r = "start"; seiteStart(); }
    navAktiv(r);
    window.scrollTo(0, 0);
  }
  rahmen();
  window.addEventListener("hashchange", route);
  route();
})();
