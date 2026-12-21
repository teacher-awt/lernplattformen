/* Inhalt: Märkte und Preise – Wirtschaft Jg. 9 (Realschulzweig)
   Passend zur UE mit 10 Stundendateien. Zahlen: Stand Dezember 2026, vor dem Einsatz prüfen. */
window.LP = {
  id: "wirtschaft-maerkte-preise-9",
  kuerzel: "MP9",
  fach: "Wirtschaft",
  farbe: "#2f6e3a",
  farbeHell: "#e6f1e7",
  titel: "Märkte und Preise",
  einleitung:
    "<p>Warum kostete Butter erst 2,39 € und ein Jahr später nur noch 99 Cent? Wer bestimmt eigentlich den Preis? Hier wiederholst und übst du alles aus der Unterrichtseinheit: von Märkten im Alltag über Angebot und Nachfrage bis zur Frage, wie gut unser Marktmodell die Wirklichkeit erklärt.</p>" +
    "<p><strong>So gehst du vor:</strong> Lies in jedem Baustein zuerst die Infos, dann löse die Übungen. Du kannst jede Übung so oft wiederholen, wie du willst. Gespeichert wird dein bestes Ergebnis. Wenn du alle Übungen eines Bausteins erledigt hast, bekommst du ein Infoblatt. Am Ende prüfst du mit dem Abschlusstest, was du kannst.</p>",

  bausteine: [
    /* ================= BAUSTEIN 1 ================= */
    {
      id: "b1", infoblatt: "infoblatt/Infoblatt_B1_Maerkte_und_Preise.pdf", kurz: "1 Märkte",
      titel: "Baustein 1: Märkte überall",
      untertitel: "Was ist ein Markt? · Marktarten · Aufgaben von Märkten",
      lernen: [
        { titel: "Was ist ein Markt?", html:
          "<p>Lena verkauft ihre alte Jacke über eine Second-Hand-App. Ihr Vater kauft Äpfel auf dem Wochenmarkt und sucht abends in Stellenanzeigen einen neuen Job. Ihre Schwester sucht eine Wohnung für die Ausbildung. In allen Fällen treffen <strong>Anbieter</strong> und <strong>Nachfrager</strong> aufeinander.</p>" +
          '<div class="merk"><div class="t">Merke</div>Ein <mark>Markt</mark> ist jeder Ort, an dem <strong>Angebot</strong> und <strong>Nachfrage</strong> zusammentreffen. Dort bildet sich der <strong>Preis</strong>. Ein Markt kann ein echter Platz sein (Wochenmarkt) oder virtuell (Online-Shop, App).</div>' },
        { titel: "Marktarten", html:
          "<p>Man unterscheidet Märkte vor allem danach, <strong>was</strong> gehandelt wird:</p>" +
          '<div class="tabelle"><table><thead><tr><th>Markt</th><th>Was wird gehandelt?</th><th>Beispiel</th></tr></thead><tbody>' +
          "<tr><td><strong>Konsumgütermarkt</strong></td><td>Waren und Dienstleistungen für den privaten Verbrauch</td><td>Supermarkt, Online-Shop, Friseur</td></tr>" +
          "<tr><td><strong>Arbeitsmarkt</strong></td><td>Arbeitskraft gegen Lohn</td><td>Stellenanzeige, Jobbörse</td></tr>" +
          "<tr><td><strong>Immobilienmarkt</strong></td><td>Wohnungen, Häuser, Grundstücke</td><td>Wohnungsportal, Makler</td></tr>" +
          "<tr><td><strong>Kapitalmarkt</strong></td><td>Geld, Kredite, Aktien</td><td>Bank, Börse</td></tr>" +
          "</tbody></table></div>" +
          "<p>Außerdem kann man <strong>reale Märkte</strong> (Wochenmarkt, Tankstelle, Flohmarkt) und <strong>virtuelle Märkte</strong> (Online-Shops, Kleinanzeigen-Apps) unterscheiden. Online kann man rund um die Uhr einkaufen und Preise schnell vergleichen.</p>" },
        { titel: "Wozu brauchen wir Märkte?", html:
          "<p>Stell dir vor, es gäbe keine Märkte: Jede Familie müsste alles selbst herstellen oder mühsam tauschen. Weil Menschen sich auf eine Arbeit spezialisieren (<strong>Arbeitsteilung</strong>), brauchen sie Märkte.</p>" +
          '<div class="tabelle"><table><thead><tr><th>Aufgabe</th><th>Erklärung</th></tr></thead><tbody>' +
          "<tr><td><strong>Versorgung</strong></td><td>Menschen bekommen Güter, die sie nicht selbst herstellen.</td></tr>" +
          "<tr><td><strong>Zusammenführen</strong></td><td>Anbieter und Nachfrager finden sich, auch über große Entfernungen.</td></tr>" +
          "<tr><td><strong>Preisbildung</strong></td><td>Aus Angebot und Nachfrage entsteht der Preis.</td></tr>" +
          "<tr><td><strong>Information</strong></td><td>Preise zeigen, was knapp oder gefragt ist.</td></tr>" +
          "<tr><td><strong>Auswahl und Wettbewerb</strong></td><td>Viele Anbieter konkurrieren: mehr Auswahl, bessere Qualität, günstigere Preise.</td></tr>" +
          "</tbody></table></div>" }
      ],
      uebungen: [
        { id: "b1-mc", typ: "mc", titel: "1.1 Quiz: Grundwissen Markt", anleitung: "Wähle jeweils die richtige Antwort und klicke dann auf „Prüfen“.",
          fragen: [
            { f: "Was ist ein Markt?", a: ["Jeder Ort, an dem Angebot und Nachfrage zusammentreffen", "Nur ein Platz in der Stadt mit Marktständen", "Ein Geschäft, das dem Staat gehört", "Eine Liste mit festen Preisen"], k: 0, e: "Ein Markt muss kein echter Platz sein. Auch eine App oder ein Online-Shop ist ein Markt." },
            { f: "Wer ist auf dem Arbeitsmarkt der Anbieter?", a: ["Die Arbeitnehmer, die ihre Arbeitskraft anbieten", "Die Unternehmen, die Arbeitskräfte suchen", "Der Staat", "Die Banken"], k: 0, e: "Arbeitnehmer bieten ihre Arbeitskraft an. Unternehmen fragen Arbeitskraft nach und zahlen dafür Lohn." },
            { f: "Warum brauchen wir Märkte, wenn es Arbeitsteilung gibt?", a: ["Weil jeder nur wenige Güter selbst herstellt und den Rest tauschen oder kaufen muss", "Weil der Staat es vorschreibt", "Weil Märkte Steuern einnehmen", "Weil sonst niemand arbeiten würde"], k: 0, e: "Wer sich spezialisiert, stellt nur einen kleinen Teil der Güter her, die er braucht. Den Rest bekommt er über Märkte." },
            { f: "Welche Aufgabe des Marktes ist gemeint? „Der hohe Preis zeigt allen: Dieses Gut ist gerade knapp.“", a: ["Information", "Versorgung", "Zusammenführen", "Auswahl"], k: 0, e: "Preise informieren über Knappheit. Das ist die Informationsaufgabe des Marktes." },
            { f: "Was ist ein Vorteil von Online-Märkten?", a: ["Man kann schnell viele Preise vergleichen", "Die Ware ist immer billiger", "Man muss nie Versand bezahlen", "Es gibt keinen Wettbewerb"], k: 0, e: "Online ist der Preisvergleich einfach. Billiger ist die Ware aber nicht automatisch." }
          ] },
        { id: "b1-zu", typ: "zuordnen", titel: "1.2 Welcher Markt ist das?", anleitung: "Ordne jedes Beispiel dem passenden Markt zu.",
          kategorien: ["Konsumgütermarkt", "Arbeitsmarkt", "Immobilienmarkt", "Kapitalmarkt"],
          items: [
            ["Du kaufst Kopfhörer in einem Online-Shop.", 0], ["Eine Bäckerei sucht eine Auszubildende.", 1], ["Eine Familie kauft ein Reihenhaus.", 2],
            ["Herr Özdemir nimmt einen Kredit für ein Auto auf.", 3], ["Lena verkauft ihre Jacke über eine App.", 0], ["Ein Student sucht ein WG-Zimmer zur Miete.", 2],
            ["Frau Weber kauft Aktien.", 3], ["Ein Lagerarbeiter bewirbt sich bei einer Spedition.", 1]
          ] },
        { id: "b1-lt", typ: "luecke", titel: "1.3 Lückentext: Aufgaben von Märkten", anleitung: "Wähle in jeder Lücke das passende Wort.",
          text: "Auf einem Markt treffen [[Angebot und Nachfrage|Staat und Bürger|Lehrer und Schüler]] zusammen.\nWeil sich Menschen auf einen Beruf spezialisieren, gibt es [[Arbeitsteilung|Planwirtschaft|Selbstversorgung]].\nMärkte sorgen dafür, dass wir mit Gütern [[versorgt|besteuert|bestraft]] werden.\nAus Angebot und Nachfrage entsteht der [[Preis|Lohn|Zins]] eines Gutes.\nViele Anbieter konkurrieren um Kunden. Diesen [[Wettbewerb|Mangel|Plan]] nennt man auch Konkurrenz." }
      ]
    },

    /* ================= BAUSTEIN 2 ================= */
    {
      id: "b2", infoblatt: "infoblatt/Infoblatt_B2_Maerkte_und_Preise.pdf", kurz: "2 Angebot und Nachfrage",
      titel: "Baustein 2: Angebot und Nachfrage",
      untertitel: "Nachfragekurve · Angebotskurve · Einflussfaktoren",
      lernen: [
        { titel: "Die Nachfrage", html:
          "<p>Die SV plant einen Winterball. Bei 2 € pro Ticket würden fast alle kommen, bei 12 € nur noch wenige. Trägt man das in ein Diagramm ein, entsteht die <mark>Nachfragekurve</mark>. Sie fällt von links oben nach rechts unten.</p>" +
          '<div class="merk"><div class="t">Merke</div><strong>Je höher der Preis, desto geringer die nachgefragte Menge.</strong> Die Nachfrage hängt außerdem ab von: <strong>Einkommen</strong>, <strong>Bedürfnissen und Geschmack</strong>, <strong>Preisen anderer Güter</strong> und <strong>Erwartungen</strong> (z. B. „Bald ist alles ausverkauft“).</div>' },
        { titel: "Das Angebot", html:
          "<p>Die Waffel-AG verkauft beim Schulfest Waffeln. Bei 0,50 € pro Waffel lohnt sich kaum Aufwand, bei 2,50 € leiht sie ein zweites Waffeleisen und backt viel mehr. Die <mark>Angebotskurve</mark> steigt deshalb von links unten nach rechts oben.</p>" +
          '<div class="merk"><div class="t">Merke</div><strong>Je höher der Preis, desto größer die angebotene Menge</strong>, weil sich die Herstellung mehr lohnt. Das Angebot hängt außerdem ab von: <strong>Kosten</strong> (Rohstoffe, Löhne, Energie), <strong>Technik</strong>, <strong>Zahl der Anbieter</strong> und z. B. dem <strong>Wetter</strong> bei Ernten.</div>' +
          '<div class="material">Im Preis eines T-Shirts stecken Material, Herstellung, Transport, Werbung und die Gewinne aller, die daran beteiligt sind.</div>' }
      ],
      uebungen: [
        { id: "b2-mc", typ: "mc", titel: "2.1 Quiz: Kurven lesen", fragen: [
            { f: "Wie verläuft die Nachfragekurve?", a: ["Sie fällt: Je höher der Preis, desto weniger wird gekauft", "Sie steigt: Je höher der Preis, desto mehr wird gekauft", "Sie ist waagerecht", "Sie ist senkrecht"], k: 0, e: "Bei höheren Preisen kaufen weniger Menschen oder sie kaufen weniger. Deshalb fällt die Kurve." },
            { f: "Wie verläuft die Angebotskurve?", a: ["Sie steigt: Je höher der Preis, desto mehr wird angeboten", "Sie fällt: Je höher der Preis, desto weniger wird angeboten", "Sie ist waagerecht", "Es gibt keine Angebotskurve"], k: 0, e: "Hohe Preise machen die Herstellung lohnender. Deshalb bieten Unternehmen mehr an." },
            { f: "Bei 4 € würden 21 Personen ein Ticket kaufen, bei 8 € nur 10. Was zeigt das?", a: ["Die nachgefragte Menge sinkt, wenn der Preis steigt", "Die Angebotsmenge steigt", "Der Preis hängt nicht von der Menge ab", "Es gibt zu viele Tickets"], k: 0, e: "Das ist genau der Zusammenhang der Nachfragekurve." },
            { f: "Warum bietet die Waffel-AG bei einem höheren Preis mehr Waffeln an?", a: ["Weil sich zusätzlicher Aufwand dann lohnt und der Gewinn steigt", "Weil die Kunden es verlangen", "Weil die Zutaten billiger werden", "Weil die Schule es vorschreibt"], k: 0, e: "Ein zweites Waffeleisen oder mehr Helfer kosten Geld. Das lohnt sich erst bei einem höheren Preis." }
          ] },
        { id: "b2-zu", typ: "zuordnen", titel: "2.2 Angebot oder Nachfrage?", anleitung: "Welche Seite des Marktes ändert sich in diesem Fall?",
          kategorien: ["Nachfrage ändert sich", "Angebot ändert sich"],
          items: [
            ["Alle Jugendlichen bekommen mehr Taschengeld.", 0], ["Mehl und Butter werden teurer.", 1], ["Eine neue Maschine backt doppelt so schnell.", 1],
            ["Ein Influencer macht eine Trinkflasche zum Trend.", 0], ["Eine schlechte Ernte vernichtet viele Kakaobohnen.", 1], ["Am selben Abend gibt es eine günstigere Party.", 0],
            ["Ein weiterer Händler eröffnet auf dem Wochenmarkt.", 1], ["Es spricht sich herum, dass die Tickets bald ausverkauft sind.", 0]
          ] },
        { id: "b2-lt", typ: "luecke", titel: "2.3 Lückentext: Je … desto …",
          text: "Je höher der Preis, desto [[geringer|größer|gleich]] ist die nachgefragte Menge.\nJe höher der Preis, desto [[größer|geringer|gleich]] ist die angebotene Menge.\nDie Nachfragekurve [[fällt|steigt|bleibt gleich]], die Angebotskurve [[steigt|fällt|bleibt gleich]].\nWenn Rohstoffe teurer werden, steigen die [[Kosten|Einkommen|Bedürfnisse]] der Anbieter.\nWenn die Menschen mehr verdienen, steigt meist die [[Nachfrage|Angebotsmenge|Steuer]]." }
      ]
    },

    /* ================= BAUSTEIN 3 ================= */
    {
      id: "b3", infoblatt: "infoblatt/Infoblatt_B3_Maerkte_und_Preise.pdf", kurz: "3 Preisbildung",
      titel: "Baustein 3: Wie der Preis entsteht",
      untertitel: "Marktspiel · Gleichgewichtspreis · Marktmechanismus · Preise in Bewegung",
      lernen: [
        { titel: "Der Gleichgewichtspreis", html:
          "<p>Im Marktspiel haben sich die Preise nach einigen Runden eingependelt. Das Modell erklärt, warum: Im <strong>Schnittpunkt</strong> von Angebots- und Nachfragekurve wird genau so viel angeboten, wie nachgefragt wird.</p>" +
          '<p><img src="bilder/gleichgewicht.svg" alt="Diagramm: steigende Angebotskurve und fallende Nachfragekurve schneiden sich im Gleichgewicht" style="width:100%;max-width:520px;display:block;margin:0 auto"></p>' +
          '<div class="tabelle"><table><thead><tr><th>Preis pro Waffel</th><th>0,50 €</th><th>1,00 €</th><th>1,50 €</th><th>2,00 €</th><th>2,50 €</th></tr></thead><tbody>' +
          "<tr><td>Angebot</td><td>20</td><td>60</td><td>100</td><td>130</td><td>150</td></tr><tr><td>Nachfrage</td><td>160</td><td>120</td><td>100</td><td>70</td><td>40</td></tr></tbody></table></div>" +
          '<div class="merk"><div class="t">Merke</div>Beim <mark>Gleichgewichtspreis</mark> wird der Markt geräumt: Alles, was angeboten wird, wird auch gekauft (Waffelmarkt: 1,50 €, 100 Waffeln).<br>Preis zu hoch → <strong>Angebotsüberhang</strong>: Ware bleibt liegen, der Preis sinkt.<br>Preis zu niedrig → <strong>Nachfrageüberhang</strong>: Ware ist knapp, der Preis steigt.</div>' },
        { titel: "Der Marktmechanismus", html:
          "<p>Wie findet der Markt den Gleichgewichtspreis, ohne dass ihn jemand festlegt? Anbieter und Nachfrager reagieren auf Überhänge und verändern so den Preis Schritt für Schritt. Dieses Zusammenspiel heißt <strong>Marktmechanismus</strong> (auch Preismechanismus).</p>" +
          '<div class="tabelle"><table><thead><tr><th></th><th>Preis zu hoch (2,50 €)</th><th>Preis zu niedrig (0,50 €)</th></tr></thead><tbody>' +
          "<tr><td>1. Lage</td><td>Angebotsüberhang: 150 angeboten, 40 nachgefragt</td><td>Nachfrageüberhang: 160 nachgefragt, 20 angeboten</td></tr>" +
          "<tr><td>2. Reaktion</td><td>Die AG bleibt auf Waffeln sitzen und <strong>senkt den Preis</strong>.</td><td>Lange Schlange: Die AG <strong>erhöht den Preis</strong>.</td></tr>" +
          "<tr><td>3. Folge</td><td>Die Nachfrage steigt, die AG bietet weniger an.</td><td>Die Nachfrage sinkt, die AG backt mehr.</td></tr>" +
          "<tr><td>4. Ergebnis</td><td colspan=\"2\">Das geht so lange weiter, bis Angebot und Nachfrage gleich sind: beim Gleichgewichtspreis von 1,50 €.</td></tr></tbody></table></div>" +
          '<div class="merk"><div class="t">Merke</div>Beim <mark>Marktmechanismus</mark> gleichen sich Angebot und Nachfrage über den Preis aus. Überhänge verändern den Preis, der Preis verändert Angebot und Nachfrage, bis das Gleichgewicht erreicht ist. Niemand muss den Preis von oben festlegen.</div>' },
        { titel: "Preise in Bewegung", html:
          "<p>Ändert sich etwas anderes als der Preis, zum Beispiel die Ernte, die Kosten oder das Wetter, verschiebt sich die <strong>ganze Kurve</strong>. Dann entsteht ein neuer Gleichgewichtspreis.</p>" +
          '<p><img src="bilder/verschiebung.svg" alt="Diagramm: Angebotskurve verschiebt sich nach links, der Gleichgewichtspreis steigt" style="width:100%;max-width:520px;display:block;margin:0 auto"></p>' +
          '<div class="tabelle"><table><thead><tr><th>Veränderung</th><th>Kurve</th><th>Preis</th></tr></thead><tbody>' +
          "<tr><td>Angebot steigt</td><td>A nach rechts</td><td>sinkt</td></tr><tr><td>Angebot sinkt</td><td>A nach links</td><td>steigt</td></tr>" +
          "<tr><td>Nachfrage steigt</td><td>N nach rechts</td><td>steigt</td></tr><tr><td>Nachfrage sinkt</td><td>N nach links</td><td>sinkt</td></tr></tbody></table></div>" +
          '<div class="material"><h3>Butter</h3>Im Oktober 2024 kostete ein 250-g-Päckchen Butter (Eigenmarke) 2,39 €, im Dezember 2025 nur noch 0,99 €. Weltweit wurde mehr Milch erzeugt, deutsche Molkereien bekamen mehr Milch als im Vorjahr. <em>Das Angebot stieg, der Preis sank.</em></div>' +
          '<div class="material"><h3>Kakao</h3>Im Frühjahr 2023 kostete eine Tonne Kakao unter 3.000 €. Nach Ernteausfällen in Westafrika durch Pflanzenkrankheiten und Extremwetter stieg der Preis 2024 auf über 10.000 €. Bis Oktober 2025 fiel er wieder unter 5.000 €. <em>Erst sank das Angebot, später erholte es sich und die Nachfrage ging zurück.</em></div>' +
          '<div class="material"><h3>Sprit</h3>Anfang 2026 stiegen die Preise für Benzin und Diesel stark, weil durch Konflikte im Nahen Osten und die Blockade der Straße von Hormus weniger Rohöl auf den Weltmarkt kam. <em>Das Angebot sank, der Preis stieg.</em></div>' }
      ],
      uebungen: [
        { id: "b3-mc", typ: "mc", titel: "3.1 Datenauswertung: Der Waffelmarkt", anleitung: "Nutze die Tabelle.",
          material: '<div class="tabelle"><table><thead><tr><th>Preis pro Waffel</th><th>0,50 €</th><th>1,00 €</th><th>1,50 €</th><th>2,00 €</th><th>2,50 €</th></tr></thead><tbody><tr><td>Angebot</td><td>20</td><td>60</td><td>100</td><td>130</td><td>150</td></tr><tr><td>Nachfrage</td><td>160</td><td>120</td><td>100</td><td>70</td><td>40</td></tr></tbody></table></div>',
          fragen: [
            { f: "Wie hoch ist der Gleichgewichtspreis?", a: ["1,50 €", "1,00 €", "2,00 €", "2,50 €"], k: 0, e: "Bei 1,50 € werden 100 Waffeln angeboten und 100 nachgefragt." },
            { f: "Die AG verlangt 2,50 €. Wie viele Waffeln bleiben übrig?", a: ["110", "40", "150", "0"], k: 0, e: "Angebot 150 minus Nachfrage 40 = 110 Waffeln Angebotsüberhang." },
            { f: "Bei 0,50 € entsteht …", a: ["ein Nachfrageüberhang von 140 Waffeln", "ein Angebotsüberhang von 140 Waffeln", "ein Gleichgewicht", "ein Nachfrageüberhang von 20 Waffeln"], k: 0, e: "160 Personen wollen eine Waffel, aber nur 20 werden angeboten: 160 − 20 = 140." },
            { f: "Was wird die AG bei einem Angebotsüberhang wahrscheinlich tun?", a: ["Den Preis senken", "Den Preis erhöhen", "Noch mehr Waffeln backen", "Nichts verändern"], k: 0, e: "Wer auf seiner Ware sitzen bleibt, senkt den Preis, bis sie verkauft wird." }
          ] },
        { id: "b3-zu", typ: "zuordnen", titel: "3.2 Steigt oder sinkt der Preis?", anleitung: "Überlege zuerst: Ändert sich Angebot oder Nachfrage, und in welche Richtung?",
          kategorien: ["Preis steigt", "Preis sinkt"],
          items: [
            ["Weltweit wird viel mehr Milch erzeugt.", 1, "das Angebot steigt"], ["Eine schlechte Ernte vernichtet viele Kakaobohnen.", 0, "das Angebot sinkt"],
            ["Eine Hitzewelle: Alle wollen Eis.", 0, "die Nachfrage steigt"], ["Weniger Rohöl kommt auf den Weltmarkt.", 0, "das Angebot sinkt"],
            ["Ein Trendprodukt ist plötzlich out.", 1, "die Nachfrage sinkt"], ["Viele neue Anbieter verkaufen Handyhüllen.", 1, "das Angebot steigt"],
            ["Ein Star kündigt nur ein einziges Konzert in Deutschland an.", 0, "hohe Nachfrage, kleines Angebot"], ["Nach Weihnachten will kaum jemand Lebkuchen.", 1, "die Nachfrage sinkt"]
          ] },
        { id: "b3-lt", typ: "luecke", titel: "3.3 Lückentext: Der Butterpreis",
          text: "Im Oktober 2024 kostete Butter einen [[Rekordpreis|Tiefstpreis|Festpreis]] von 2,39 €.\nWeil weltweit mehr Milch erzeugt wurde, [[stieg|sank|blieb]] das Angebot an Butter.\nDie Angebotskurve verschob sich nach [[rechts|links|oben]].\nDadurch [[sank|stieg|blieb gleich]] der Gleichgewichtspreis.\nFür viele Milchbauern sind die niedrigen Preise ein [[Problem|Vorteil|Gewinn]]." },
        { id: "b3-dg", typ: "diagramm", titel: "3.4 Zeichne den Waffelmarkt",
          anleitung: "Zeichne mit den Werten aus der Tabelle die Angebotskurve und die Nachfragekurve. Markiere dann das Marktgleichgewicht.",
          material: '<div class="tabelle"><table><thead><tr><th>Preis pro Waffel</th><th>0,50 €</th><th>1,00 €</th><th>1,50 €</th><th>2,00 €</th><th>2,50 €</th></tr></thead><tbody><tr><td>Angebot (Stück)</td><td>20</td><td>60</td><td>100</td><td>130</td><td>150</td></tr><tr><td>Nachfrage (Stück)</td><td>160</td><td>120</td><td>100</td><td>70</td><td>40</td></tr></tbody></table></div>',
          x: { titel: "Menge (Waffeln)", werte: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 160, 170] },
          y: { titel: "Preis (€)", format: "euro", werte: [0, 0.5, 1, 1.5, 2, 2.5, 3] },
          kurven: [
            { name: "Angebot", farbe: "#2f6e3a", punkte: [[20, 0.5], [60, 1], [100, 1.5], [130, 2], [150, 2.5]] },
            { name: "Nachfrage", farbe: "#1f4e85", punkte: [[160, 0.5], [120, 1], [100, 1.5], [70, 2], [40, 2.5]] }
          ],
          schnitt: [100, 1.5],
          erklaerung: "Im Schnittpunkt liegt der Gleichgewichtspreis von 1,50 €: 100 Waffeln werden angeboten und 100 nachgefragt." },
        { id: "b3-mm", typ: "luecke", titel: "3.5 Lückentext: Der Marktmechanismus", anleitung: "Wähle in jeder Lücke das passende Wort.",
          text: "Die Waffel-AG verlangt 2,50 €. Es entsteht ein [[Angebotsüberhang|Nachfrageüberhang|Gleichgewicht]].\nDie AG bleibt auf Waffeln sitzen und [[senkt|erhöht|hält]] den Preis.\nBeim niedrigeren Preis [[steigt|sinkt|bleibt]] die nachgefragte Menge.\nGleichzeitig bietet die AG [[weniger|mehr|gleich viele]] Waffeln an.\nBei 0,50 € ist es umgekehrt: Es entsteht ein [[Nachfrageüberhang|Angebotsüberhang|Gleichgewicht]] und der Preis [[steigt|sinkt|bleibt]].\nAm Ende pendelt sich der Preis beim [[Gleichgewichtspreis|Höchstpreis|Mindestpreis]] ein.\nDieses Zusammenspiel heißt [[Marktmechanismus|Marktform|Wirtschaftskreislauf]]." }
      ]
    },

    /* ================= BAUSTEIN 4 ================= */
    {
      id: "b4", infoblatt: "infoblatt/Infoblatt_B4_Maerkte_und_Preise.pdf", kurz: "4 Preise verstehen",
      titel: "Baustein 4: Was Preise leisten",
      untertitel: "Preisfunktionen · Marktformen · Modell und Wirklichkeit · Wirtschaftskreislauf",
      lernen: [
        { titel: "Die Funktionen des Preises", html:
          '<div class="tabelle"><table><thead><tr><th>Funktion</th><th>Bedeutung</th><th>Beispiel</th></tr></thead><tbody>' +
          "<tr><td><strong>Signalfunktion</strong></td><td>Der Preis zeigt, wie knapp ein Gut ist.</td><td>Der hohe Kakaopreis 2024 zeigt: Kakao ist knapp.</td></tr>" +
          "<tr><td><strong>Lenkungsfunktion</strong></td><td>Hohe Preise locken Anbieter an; Arbeit, Kapital und Rohstoffe fließen dorthin, wo es sich lohnt.</td><td>Bauern pflanzen mehr Kakao.</td></tr>" +
          "<tr><td><strong>Ausgleichsfunktion</strong></td><td>Der Gleichgewichtspreis gleicht Angebot und Nachfrage aus.</td><td>Bei 1,50 € werden alle Waffeln verkauft.</td></tr>" +
          "<tr><td><strong>Auslesefunktion</strong></td><td>Anbieter mit zu hohen Kosten und Käufer mit zu wenig Zahlungsbereitschaft kommen nicht zum Zug.</td><td>Milchbauern geben wegen niedriger Preise auf.</td></tr>" +
          "</tbody></table></div>" },
        { titel: "Wer macht den Preis? Marktformen", html:
          '<div class="tabelle"><table><thead><tr><th>Marktform</th><th>Anbieter</th><th>Einfluss auf den Preis</th><th>Beispiel</th></tr></thead><tbody>' +
          "<tr><td><strong>Polypol</strong></td><td>viele</td><td>gering; der Preis entsteht aus Angebot und Nachfrage</td><td>Friseure, Wochenmarkt</td></tr>" +
          "<tr><td><strong>Oligopol</strong></td><td>wenige</td><td>groß; die Anbieter beobachten sich und reagieren aufeinander</td><td>Tankstellen, Autohersteller</td></tr>" +
          "<tr><td><strong>Monopol</strong></td><td>einer</td><td>sehr groß; der Anbieter bestimmt den Preis weitgehend</td><td>örtlicher Wasserversorger, Schienennetz</td></tr>" +
          "</tbody></table></div>" +
          '<div class="merk"><div class="t">Merke</div>Je weniger Anbieter es gibt, desto mehr Macht haben sie über den Preis. Für Verbraucher ist Wettbewerb zwischen vielen Anbietern meist besser.</div>' },
        { titel: "Modell und Wirklichkeit", html:
          "<p>Das Modell von Angebot und Nachfrage geht von einem <mark>vollkommenen Markt</mark> aus: Alle Güter sind gleich, alle kennen alle Preise (Markttransparenz), es gibt viele Anbieter und Nachfrager, alle reagieren sofort und niemand greift von außen ein.</p>" +
          "<p>In der Wirklichkeit ist das oft anders:</p><ul>" +
          "<li><strong>Marken und Gewohnheiten:</strong> Viele kaufen ihre gewohnte Marke, auch wenn das gleiche Produkt günstiger zu haben ist.</li>" +
          "<li><strong>Lockangebote:</strong> Supermärkte verkaufen Butter manchmal besonders billig, um Kunden in den Laden zu locken.</li>" +
          "<li><strong>Dynamische Preise:</strong> Online-Preise können sich je nach Zeitpunkt, Gerät oder Suchverlauf ändern. Das erschwert den Vergleich.</li>" +
          "<li><strong>Eingriffe des Staates:</strong> Seit dem 1. April 2026 dürfen Tankstellen ihre Preise nur noch einmal am Tag um 12 Uhr erhöhen. Das soll für mehr Transparenz sorgen.</li></ul>" +
          '<div class="merk"><div class="t">Merke</div>Ein Modell vereinfacht die Wirklichkeit wie eine Landkarte. Das Marktmodell erklärt gut, <strong>in welche Richtung</strong> sich Preise bewegen. Den genauen Preis kann es nicht vorhersagen, weil Marktmacht, Marken, Gewohnheiten und Regeln mitwirken.</div>' },
        { titel: "Märkte im Wirtschaftskreislauf", html:
          '<p><img src="bilder/kreislauf.svg" alt="Einfacher Wirtschaftskreislauf zwischen Haushalten und Unternehmen mit Arbeitsmarkt und Konsumgütermarkt" style="width:100%;max-width:520px;display:block;margin:0 auto"></p>' +
          "<p>Haushalte bieten auf dem <strong>Arbeitsmarkt</strong> ihre Arbeitskraft an und bekommen dafür Lohn. Mit dem Lohn fragen sie auf dem <strong>Konsumgütermarkt</strong> Güter nach. Haushalte sind also gleichzeitig Anbieter und Nachfrager. Dem Güterstrom (schwarz) fließt immer ein Geldstrom (blau) entgegen.</p>" }
      ],
      uebungen: [
        { id: "b4-pf", typ: "zuordnen", titel: "4.1 Welche Preisfunktion?", anleitung: "Ordne jedes Beispiel der passenden Funktion des Preises zu.",
          kategorien: ["Signal", "Lenkung", "Ausgleich", "Auslese"],
          items: [
            ["Der Spritpreis steigt stark. Alle merken: Öl ist knapp.", 0], ["Wegen hoher Kakaopreise legen Bauern neue Plantagen an.", 1],
            ["Bei 1,50 € ist der Waffelstand genau leer, als das Fest endet.", 2], ["Ein Milchhof mit hohen Kosten muss aufgeben.", 3],
            ["Wer höchstens 1 € zahlen will, bekommt keine Waffel.", 3], ["Weil sich Solaranlagen lohnen, gründen viele Handwerker Solarfirmen.", 1],
            ["Leere Regale und steigende Preise zeigen: Dieses Spielzeug ist der Hit.", 0], ["Nach einigen Runden passen Angebot und Nachfrage im Marktspiel zusammen.", 2]
          ] },
        { id: "b4-mf", typ: "zuordnen", titel: "4.2 Polypol, Oligopol oder Monopol?",
          kategorien: ["Polypol", "Oligopol", "Monopol"],
          items: [
            ["Viele Friseure in einer Stadt", 0], ["Wenige große Mineralölkonzerne mit Tankstellen", 1], ["Der einzige Wasserversorger in einer Gemeinde", 2],
            ["Obst- und Gemüsestände auf dem Wochenmarkt", 0], ["Wenige große Hersteller von Smartphone-Betriebssystemen", 1], ["Ein einziges Unternehmen besitzt das gesamte Schienennetz", 2],
            ["Hunderte Online-Händler für Handyhüllen", 0]
          ] },
        { id: "b4-mc", typ: "mc", titel: "4.3 Quiz: Modell und Kreislauf", fragen: [
            { f: "Was bedeutet „Markttransparenz“?", a: ["Alle kennen alle Preise und Angebote", "Alle Waren liegen in Glasvitrinen", "Der Staat legt alle Preise fest", "Es gibt nur einen Anbieter"], k: 0, e: "Transparent heißt durchschaubar: Käufer und Verkäufer haben den vollen Überblick." },
            { f: "Welche Annahme des Marktmodells wird durch Markentreue verletzt?", a: ["Alle Güter sind gleichartig, niemand hat Vorlieben", "Es gibt viele Anbieter", "Niemand greift von außen ein", "Alle reagieren sofort"], k: 0, e: "Wer immer dieselbe Marke kauft, obwohl ein gleiches Produkt günstiger ist, verhält sich nicht wie im Modell." },
            { f: "Was soll die 12-Uhr-Regel für Tankstellen bewirken?", a: ["Mehr Markttransparenz für Autofahrer", "Höhere Gewinne für Tankstellen", "Ein Verbot von Preissenkungen", "Einen festen Spritpreis"], k: 0, e: "Erhöhungen sind nur einmal täglich erlaubt, Senkungen jederzeit. So lassen sich Preise besser vergleichen." },
            { f: "Was ist die beste Beurteilung des Marktmodells?", a: ["Es erklärt die Richtung von Preisänderungen gut, sagt aber den genauen Preis nicht vorher", "Es erklärt jeden Preis exakt", "Es ist völlig nutzlos", "Es gilt nur für Waffeln"], k: 0, e: "Modelle vereinfachen. Sie sind nützlich, haben aber Grenzen." },
            { f: "Auf welchem Markt bieten Haushalte etwas an?", a: ["Arbeitsmarkt", "Konsumgütermarkt", "Immobilienmarkt als Mieter", "Auf keinem Markt"], k: 0, e: "Haushalte bieten ihre Arbeitskraft an und erhalten dafür Lohn." },
            { f: "Was fließt im Wirtschaftskreislauf von den Haushalten zu den Unternehmen?", a: ["Arbeitskraft und Konsumausgaben", "Lohn und Konsumgüter", "Nur Steuern", "Nur Waren"], k: 0, e: "Arbeitskraft (Güterstrom) und Konsumausgaben (Geldstrom) fließen zu den Unternehmen." }
          ] }
      ]
    },

    /* ================= ABSCHLUSSTEST ================= */
    {
      id: "test", kurz: "★ Abschlusstest",
      titel: "Abschlusstest: Märkte und Preise",
      untertitel: "Gemischte Aufgaben aus allen vier Bausteinen",
      lernen: [
        { html: "<p>Hier prüfst du, was du aus der Einheit mitnimmst. Die Aufgaben sind aufgebaut wie in einer Klassenarbeit: <strong>Grundwissen</strong>, <strong>Anwenden</strong> und <strong>Beurteilen</strong>. Schaffst du überall mindestens 80 %, bist du gut vorbereitet.</p>" }
      ],
      uebungen: [
        { id: "t-mc", typ: "mc", titel: "A Grundwissen", fragen: [
            { f: "Wo bildet sich der Preis eines Gutes?", a: ["Auf dem Markt, wo Angebot und Nachfrage zusammentreffen", "Im Rathaus", "Beim Statistischen Bundesamt", "Bei der Bank"], k: 0 },
            { f: "Welcher Satz beschreibt die Nachfrage richtig?", a: ["Je höher der Preis, desto geringer die nachgefragte Menge", "Je höher der Preis, desto größer die nachgefragte Menge", "Die Nachfrage hängt nie vom Preis ab", "Die Nachfrage bestimmt der Staat"], k: 0 },
            { f: "Was liegt im Schnittpunkt von Angebots- und Nachfragekurve?", a: ["Der Gleichgewichtspreis", "Der Höchstpreis", "Der Angebotsüberhang", "Der Mindestlohn"], k: 0 },
            { f: "Welche Marktform hat viele Anbieter?", a: ["Polypol", "Oligopol", "Monopol"], k: 0 },
            { f: "Welche Aufgabe von Märkten bedeutet, dass Anbieter und Nachfrager sich finden?", a: ["Zusammenführen", "Auslese", "Versorgung", "Lenkung"], k: 0 },
            { f: "Was nennt man die Situation „Preis zu hoch, Ware bleibt liegen“?", a: ["Angebotsüberhang", "Nachfrageüberhang", "Gleichgewicht", "Monopol"], k: 0 },
            { f: "Es gibt einen Angebotsüberhang. Was passiert nach dem Marktmechanismus?", a: ["Der Preis sinkt, bis Angebot und Nachfrage gleich sind", "Der Preis steigt, bis alle Waren weg sind", "Der Staat legt einen neuen Preis fest", "Nichts, der Preis bleibt gleich"], k: 0 }
          ] },
        { id: "t-anw", typ: "zuordnen", titel: "B Anwenden: Was passiert mit dem Preis?", anleitung: "Entscheide für jeden Fall.",
          kategorien: ["Preis steigt", "Preis sinkt"],
          items: [
            ["Ein Sturm zerstört große Teile der Orangenernte.", 0], ["Ein neues Werk produziert doppelt so viele Fahrradreifen.", 1],
            ["Eine beliebte Band macht Werbung für eine Sneaker-Marke.", 0], ["Im Sommer will kaum jemand Winterjacken kaufen.", 1],
            ["Strom und Gas für Bäckereien werden viel teurer (Preis für Brötchen).", 0], ["Viele Familien sparen und kaufen weniger Schokolade.", 1]
          ] },
        { id: "t-dg", typ: "diagramm", titel: "B Anwenden: Der Smoothie-Stand",
          anleitung: "Die SV verkauft beim Sportfest Smoothies. Zeichne Angebots- und Nachfragekurve und markiere das Gleichgewicht.",
          material: '<div class="tabelle"><table><thead><tr><th>Preis pro Becher</th><th>1 €</th><th>2 €</th><th>3 €</th><th>4 €</th><th>5 €</th></tr></thead><tbody><tr><td>Angebot (Becher)</td><td>10</td><td>30</td><td>50</td><td>60</td><td>70</td></tr><tr><td>Nachfrage (Becher)</td><td>110</td><td>80</td><td>50</td><td>30</td><td>20</td></tr></tbody></table></div>',
          x: { titel: "Menge (Becher)", werte: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120] },
          y: { titel: "Preis (€)", werte: [0, 1, 2, 3, 4, 5, 6] },
          kurven: [
            { name: "Angebot", farbe: "#2f6e3a", punkte: [[10, 1], [30, 2], [50, 3], [60, 4], [70, 5]] },
            { name: "Nachfrage", farbe: "#1f4e85", punkte: [[110, 1], [80, 2], [50, 3], [30, 4], [20, 5]] }
          ],
          schnitt: [50, 3],
          erklaerung: "Gleichgewichtspreis 3 €, Gleichgewichtsmenge 50 Becher." },
        { id: "t-mod", typ: "zuordnen", titel: "C Beurteilen: Stimmt das Modell?", anleitung: "Spricht die Aussage dafür, dass das Marktmodell die Wirklichkeit gut erklärt, oder zeigt sie eine Grenze des Modells?",
          kategorien: ["Modell erklärt gut", "Grenze des Modells"],
          items: [
            ["Nach einer schlechten Kakaoernte stieg der Kakaopreis stark.", 0], ["Viele Kunden kaufen immer dieselbe Marke, obwohl andere günstiger sind.", 1],
            ["Im Marktspiel pendelten sich die Preise nahe beim Gleichgewicht ein.", 0], ["Wenige Konzerne bestimmen die Spritpreise mit.", 1],
            ["Als mehr Milch erzeugt wurde, sank der Butterpreis.", 0], ["Online-Shops zeigen nicht allen Kunden denselben Preis.", 1]
          ] }
      ],
      danach: [
        { titel: "C Beurteilen: Schreibe deine Stellungnahme", html:
          "<p><strong>Aufgabe:</strong> „Das Modell von Angebot und Nachfrage erklärt, wie Preise in der Wirklichkeit entstehen.“ <strong>Beurteile</strong> diese Aussage.</p>" +
          '<div class="merk"><div class="t">So baust du eine Stellungnahme auf</div><ol style="margin:0;padding-left:1.2em"><li><strong>Einleitung:</strong> Was sagt das Modell?</li><li><strong>Pro:</strong> Wo erklärt das Modell Preise gut? Nenne ein Beispiel (z. B. Butter, Kakao, Marktspiel).</li><li><strong>Contra:</strong> Wo stößt es an Grenzen? Nenne ein Beispiel (z. B. Marken, Oligopol, dynamische Preise).</li><li><strong>Fazit:</strong> Dein eigenes, begründetes Urteil.</li></ol></div>' +
          '<p class="hinweis">Satzanfänge: Einerseits zeigt das Modell, dass … · Zum Beispiel … · Andererseits … · Insgesamt bin ich der Meinung, dass …, weil …</p>',
          notiz: "t-stellung" }
      ]
    }
  ],

  glossar: [
    ["Markt", "Jeder Ort, an dem Angebot und Nachfrage zusammentreffen und sich ein Preis bildet. Kann real oder virtuell sein."],
    ["Anbieter", "Wer ein Gut verkaufen möchte (Verkäufer)."],
    ["Nachfrager", "Wer ein Gut kaufen möchte (Käufer)."],
    ["Konsumgütermarkt", "Markt für Waren und Dienstleistungen für den privaten Verbrauch."],
    ["Arbeitsmarkt", "Markt, auf dem Arbeitskraft gegen Lohn angeboten und nachgefragt wird."],
    ["Immobilienmarkt", "Markt für Wohnungen, Häuser und Grundstücke."],
    ["Kapitalmarkt", "Markt für Geld, Kredite und Aktien."],
    ["Arbeitsteilung", "Menschen spezialisieren sich auf bestimmte Tätigkeiten und tauschen ihre Güter über Märkte."],
    ["Nachfrage", "Menge eines Gutes, die Käufer zu einem bestimmten Preis kaufen wollen. Je höher der Preis, desto geringer die Menge."],
    ["Angebot", "Menge eines Gutes, die Verkäufer zu einem bestimmten Preis verkaufen wollen. Je höher der Preis, desto größer die Menge."],
    ["Gleichgewichtspreis", "Preis im Schnittpunkt von Angebots- und Nachfragekurve. Angebotene und nachgefragte Menge sind gleich."],
    ["Angebotsüberhang", "Der Preis ist zu hoch, es wird mehr angeboten als nachgefragt. Der Preis sinkt."],
    ["Nachfrageüberhang", "Der Preis ist zu niedrig, es wird mehr nachgefragt als angeboten. Der Preis steigt."],
    ["Marktmechanismus", "Ausgleich von Angebot und Nachfrage über den Preis: Überhänge lassen den Preis steigen oder sinken, bis das Gleichgewicht erreicht ist (auch Preismechanismus)."],
    ["Signalfunktion", "Der Preis zeigt an, wie knapp ein Gut ist."],
    ["Lenkungsfunktion", "Preise lenken Arbeit, Kapital und Rohstoffe dorthin, wo sich die Herstellung lohnt."],
    ["Ausgleichsfunktion", "Der Gleichgewichtspreis gleicht Angebot und Nachfrage aus, der Markt wird geräumt."],
    ["Auslesefunktion", "Anbieter mit zu hohen Kosten und Käufer mit zu geringer Zahlungsbereitschaft kommen nicht zum Zug."],
    ["Polypol", "Marktform mit vielen Anbietern; der einzelne Anbieter hat kaum Einfluss auf den Preis."],
    ["Oligopol", "Marktform mit wenigen Anbietern; sie beobachten sich und beeinflussen den Preis."],
    ["Monopol", "Marktform mit nur einem Anbieter; er bestimmt den Preis weitgehend."],
    ["Vollkommener Markt", "Modellannahme: gleiche Güter, volle Markttransparenz, viele Anbieter und Nachfrager, sofortige Reaktion, keine Eingriffe."],
    ["Markttransparenz", "Alle Marktteilnehmer kennen alle Preise und Angebote."],
    ["Dynamische Preise", "Preise, die sich je nach Zeitpunkt, Nachfrage oder Kundendaten schnell ändern, vor allem online."],
    ["Wirtschaftskreislauf", "Modell der Geld- und Güterströme zwischen Haushalten und Unternehmen (einfacher Kreislauf)."]
  ]
};
