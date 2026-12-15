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
    var json = JSON.stringify({ id: LP.id, t: Date.now(), r: stand.r, n: stand.n });
    return LP.kuerzel + "-" + btoa(unescape(encodeURIComponent(json))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function codeLesen(code) {
    code = decodeURIComponent((code || "").trim());
    var i = code.indexOf("-");
    if (i < 0) throw new Error("Das ist kein gültiger Code.");
    var b64 = code.slice(i + 1).replace(/-/g, "+").replace(/_/g, "/");
    while (b64.length % 4) b64 += "=";
    var obj = JSON.parse(decodeURIComponent(escape(atob(b64))));
    if (obj.id !== LP.id) throw new Error("Dieser Code gehört zu einer anderen Lernplattform.");
    obj.r = obj.r || {}; obj.n = obj.n || {};
    return obj;
  }
  function linkErzeugen() {
    return location.href.split("#")[0] + "#fortschritt=" + codeErzeugen();
  }
  function codeEinlesen(code) { uebernehmen(codeLesen(code)); }
  function uebernehmen(obj) {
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
  function fortschritt(b, res) {
    res = res || stand.r;
    var s = 0, m = 0;
    alleUebungen(b).forEach(function (u) {
      var r = res[u.id]; m += 1; if (r) s += r.s / r.m;
    });
    return m ? Math.round(100 * s / m) : 0;
  }
  function gesamt(res) {
    var s = 0, n = 0;
    LP.bausteine.forEach(function (b) { if ((b.uebungen || []).length) { s += fortschritt(b, res); n++; } });
    return n ? Math.round(s / n) : 0;
  }
  function offeneUebungen(b, res) {
    res = res || stand.r;
    return alleUebungen(b).filter(function (u) { return !res[u.id]; });
  }
  function infoblattFrei(b, res) { return !!b.infoblatt && offeneUebungen(b, res).length === 0; }

  /* ---------- Rahmen ---------- */
  function rahmen() {
    document.title = LP.titel + " – Lernplattform " + LP.fach;
    document.documentElement.style.setProperty("--fach", LP.farbe);
    document.documentElement.style.setProperty("--fach-hell", LP.farbeHell || "#eceef3");
    var nav = document.getElementById("nav");
    var links = [["#start", "Übersicht"]];
    LP.bausteine.forEach(function (b) { links.push(["#" + b.id, b.kurz || b.titel]); });
    links.push(["#glossar", "Glossar"], ["#sichern", "Lernstand & Link"]);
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
        '<div class="balken"><span style="width:' + p + '%"></span></div><div class="prozent">' + p + " % geschafft" +
        (infoblattFrei(b) ? ' · <strong style="color:var(--ok)">Infoblatt freigeschaltet</strong>' : "") + "</div>"));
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
    var ik = null;
    function ikAktualisieren() {
      if (!b.infoblatt) return;
      var neu = infoKarte(b);
      if (ik) ik.parentNode.replaceChild(neu, ik); else app.appendChild(neu);
      ik = neu;
    }
    if ((b.uebungen || []).length) {
      app.appendChild(el("h2", { style: "margin:28px 0 12px" }, "Übungen"));
      b.uebungen.forEach(function (u) { app.appendChild(uebung(u, ikAktualisieren)); });
    }
    ikAktualisieren();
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

  function infoKarte(b) {
    var offen = offeneUebungen(b);
    var k = el("section", { class: "karte infoblatt" + (offen.length ? " gesperrt" : " frei") });
    if (!offen.length) {
      k.innerHTML = '<h2>📄 Dein Infoblatt</h2><p>Stark – du hast alle Übungen dieses Bausteins erledigt! Hier ist dein Infoblatt mit den wichtigsten Inhalten kurz und übersichtlich zusammengefasst.</p>' +
        '<div class="leiste"><a class="btn" href="' + b.infoblatt + '" download>Infoblatt herunterladen (PDF)</a><a class="btn zweit" href="' + b.infoblatt + '" target="_blank" rel="noopener">Ansehen</a></div>';
    } else {
      k.innerHTML = '<h2>🔒 Infoblatt</h2><p>Erledige alle Übungen dieses Bausteins, dann kannst du hier ein Infoblatt mit allen wichtigen Inhalten herunterladen.</p>' +
        '<p class="hinweis">Noch offen: ' + offen.map(function (u) { return '<a href="#" data-u="' + u.id + '">' + u.titel + "</a>"; }).join(", ") + "</p>";
      [].forEach.call(k.querySelectorAll("a[data-u]"), function (a) {
        a.onclick = function (e) { e.preventDefault(); var z = document.getElementById("u-" + a.getAttribute("data-u")); if (z) z.scrollIntoView({ behavior: "smooth" }); };
      });
    }
    return k;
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

  function kopieren(text, feld, meldung) {
    var ok = function () { meldung.textContent = "Kopiert ✓"; };
    if (feld) feld.select();
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(ok, function () { document.execCommand("copy"); ok(); });
    else { document.execCommand("copy"); ok(); }
  }

  function seiteSichern() {
    app.innerHTML =
      '<div class="karte"><h1>Lernstand &amp; Fortschritt-Link</h1>' +
      "<p>Dein Lernstand wird <strong>nur auf diesem Gerät</strong> im Browser gespeichert. Es gibt kein Konto und es werden keine Daten an einen Server geschickt.</p></div>" +
      '<div class="karte"><h2>🔗 Fortschritt-Link</h2>' +
      "<p>Der Link enthält deinen aktuellen Lernstand. Damit kannst du</p><ul><li>deiner Lehrkraft zeigen, was du schon geschafft hast (z. B. per IServ-Nachricht oder als Abgabe einer Aufgabe),</li><li>auf einem anderen Gerät weitermachen.</li></ul>" +
      '<p class="hinweis">Achtung: Der Link zeigt den Stand von jetzt. Wenn du weiterarbeitest, erzeuge später einen neuen Link.</p>' +
      '<div class="leiste" style="margin-top:4px"><button class="btn" id="lerz">Link erzeugen</button></div>' +
      '<div id="lbox" style="display:none;margin-top:12px"><textarea class="code" id="link" readonly aria-label="Dein Fortschritt-Link"></textarea>' +
      '<div class="leiste"><button class="btn" id="lkop">Link kopieren</button><button class="btn zweit" id="lteil" style="display:none">Teilen …</button><span id="lok" class="hinweis"></span></div></div></div>' +
      '<div class="karte"><h2>Fortsetzungscode</h2><p>Der gleiche Lernstand als Code zum Abschreiben oder Einfügen:</p>' +
      '<textarea class="code" id="code" readonly aria-label="Dein Fortsetzungscode"></textarea>' +
      '<div class="leiste"><button class="btn zweit" id="kop">Code kopieren</button><span id="kopok" class="hinweis"></span></div>' +
      '<h3 style="margin-top:20px">Code eingeben</h3><p>Füge hier einen Fortsetzungscode oder Fortschritt-Link ein. Bereits erledigte Übungen bleiben erhalten, es zählt jeweils das bessere Ergebnis.</p>' +
      '<textarea class="code" id="ein" aria-label="Fortsetzungscode einfügen" placeholder="' + LP.kuerzel + '-…"></textarea>' +
      '<div class="leiste"><button class="btn" id="laden">Lernstand übernehmen</button><span id="ladok" class="hinweis"></span></div></div>' +
      '<div class="karte"><h2>Neu anfangen</h2><p>Löscht deinen Lernstand auf diesem Gerät.</p><div class="leiste"><button class="btn zweit" id="reset">Lernstand löschen</button></div></div>';
    var code = document.getElementById("code"), link = document.getElementById("link");
    code.value = codeErzeugen();
    document.getElementById("lerz").onclick = function () {
      link.value = linkErzeugen();
      document.getElementById("lbox").style.display = "";
      document.getElementById("lok").textContent = "";
      if (navigator.share) document.getElementById("lteil").style.display = "";
    };
    document.getElementById("lkop").onclick = function () { kopieren(link.value, link, document.getElementById("lok")); };
    document.getElementById("lteil").onclick = function () {
      navigator.share({ title: LP.titel + " – mein Fortschritt", text: "Mein Fortschritt in der Lernplattform „" + LP.titel + "“ (" + gesamt() + " %)", url: link.value }).catch(function () {});
    };
    document.getElementById("kop").onclick = function () { kopieren(code.value, code, document.getElementById("kopok")); };
    document.getElementById("laden").onclick = function () {
      var m = document.getElementById("ladok"), v = document.getElementById("ein").value;
      var j = v.indexOf("#fortschritt="); if (j >= 0) v = v.slice(j + 13);
      try { codeEinlesen(v); m.textContent = "Übernommen ✓"; code.value = codeErzeugen(); }
      catch (e) { m.textContent = e.message && e.message.indexOf("Plattform") > 0 ? e.message : "Der Code ist ungültig. Bitte vollständig kopieren."; }
    };
    document.getElementById("reset").onclick = function () {
      if (window.confirm("Wirklich den ganzen Lernstand auf diesem Gerät löschen?")) { stand = leer(); speichern(); code.value = codeErzeugen(); }
    };
  }

  // Ansicht, wenn jemand einen Fortschritt-Link öffnet
  function seiteFortschritt(code) {
    var obj;
    try { obj = codeLesen(code); }
    catch (e) { app.innerHTML = '<div class="karte"><h1>Fortschritt-Link</h1><p>Dieser Link ist ungültig oder unvollständig. Bitte den Link vollständig kopieren.</p><div class="leiste"><a class="btn" href="#start">Zur Übersicht</a></div></div>'; return; }
    var datum = obj.t ? new Date(obj.t).toLocaleString("de-DE", { dateStyle: "medium", timeStyle: "short" }) : "unbekannt";
    var h = '<div class="karte"><h1>Fortschritt aus einem Link</h1><p class="hinweis">Stand vom ' + datum + " · nur Ansicht, nichts wird gespeichert</p>" +
      '<p class="prozent" style="margin-top:12px">Gesamtfortschritt: <strong>' + gesamt(obj.r) + ' %</strong></p><div class="balken"><span style="width:' + gesamt(obj.r) + '%"></span></div></div>';
    LP.bausteine.forEach(function (b) {
      if (!(b.uebungen || []).length) return;
      h += '<div class="karte"><div class="uebung-kopf"><h2>' + b.titel + '</h2><span class="status' + (fortschritt(b, obj.r) === 100 ? " fertig" : "") + '">' + fortschritt(b, obj.r) + " %</span></div>";
      if (b.infoblatt) h += '<p class="hinweis">Infoblatt: ' + (infoblattFrei(b, obj.r) ? "✓ freigeschaltet" : "noch gesperrt") + "</p>";
      h += '<div class="tabelle"><table><thead><tr><th>Übung</th><th style="width:130px">Bestes Ergebnis</th></tr></thead><tbody>';
      b.uebungen.forEach(function (u) {
        var r = obj.r[u.id];
        h += "<tr><td>" + u.titel + "</td><td>" + (r ? r.s + " / " + r.m + " (" + Math.round(100 * r.s / r.m) + " %)" : '<span class="hinweis">noch offen</span>') + "</td></tr>";
      });
      h += "</tbody></table></div>";
      (b.danach || []).forEach(function (l) {
        if (l.notiz && obj.n[l.notiz]) {
          var t = el("div"); t.textContent = obj.n[l.notiz];
          h += '<h3>' + (l.titel || "Eigener Text") + '</h3><div class="material" style="white-space:pre-wrap">' + t.innerHTML + "</div>";
        }
      });
      h += "</div>";
    });
    h += '<div class="karte"><h2>Auf diesem Gerät weitermachen?</h2><p>Übernimmt diesen Lernstand auf dieses Gerät. Bereits erledigte Übungen bleiben erhalten, es zählt jeweils das bessere Ergebnis.</p>' +
      '<div class="leiste"><button class="btn" id="ueb">Lernstand übernehmen</button><a class="btn zweit" href="#start">Nur ansehen – zur Übersicht</a><span id="uebok" class="hinweis"></span></div></div>';
    app.innerHTML = h;
    document.getElementById("ueb").onclick = function () {
      uebernehmen(obj);
      document.getElementById("uebok").textContent = "Übernommen ✓";
      setTimeout(function () { location.hash = "#start"; }, 700);
    };
  }

  /* ---------- Übungen ---------- */
  function uebung(u, nachPruefen) {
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
      engine = ({ mc: mc, zuordnen: zuordnen, luecke: luecke, diagramm: diagramm })[u.typ](u, koerper);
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
      if (nachPruefen) nachPruefen();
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

  // Diagramm: Kurven aus einer Tabelle zeichnen und den Schnittpunkt markieren.
  // u.x/u.y = {titel, werte:[Rasterwerte], format?:"euro"}; u.kurven = [{name, farbe, punkte:[[x,y],...]}];
  // u.schnitt = [x,y] (optional). Ein Tipp setzt einen Punkt auf den nächsten Rasterpunkt, ein Tipp auf einen Punkt entfernt ihn.
  function diagramm(u, ziel) {
    var NS = "http://www.w3.org/2000/svg";
    var W = 640, H = 420, L = 62, R = 18, T = 22, B = 52;
    var xs = u.x.werte, ys = u.y.werte;
    var xmin = xs[0], xmax = xs[xs.length - 1], ymin = ys[0], ymax = ys[ys.length - 1];
    function px(v) { return L + (v - xmin) / (xmax - xmin) * (W - L - R); }
    function py(v) { return H - B - (v - ymin) / (ymax - ymin) * (H - T - B); }
    function fmt(v, a) { return a.format === "euro" ? v.toFixed(2).replace(".", ",") : String(v); }
    function gleich(a, b) { return Math.abs(a - b) < 1e-9; }
    var modi = u.kurven.map(function (k, i) { return { id: "k" + i, name: k.name + " zeichnen", farbe: k.farbe || "var(--fach)" }; });
    if (u.schnitt) modi.push({ id: "s", name: "Gleichgewicht markieren", farbe: "#b3261e" });
    var modus = modi[0].id, fertig = false;
    var gesetzt = {}; u.kurven.forEach(function (k, i) { gesetzt["k" + i] = []; }); var schnitt = null;

    var wahl = el("div", { class: "dg-modi" });
    var knoepfe = modi.map(function (m) {
      var b = el("button", { type: "button" }, '<span class="dg-farbe" style="background:' + m.farbe + '"></span>' + m.name);
      b.onclick = function () { if (fertig) return; modus = m.id; knoepfe.forEach(function (x) { x.classList.toggle("gewaehlt", x === b); }); };
      wahl.appendChild(b); return b;
    });
    knoepfe[0].classList.add("gewaehlt");
    ziel.appendChild(wahl);
    ziel.appendChild(el("p", { class: "hinweis" }, "Wähle oben, was du zeichnest. Tippe dann auf die Kreuzungen im Raster. Ein zweiter Tipp auf einen Punkt löscht ihn."));

    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 " + W + " " + H); svg.setAttribute("class", "dg-svg");
    svg.setAttribute("role", "img"); svg.setAttribute("aria-label", "Diagramm zum Zeichnen");
    function mk(tag, at, txt) { var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); if (txt != null) e.textContent = txt; return e; }
    var raster = mk("g", {}), loesung = mk("g", {}), ebene = mk("g", {});
    xs.forEach(function (v) {
      raster.appendChild(mk("line", { x1: px(v), y1: py(ymin), x2: px(v), y2: py(ymax), class: "dg-gitter" }));
      raster.appendChild(mk("text", { x: px(v), y: py(ymin) + 18, "text-anchor": "middle", class: "dg-zahl" }, fmt(v, u.x)));
    });
    ys.forEach(function (v) {
      raster.appendChild(mk("line", { x1: px(xmin), y1: py(v), x2: px(xmax), y2: py(v), class: "dg-gitter" }));
      raster.appendChild(mk("text", { x: L - 8, y: py(v) + 4, "text-anchor": "end", class: "dg-zahl" }, fmt(v, u.y)));
    });
    raster.appendChild(mk("line", { x1: L, y1: py(ymin), x2: px(xmax) + 6, y2: py(ymin), class: "dg-achse" }));
    raster.appendChild(mk("line", { x1: L, y1: py(ymin), x2: L, y2: T - 6, class: "dg-achse" }));
    raster.appendChild(mk("text", { x: px(xmax), y: H - 10, "text-anchor": "end", class: "dg-titel" }, u.x.titel));
    raster.appendChild(mk("text", { x: 6, y: 14, class: "dg-titel" }, u.y.titel));
    svg.appendChild(raster); svg.appendChild(loesung); svg.appendChild(ebene);
    var flaeche = mk("rect", { x: 0, y: 0, width: W, height: H, fill: "transparent" });
    svg.appendChild(flaeche);
    ziel.appendChild(el("div", { class: "dg-rahmen" })).appendChild(svg);

    function zeichnen() {
      while (ebene.firstChild) ebene.removeChild(ebene.firstChild);
      u.kurven.forEach(function (k, i) {
        var pts = gesetzt["k" + i].slice().sort(function (a, b) { return a[0] - b[0]; }), f = k.farbe || "var(--fach)";
        if (pts.length > 1) ebene.appendChild(mk("polyline", { points: pts.map(function (p) { return px(p[0]) + "," + py(p[1]); }).join(" "), class: "dg-linie", style: "stroke:" + f }));
        pts.forEach(function (p) { ebene.appendChild(mk("circle", { cx: px(p[0]), cy: py(p[1]), r: 7, style: "fill:" + f, class: "dg-punkt" })); });
        if (pts.length) { var z = pts[pts.length - 1], rechts = px(z[0]) > W - 110; ebene.appendChild(mk("text", { x: px(z[0]) + (rechts ? -10 : 9), y: py(z[1]) + (rechts ? 24 : -9), "text-anchor": rechts ? "end" : "start", class: "dg-name", style: "fill:" + f }, k.name)); }
      });
      if (schnitt) {
        ebene.appendChild(mk("line", { x1: L, y1: py(schnitt[1]), x2: px(schnitt[0]), y2: py(schnitt[1]), class: "dg-hilfe" }));
        ebene.appendChild(mk("line", { x1: px(schnitt[0]), y1: py(schnitt[1]), x2: px(schnitt[0]), y2: py(ymin), class: "dg-hilfe" }));
        ebene.appendChild(mk("circle", { cx: px(schnitt[0]), cy: py(schnitt[1]), r: 10, class: "dg-schnitt" }));
      }
    }
    flaeche.addEventListener("click", function (ev) {
      if (fertig) return;
      var r = svg.getBoundingClientRect(), sx = (ev.clientX - r.left) / r.width * W, sy = (ev.clientY - r.top) / r.height * H;
      var bx = null, by = null, bd = 1e9, bd2 = 1e9;
      xs.forEach(function (v) { var d = Math.abs(px(v) - sx); if (d < bd) { bd = d; bx = v; } });
      ys.forEach(function (v) { var d = Math.abs(py(v) - sy); if (d < bd2) { bd2 = d; by = v; } });
      if (modus === "s") { schnitt = (schnitt && gleich(schnitt[0], bx) && gleich(schnitt[1], by)) ? null : [bx, by]; }
      else {
        var liste = gesetzt[modus], i = -1;
        liste.forEach(function (p, j) { if (gleich(p[0], bx) && gleich(p[1], by)) i = j; });
        if (i >= 0) liste.splice(i, 1);
        else { liste.forEach(function (p, j) { if (gleich(p[0], bx)) i = j; }); if (i >= 0) liste.splice(i, 1); liste.push([bx, by]); }
      }
      zeichnen();
    });
    var info = el("div", { class: "dg-info" });
    ziel.appendChild(info);

    return {
      pruefen: function () {
        var offen = 0;
        u.kurven.forEach(function (k, i) { if (gesetzt["k" + i].length < 2) offen++; });
        if (u.schnitt && !schnitt) offen++;
        if (offen) return { offen: offen };
        fertig = true;
        var s = 0, m = 0, text = [];
        u.kurven.forEach(function (k, i) {
          var g = gesetzt["k" + i], treffer = 0;
          k.punkte.forEach(function (p) { if (g.some(function (q) { return gleich(q[0], p[0]) && gleich(q[1], p[1]); })) treffer++; });
          var falsch = g.length - treffer, pkt = Math.max(0, treffer - falsch);
          s += pkt; m += k.punkte.length;
          text.push(k.name + ": " + treffer + " von " + k.punkte.length + " Punkten richtig" + (falsch ? ", " + falsch + " falsch gesetzt" : ""));
          var f = k.farbe || "var(--fach)";
          loesung.appendChild(mk("polyline", { points: k.punkte.map(function (p) { return px(p[0]) + "," + py(p[1]); }).join(" "), class: "dg-loesung", style: "stroke:" + f }));
        });
        if (u.schnitt) {
          m++; var ok = gleich(schnitt[0], u.schnitt[0]) && gleich(schnitt[1], u.schnitt[1]); if (ok) s++;
          text.push("Gleichgewicht: " + (ok ? "richtig" : "falsch, richtig ist " + fmt(u.schnitt[1], u.y) + (u.y.format === "euro" ? " €" : "") + " bei " + fmt(u.schnitt[0], u.x)));
          loesung.appendChild(mk("circle", { cx: px(u.schnitt[0]), cy: py(u.schnitt[1]), r: 14, class: "dg-schnitt-loesung" }));
        }
        info.innerHTML = "<ul>" + text.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul>" +
          '<p class="hinweis">Gestrichelt siehst du die richtige Lösung.' + (u.erklaerung ? " " + u.erklaerung : "") + "</p>";
        return { s: s, m: m };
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
    else if (r.indexOf("fortschritt=") === 0) { seiteFortschritt(r.slice(12)); r = "sichern"; }
    else { r = "start"; seiteStart(); }
    navAktiv(r);
    window.scrollTo(0, 0);
  }
  rahmen();
  window.addEventListener("hashchange", route);
  route();
})();
