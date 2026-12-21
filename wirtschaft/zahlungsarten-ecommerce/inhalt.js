/* Inhalt: Zahlungsarten und E-Commerce – Wirtschaft Jg. 9 (Realschulzweig)
   Passend zur UE mit 4 Stundendateien (2 Doppelstunden). Bausteine 1 und 2 wiederholen die bereits
   unterrichteten Vertragsthemen. Rechtsstand: Dezember 2026, vor dem Einsatz prüfen. */
window.LP = {
  id: "wirtschaft-zahlungsarten-ecommerce-9",
  kuerzel: "ZE9",
  fach: "Wirtschaft",
  farbe: "#2f6e3a",
  farbeHell: "#e6f1e7",
  titel: "Verträge, Zahlungsarten und E-Commerce",
  einleitung:
    "<p>Ab wann darfst du allein einen Vertrag abschließen? Was tun, wenn die neuen Kopfhörer kaputt sind? Wie bezahlst du am sichersten, und woran erkennst du einen Fake-Shop? Hier wiederholst du die Vertragsthemen aus dem Unterricht und lernst alles rund ums Bezahlen und Online-Shopping.</p>" +
    "<p><strong>So gehst du vor:</strong> Lies in jedem Baustein zuerst die Infos, dann löse die Übungen. Du kannst jede Übung so oft wiederholen, wie du willst. Gespeichert wird dein bestes Ergebnis. Wenn du alle Übungen eines Bausteins erledigt hast, bekommst du ein Infoblatt. Am Ende prüfst du mit dem Abschlusstest, ob du für die Klassenarbeit fit bist.</p>",

  bausteine: [
    /* ================= BAUSTEIN 1 ================= */
    {
      id: "b1", infoblatt: "infoblatt/Infoblatt_B1_Vertraege_Geschaeftsfaehigkeit.pdf", kurz: "1 Verträge",
      titel: "Baustein 1: Verträge und Geschäftsfähigkeit",
      untertitel: "Wiederholung · Wie ein Vertrag entsteht · Vertragsarten · Wer darf was?",
      lernen: [
        { titel: "Wie ein Vertrag entsteht", html:
          "<p>Ein Vertrag entsteht durch <strong>zwei übereinstimmende Willenserklärungen</strong>: den <mark>Antrag</mark> (Angebot) und die <mark>Annahme</mark>. Das kann schriftlich, mündlich, per Klick oder sogar durch schlüssiges Handeln geschehen (Ware aufs Band legen und bezahlen).</p>" +
          "<p>Beim <strong>Kaufvertrag</strong> hat jede Seite Pflichten:</p>" +
          '<div class="tabelle"><table><thead><tr><th>Verkäufer muss …</th><th>Käufer muss …</th></tr></thead><tbody>' +
          "<tr><td>die Ware <strong>mangelfrei</strong> und rechtzeitig übergeben</td><td>den <strong>Kaufpreis</strong> rechtzeitig bezahlen</td></tr>" +
          "<tr><td>das <strong>Eigentum</strong> an der Ware übertragen</td><td>die Ware <strong>annehmen</strong></td></tr>" +
          "</tbody></table></div>" +
          '<div class="merk"><div class="t">Merke</div>Ein Schaufenster, ein Katalog oder ein Online-Shop ist noch <strong>kein Antrag</strong>, sondern nur eine Aufforderung an dich, selbst einen Antrag zu machen (z. B. mit dem Klick auf „Jetzt kaufen“).</div>' },
        { titel: "Vertragsarten", html:
          '<div class="tabelle"><table><thead><tr><th>Vertrag</th><th>Worum geht es?</th><th>Beispiel</th></tr></thead><tbody>' +
          "<tr><td><strong>Kaufvertrag</strong></td><td>Ware gegen Geld, Eigentum wechselt</td><td>Sneaker kaufen</td></tr>" +
          "<tr><td><strong>Mietvertrag</strong></td><td>Sache gegen Geld auf Zeit nutzen</td><td>Wohnung, E-Scooter</td></tr>" +
          "<tr><td><strong>Leasingvertrag</strong></td><td>wie Miete, meist für Autos oder Geräte, oft mit Kaufoption</td><td>Firmenwagen</td></tr>" +
          "<tr><td><strong>Arbeitsvertrag</strong></td><td>Arbeit gegen Lohn</td><td>Minijob, Ausbildung</td></tr>" +
          "<tr><td><strong>Werkvertrag</strong></td><td>ein bestimmtes Ergebnis wird geschuldet</td><td>Fahrradreparatur</td></tr>" +
          "<tr><td><strong>Darlehensvertrag</strong></td><td>Geld leihen, später mit Zinsen zurückzahlen</td><td>Kredit, Ratenkauf</td></tr>" +
          "</tbody></table></div>" },
        { titel: "Geschäftsfähigkeit", html:
          "<p>Geschäftsfähig ist, wer selbst wirksam Verträge abschließen kann. Das hängt vom Alter ab:</p>" +
          '<div class="tabelle"><table><thead><tr><th>Alter</th><th>Stufe</th><th>Was gilt?</th></tr></thead><tbody>' +
          "<tr><td>0 bis 6 Jahre</td><td><strong>geschäftsunfähig</strong></td><td>Verträge sind <strong>nichtig</strong> (ungültig).</td></tr>" +
          "<tr><td>7 bis 17 Jahre</td><td><strong>beschränkt geschäftsfähig</strong></td><td>Verträge brauchen die <strong>Einwilligung</strong> (vorher) oder <strong>Genehmigung</strong> (nachher) der Eltern. Bis dahin sind sie <strong>schwebend unwirksam</strong>.</td></tr>" +
          "<tr><td>ab 18 Jahren</td><td><strong>voll geschäftsfähig</strong></td><td>Man kann alle Verträge allein abschließen und haftet selbst.</td></tr>" +
          "</tbody></table></div>" +
          '<div class="merk"><div class="t">Ausnahmen für 7- bis 17-Jährige</div><strong>Taschengeldparagraf (§ 110 BGB):</strong> Ein Vertrag ist wirksam, wenn du ihn <strong>sofort und vollständig</strong> mit Geld bezahlst, das dir dafür oder zur freien Verfügung überlassen wurde. Ratenkäufe und Abos fallen nicht darunter.<br><strong>Nur rechtlicher Vorteil:</strong> Ein Geschenk ohne Pflichten darfst du allein annehmen.</div>' }
      ],
      uebungen: [
        { id: "b1-mc", typ: "mc", titel: "1.1 Quiz: Grundwissen Verträge", anleitung: "Wähle jeweils die richtige Antwort und klicke dann auf „Prüfen“.",
          fragen: [
            { f: "Wodurch entsteht ein Vertrag?", a: ["Durch zwei übereinstimmende Willenserklärungen: Antrag und Annahme", "Nur durch eine Unterschrift auf Papier", "Wenn der Verkäufer die Ware ins Schaufenster stellt", "Erst wenn die Ware bezahlt ist"], k: 0, e: "Antrag und Annahme genügen. Eine Unterschrift ist nur bei manchen Verträgen nötig." },
            { f: "Welche Pflicht hat der Käufer aus dem Kaufvertrag?", a: ["Den Kaufpreis bezahlen und die Ware annehmen", "Die Ware mangelfrei übergeben", "Das Eigentum übertragen", "Eine Garantie geben"], k: 0 },
            { f: "Lisa (12) kauft ohne Wissen ihrer Eltern ein Handy für 300 € auf Raten. Der Vertrag ist …", a: ["schwebend unwirksam, bis die Eltern ihn genehmigen oder ablehnen", "voll gültig", "von Anfang an nichtig", "gültig, weil sie über 7 ist"], k: 0, e: "Lisa ist beschränkt geschäftsfähig. Ein Ratenkauf fällt nicht unter den Taschengeldparagrafen." },
            { f: "Was ist ein Werkvertrag?", a: ["Ein Vertrag, bei dem ein bestimmtes Ergebnis geschuldet wird, z. B. eine Reparatur", "Ein Vertrag über Arbeit gegen Lohn auf Dauer", "Ein Vertrag über das Mieten eines Werkzeugs", "Ein Kaufvertrag in einer Fabrik"], k: 0 },
            { f: "Ab welchem Alter ist man voll geschäftsfähig?", a: ["18 Jahre", "16 Jahre", "14 Jahre", "21 Jahre"], k: 0 }
          ] },
        { id: "b1-zu", typ: "zuordnen", titel: "1.2 Gültig oder nicht?", anleitung: "Entscheide für jeden Fall, ob der Vertrag wirksam ist.",
          kategorien: ["wirksam", "schwebend unwirksam", "nichtig"],
          items: [
            ["Ben (15) kauft von seinem Taschengeld ein Buch für 12 € und bezahlt sofort.", 0],
            ["Emma (6) kauft am Kiosk eine Zeitschrift für 5 €.", 2],
            ["Noah (16) schließt ohne Wissen der Eltern einen Handyvertrag ab.", 1],
            ["Mila (17) bekommt von ihrer Tante ein Fahrrad geschenkt.", 0],
            ["Tim (14) bestellt online Kopfhörer für 150 € auf Rechnung, die Eltern wissen nichts.", 1],
            ["Sara (18) kauft ein gebrauchtes Auto.", 0],
            ["Leon (13) kauft mit Erlaubnis seiner Eltern ein Skateboard für 90 €.", 0]
          ] },
        { id: "b1-lt", typ: "luecke", titel: "1.3 Lückentext: Vertragsarten", anleitung: "Wähle in jeder Lücke das passende Wort.",
          text: "Wer eine Wohnung gegen Geld nutzt, schließt einen [[Mietvertrag|Kaufvertrag|Werkvertrag]].\nWer in der Werkstatt sein Fahrrad reparieren lässt, schließt einen [[Werkvertrag|Mietvertrag|Arbeitsvertrag]].\nWer einen Minijob annimmt, schließt einen [[Arbeitsvertrag|Leasingvertrag|Darlehensvertrag]].\nWer bei der Bank Geld leiht, schließt einen [[Darlehensvertrag|Kaufvertrag|Mietvertrag]].\nWer eine Jacke im Laden bezahlt und mitnimmt, schließt einen [[Kaufvertrag|Werkvertrag|Mietvertrag]]." }
      ]
    },

    /* ================= BAUSTEIN 2 ================= */
    {
      id: "b2", infoblatt: "infoblatt/Infoblatt_B2_Maengel_Gewaehrleistung_Garantie.pdf", kurz: "2 Mängel",
      titel: "Baustein 2: Mängel, Gewährleistung und Garantie",
      untertitel: "Wiederholung · Schlechtleistung · Rechte des Käufers · Garantie und Kulanz",
      lernen: [
        { titel: "Wenn die Ware nicht in Ordnung ist", html:
          "<p>Liefert der Verkäufer eine Ware mit Mangel, spricht man von <mark>Schlechtleistung</mark> (mangelhafte Lieferung). Mängel können sein:</p>" +
          '<div class="tabelle"><table><thead><tr><th>Mangel</th><th>Beispiel</th></tr></thead><tbody>' +
          "<tr><td>Ware ist beschädigt oder funktioniert nicht</td><td>Der Kopfhörer rauscht auf einer Seite.</td></tr>" +
          "<tr><td>falsche Ware</td><td>Statt schwarzer kommen weiße Sneaker.</td></tr>" +
          "<tr><td>falsche Menge</td><td>Bestellt 3 Trikots, geliefert 2.</td></tr>" +
          "<tr><td>fehlerhafte Montage oder Anleitung</td><td>Der Schrank wackelt, weil falsch aufgebaut.</td></tr>" +
          "<tr><td>Werbeaussage stimmt nicht</td><td>Akku hält 4 statt der versprochenen 20 Stunden.</td></tr>" +
          "</tbody></table></div>" },
        { titel: "Rechte des Käufers", html:
          "<p>Der Käufer hat bei einem Mangel Rechte aus der <mark>gesetzlichen Gewährleistung</mark>. Sie gilt <strong>2 Jahre</strong> ab Übergabe gegenüber dem <strong>Verkäufer</strong> (nicht dem Hersteller).</p>" +
          '<div class="merk"><div class="t">Merke: die Reihenfolge</div><strong>1. Nacherfüllung</strong> (zuerst!): Der Käufer wählt <strong>Reparatur</strong> oder <strong>Ersatzlieferung</strong>.<br><strong>2.</strong> Klappt das nicht: <strong>Rücktritt</strong> (Geld zurück) oder <strong>Minderung</strong> (Preisnachlass), bei Schaden zusätzlich <strong>Schadensersatz</strong>.</div>' +
          "<p>Im <strong>ersten Jahr</strong> nach dem Kauf wird vermutet, dass der Mangel schon beim Kauf da war. Danach muss der Käufer das beweisen.</p>" },
        { titel: "Garantie und Kulanz", html:
          '<div class="tabelle"><table><thead><tr><th></th><th>Gewährleistung</th><th>Garantie</th><th>Kulanz</th></tr></thead><tbody>' +
          "<tr><td><strong>Pflicht?</strong></td><td>ja, gesetzlich</td><td>nein, freiwillig</td><td>nein, freiwillig</td></tr>" +
          "<tr><td><strong>Wer?</strong></td><td>Verkäufer</td><td>meist Hersteller</td><td>Verkäufer</td></tr>" +
          "<tr><td><strong>Wie lange?</strong></td><td>2 Jahre</td><td>wie versprochen, z. B. 3 Jahre</td><td>kein Anspruch</td></tr>" +
          "<tr><td><strong>Beispiel</strong></td><td>Display defekt nach 5 Monaten</td><td>„5 Jahre Garantie auf den Motor“</td><td>Umtausch, weil die Farbe nicht gefällt</td></tr>" +
          "</tbody></table></div>" }
      ],
      uebungen: [
        { id: "b2-mc", typ: "mc", titel: "2.1 Quiz: Rechte bei Mängeln", fragen: [
            { f: "Was muss der Käufer bei einem Mangel zuerst verlangen?", a: ["Nacherfüllung: Reparatur oder neue Ware", "Sofort das Geld zurück", "Schadensersatz", "Einen Gutschein"], k: 0, e: "Der Verkäufer bekommt zuerst die Chance, den Mangel zu beheben." },
            { f: "Wie lange gilt die gesetzliche Gewährleistung bei neuer Ware?", a: ["2 Jahre", "6 Monate", "1 Jahr", "5 Jahre"], k: 0 },
            { f: "Gegen wen richtet sich die Gewährleistung?", a: ["Gegen den Verkäufer", "Gegen den Hersteller", "Gegen die Verbraucherzentrale", "Gegen den Paketdienst"], k: 0 },
            { f: "Was ist eine Garantie?", a: ["Ein freiwilliges Versprechen, meist vom Hersteller", "Eine gesetzliche Pflicht des Verkäufers", "Ein Preisnachlass", "Das Recht, ohne Grund zurückzugeben"], k: 0 },
            { f: "Was bedeutet Minderung?", a: ["Der Käufer behält die Ware und zahlt weniger", "Der Käufer gibt die Ware zurück", "Die Ware wird repariert", "Der Verkäufer erhöht den Preis"], k: 0 }
          ] },
        { id: "b2-zu", typ: "zuordnen", titel: "2.2 Gewährleistung, Garantie oder Kulanz?", anleitung: "Welche Regel hilft in diesem Fall?",
          kategorien: ["Gewährleistung", "Garantie", "Kulanz"],
          items: [
            ["Nach 8 Monaten geht das Handy-Display von selbst kaputt.", 0],
            ["Der Hersteller verspricht 5 Jahre auf den E-Bike-Motor; nach 3 Jahren ist er defekt.", 1],
            ["Die Jacke passt, gefällt aber nicht mehr. Der Laden tauscht trotzdem um.", 2],
            ["Die gelieferte Kaffeemaschine hat einen Riss im Gehäuse.", 0],
            ["Statt 4 Stühlen werden nur 3 geliefert.", 0],
            ["Nach 26 Monaten ist der Akku schwach. Das Geschäft gibt freiwillig 20 % Rabatt auf einen neuen.", 2]
          ] },
        { id: "b2-lt", typ: "luecke", titel: "2.3 Lückentext: Reklamation",
          text: "Jana kauft einen Laptop. Nach drei Monaten funktioniert die Tastatur nicht mehr. Das ist ein [[Mangel|Widerruf|Rücktritt]].\nSie wendet sich an den [[Verkäufer|Hersteller|Paketdienst]].\nZuerst verlangt sie [[Nacherfüllung|Schadensersatz|Minderung]], also Reparatur oder einen neuen Laptop.\nDie Reparatur klappt zweimal nicht. Jetzt kann sie vom Vertrag [[zurücktreten|weglaufen|abweichen]] und bekommt ihr Geld zurück.\nWeil der Mangel im ersten Jahr auftrat, muss sie nicht [[beweisen|bezahlen|verschweigen]], dass er schon beim Kauf da war." }
      ]
    },

    /* ================= BAUSTEIN 3 ================= */
    {
      id: "b3", infoblatt: "infoblatt/Infoblatt_B3_Zahlungsarten.pdf", kurz: "3 Zahlungsarten",
      titel: "Baustein 3: Zahlungsarten",
      untertitel: "Bar, halbbar, unbar · Girokonto · Überweisung, Lastschrift, Karte und Handy",
      lernen: [
        { titel: "Bar, halbbar, unbar", html:
          '<div class="tabelle"><table><thead><tr><th>Form</th><th>Was passiert?</th><th>Beispiel</th></tr></thead><tbody>' +
          "<tr><td><strong>Barzahlung</strong></td><td>Scheine und Münzen gehen von Hand zu Hand. Niemand braucht ein Konto.</td><td>Kiosk, Flohmarkt</td></tr>" +
          "<tr><td><strong>Halbbare Zahlung</strong></td><td>Nur eine Seite hat ein Konto, die andere zahlt bar ein oder hebt bar ab.</td><td>Bareinzahlung am Bankschalter, Geldautomat</td></tr>" +
          "<tr><td><strong>Unbare Zahlung</strong></td><td>Geld wird nur von Konto zu Konto gebucht. Beide brauchen ein Konto.</td><td>Überweisung, Karte, Handy</td></tr>" +
          "</tbody></table></div>" },
        { titel: "Das Girokonto", html:
          "<p>Für unbare Zahlungen brauchst du ein <mark>Girokonto</mark>. Jedes Konto hat eine <strong>IBAN</strong>, in Deutschland 22 Zeichen, beginnend mit DE.</p>" +
          "<ul><li>Unter 18 braucht man für ein Konto die Zustimmung <strong>aller Erziehungsberechtigten</strong>.</li>" +
          "<li>Unter 18 darf das Konto <strong>nicht ins Minus</strong> gehen (kein Dispokredit).</li>" +
          "<li>Für Schüler und Azubis ist es oft kostenlos.</li>" +
          "<li>Jeder hat ein Recht auf ein <strong>Basiskonto</strong>.</li>" +
          "<li>Den <strong>Kontoauszug</strong> regelmäßig prüfen, z. B. in der Banking-App.</li></ul>" },
        { titel: "Fünf Wege, unbar zu bezahlen", html:
          '<div class="tabelle"><table><thead><tr><th>Zahlungsart</th><th>So funktioniert es</th><th>Passt für …</th></tr></thead><tbody>' +
          "<tr><td><strong>Überweisung</strong></td><td>Du schickst einmalig Geld an eine IBAN. Die Bank prüft, ob Name und IBAN zusammenpassen. Eine Echtzeitüberweisung ist in Sekunden da.</td><td>Rechnung</td></tr>" +
          "<tr><td><strong>Dauerauftrag</strong></td><td>gleicher Betrag, gleicher Empfänger, gleicher Termin, automatisch</td><td>Miete, Vereinsbeitrag</td></tr>" +
          "<tr><td><strong>Lastschrift</strong></td><td>Der Empfänger zieht mit deiner Erlaubnis (SEPA-Mandat) ein. Der Betrag darf schwanken. Rückgabe innerhalb von 8 Wochen möglich.</td><td>Handy-, Stromrechnung</td></tr>" +
          "<tr><td><strong>Debitkarte</strong></td><td>Girocard oder Visa/Mastercard Debit: Abbuchung sofort vom Girokonto</td><td>Einkauf im Laden</td></tr>" +
          "<tr><td><strong>Kreditkarte</strong></td><td>Umsätze werden gesammelt und einmal im Monat abgebucht. Wer nicht ausgleicht, zahlt hohe Zinsen.</td><td>Reisen, Hotel</td></tr>" +
          "<tr><td><strong>Mobil bezahlen</strong></td><td>Handy oder Smartwatch mit hinterlegter Karte an die Kasse halten</td><td>schnelle Einkäufe</td></tr>" +
          "</tbody></table></div>" +
          '<div class="merk"><div class="t">Merke</div>Bei Überweisung und Dauerauftrag <strong>schickst</strong> du Geld. Bei der Lastschrift <strong>holt</strong> der Empfänger es. Beim bargeldlosen Bezahlen verliert man leicht den Überblick: Kontostand regelmäßig prüfen!</div>' }
      ],
      uebungen: [
        { id: "b3-zu1", typ: "zuordnen", titel: "3.1 Bar, halbbar oder unbar?", anleitung: "Ordne jede Zahlung der richtigen Form zu.",
          kategorien: ["bar", "halbbar", "unbar"],
          items: [
            ["Du kaufst am Kiosk ein Eis mit einer 2-€-Münze.", 0], ["Opa zahlt am Bankschalter 50 € auf dein Konto ein.", 1],
            ["Deine Mutter überweist die Klassenfahrt.", 2], ["Du hebst am Automaten 20 € von deinem Konto ab.", 1],
            ["Du zahlst im Supermarkt mit dem Handy.", 2], ["Du verkaufst auf dem Flohmarkt Comics gegen Bargeld.", 0],
            ["Das Fitnessstudio bucht den Beitrag per Lastschrift ab.", 2]
          ] },
        { id: "b3-zu2", typ: "zuordnen", titel: "3.2 Welche Zahlungsart passt?", anleitung: "Wähle für jede Situation die passendste Zahlungsart.",
          kategorien: ["Überweisung", "Dauerauftrag", "Lastschrift", "Kreditkarte"],
          items: [
            ["Max bezahlt einmalig die Rechnung für eine Waschmaschine.", 0], ["Lea zahlt jeden Monat 420 € Miete.", 1],
            ["Die Stromrechnung ist jeden Monat etwas anders.", 2], ["Familie Kaya bucht einen Mietwagen in Spanien.", 3],
            ["Jeden 1. des Monats gehen 25 € auf ein Sparkonto.", 1], ["Der Handyanbieter holt die Rechnung selbst ab.", 2],
            ["Du bezahlst eine einmalige Rechnung vom Zahnarzt.", 0]
          ] },
        { id: "b3-mc", typ: "mc", titel: "3.3 Quiz: Konto und Karten", fragen: [
            { f: "Was gilt für ein Girokonto unter 18 Jahren?", a: ["Es darf nicht überzogen werden", "Man kann einen Dispokredit bekommen", "Man braucht keine Zustimmung der Eltern", "Es ist immer kostenpflichtig"], k: 0 },
            { f: "Wie lange kann man eine Lastschrift ohne Grund zurückholen?", a: ["8 Wochen", "3 Tage", "1 Jahr", "gar nicht"], k: 0 },
            { f: "Was unterscheidet die Kreditkarte von der Debitkarte?", a: ["Die Kreditkarte rechnet gesammelt einmal im Monat ab", "Die Kreditkarte funktioniert nur im Inland", "Mit der Debitkarte bekommt man einen Kredit", "Es gibt keinen Unterschied"], k: 0 },
            { f: "Was prüft die Bank seit Oktober 2025 vor einer Überweisung?", a: ["Ob Name und IBAN des Empfängers zusammenpassen", "Ob du genug Taschengeld bekommst", "Ob der Empfänger ein Unternehmen ist", "Ob der Betrag über 1.000 € liegt"], k: 0 },
            { f: "Wofür steht die IBAN?", a: ["Die internationale Kontonummer", "Die Geheimzahl der Karte", "Den Namen der Bank", "Die Steuernummer"], k: 0 },
            { f: "Warum warnen Schuldnerberatungen vor häufigem Bezahlen mit Karte und Handy?", a: ["Man sieht das Geld nicht weggehen und verliert leicht den Überblick", "Es ist verboten", "Es kostet immer Gebühren", "Die Bank kann das Geld nicht abbuchen"], k: 0 }
          ] }
      ]
    },

    /* ================= BAUSTEIN 4 ================= */
    {
      id: "b4", infoblatt: "infoblatt/Infoblatt_B4_Online_einkaufen.pdf", kurz: "4 Online einkaufen",
      titel: "Baustein 4: Online einkaufen",
      untertitel: "Bezahlen im Netz · Buy now, pay later · Widerrufsrecht · Fake-Shops · Datenspuren",
      lernen: [
        { titel: "Bezahlen im Netz: Wer trägt das Risiko?", html:
          '<div class="tabelle"><table><thead><tr><th>Zahlungsart</th><th>So läuft es</th><th>Risiko</th></tr></thead><tbody>' +
          "<tr><td><strong>Vorkasse</strong></td><td>erst zahlen, dann Ware</td><td>für den <strong>Käufer</strong></td></tr>" +
          "<tr><td><strong>Rechnung</strong></td><td>erst Ware, dann zahlen</td><td>für den <strong>Verkäufer</strong></td></tr>" +
          "<tr><td><strong>Bezahldienst</strong> (PayPal, Wero)</td><td>Bezahlen über App oder Bankkonto, Shop bekommt keine Kontodaten</td><td>gering</td></tr>" +
          "<tr><td><strong>Kreditkarte</strong></td><td>Kartendaten eingeben und in der App bestätigen</td><td>gering, Daten schützen</td></tr>" +
          "<tr><td><strong>Buy now, pay later</strong></td><td>ein Anbieter zahlt, du zahlst später oder in Raten</td><td>für den <strong>Käufer</strong>: Schuldenfalle</td></tr>" +
          "</tbody></table></div>" +
          '<div class="merk"><div class="t">„Später bezahlen“ ist ein Kredit</div>Seit dem <strong>20. November 2026</strong> gilt für viele Buy-now-pay-later-Angebote und Kleinkredite das Verbraucherkreditrecht: Der Anbieter muss vorher prüfen, ob du dir die Rückzahlung leisten kannst (Einnahmen und Ausgaben). Werbung darf das Risiko nicht verharmlosen.</div>' },
        { titel: "Widerrufen", html:
          "<p>Kaufst du online, per Telefon oder per Katalog bei einem <strong>Unternehmer</strong>, kannst du den Vertrag <strong>14 Tage lang ohne Grund widerrufen</strong>. Die Frist beginnt, wenn die Ware ankommt. Seit dem <strong>19. Juni 2026</strong> muss jeder Shop dafür eine gut sichtbare <mark>Widerrufsfunktion</mark> (Button oder Link) haben.</p>" +
          "<p><strong>Kein Widerrufsrecht</strong> gibt es z. B. bei Käufen von Privatleuten, bei extra für dich angefertigter Ware, bei geöffneten versiegelten Hygieneartikeln und bei digitalen Inhalten (Download, In-Game-Käufe), wenn du dem sofortigen Start zugestimmt hast.</p>" +
          '<div class="merk"><div class="t">Widerruf oder Gewährleistung?</div><strong>Widerruf:</strong> Die Ware ist in Ordnung, du willst sie nur nicht mehr (14 Tage).<br><strong>Gewährleistung:</strong> Die Ware hat einen Mangel (2 Jahre).</div>' },
        { titel: "Fake-Shops erkennen", html:
          "<p>Fake-Shops sehen echt aus, kassieren aber per Vorkasse und liefern nie. Warnzeichen:</p>" +
          "<ul><li><strong>Impressum</strong> fehlt oder ist unvollständig</li><li>am Ende geht <strong>nur Vorkasse</strong>, oft auf ein Privatkonto</li>" +
          "<li><strong>unrealistisch niedrige Preise</strong> und Zeitdruck („nur heute“)</li><li><strong>Gütesiegel</strong> lassen sich nicht anklicken</li>" +
          "<li><strong>Bewertungen</strong> nur im Shop, außerhalb Warnungen</li><li>merkwürdige <strong>Adresse</strong>, Tippfehler, keine https-Verbindung</li></ul>" },
        { titel: "Deine Datenspuren", html:
          "<p>Shops speichern nicht nur Name, Adresse und Zahlungsdaten, sondern auch, was du anklickst und wie lange du schaust. Mit <strong>Cookies</strong> und <strong>Tracking</strong> entsteht ein <strong>Profil</strong> für Werbung und manchmal für Preise.</p>" +
          "<p>Nach der <strong>DSGVO</strong> darfst du <strong>Auskunft</strong> über deine gespeicherten Daten und ihre <strong>Löschung</strong> verlangen.</p>" +
          '<div class="merk"><div class="t">Tipps</div>Im Cookie-Banner „Nur notwendige“ wählen · als Gast bestellen · eigenes starkes Passwort für jeden Shop · Zwei-Faktor-Anmeldung · nach dem Kauf den Kontoauszug prüfen.</div>' }
      ],
      uebungen: [
        { id: "b4-wd", typ: "zuordnen", titel: "4.1 Widerruf möglich?", anleitung: "Entscheide, ob ein Widerruf möglich ist oder ob etwas anderes gilt.",
          kategorien: ["Widerruf möglich", "kein Widerruf", "Mangel: Gewährleistung"],
          items: [
            ["Die online bestellte Jacke gefällt dir nach dem Auspacken nicht.", 0],
            ["Du kaufst über eine Kleinanzeigen-App ein Fahrrad von einer Privatperson.", 1],
            ["Du hast ein Trikot mit deinem Namen bedrucken lassen.", 1],
            ["Du hast für 10 € Spiel-Guthaben gekauft und dem sofortigen Start zugestimmt.", 1],
            ["Die bestellten Kopfhörer funktionieren auf einer Seite nicht.", 2],
            ["Am Telefon hast du ein Zeitschriften-Abo abgeschlossen und es dir anders überlegt (nach 5 Tagen).", 0],
            ["Nach 10 Monaten löst sich die Sohle der online gekauften Schuhe.", 2]
          ] },
        { id: "b4-fs", typ: "zuordnen", titel: "4.2 Fake-Shop-Check", anleitung: "Ist das ein Warnzeichen oder spricht es eher für einen seriösen Shop?",
          kategorien: ["Warnzeichen", "eher seriös"],
          items: [
            ["Am Ende der Bestellung ist nur Vorkasse möglich.", 0], ["Das Impressum nennt Firma, Adresse, Telefon und Handelsregister.", 1],
            ["Markenschuhe kosten 75 % weniger als überall sonst.", 0], ["Das Gütesiegel führt per Klick zur Prüfseite des Siegel-Anbieters.", 1],
            ["Ein Countdown zeigt „Angebot endet in 9 Minuten“.", 0], ["Man kann auf Rechnung oder mit Bezahldienst zahlen.", 1],
            ["Im Internet finden sich viele Warnungen vor dem Shop.", 0], ["Die Adresse lautet www.adidas-sale-outlet24.top.", 0]
          ] },
        { id: "b4-mc", typ: "mc", titel: "4.3 Quiz: Sicher online einkaufen", fragen: [
            { f: "Bei welcher Zahlungsart trägt der Käufer das größte Risiko?", a: ["Vorkasse", "Kauf auf Rechnung", "Lastschrift", "Bezahldienst mit Käuferschutz"], k: 0 },
            { f: "Warum ist „Buy now, pay later“ gefährlich?", a: ["Es ist ein Kredit: Man gibt Geld aus, das man noch nicht hat", "Die Ware wird nie geliefert", "Es ist verboten", "Man muss immer sofort bezahlen"], k: 0 },
            { f: "Wie lange kann man einen Online-Kauf bei einem Unternehmer ohne Grund widerrufen?", a: ["14 Tage", "2 Jahre", "3 Tage", "gar nicht"], k: 0 },
            { f: "Was musst du beim Widerruf über den Widerrufsbutton angeben?", a: ["Welchen Vertrag du widerrufst, z. B. die Bestellnummer", "Einen ausführlichen Grund", "Deine Kontonummer und dein Passwort", "Ein Foto der Ware"], k: 0 },
            { f: "Welches Recht gibt dir die DSGVO?", a: ["Auskunft über deine gespeicherten Daten und ihre Löschung", "Einen Rabatt bei jedem Einkauf", "Kostenlosen Versand", "Das Recht auf Garantie"], k: 0 },
            { f: "Was schützt am besten deine Daten im Cookie-Banner?", a: ["„Nur notwendige“ auswählen", "„Alle akzeptieren“ klicken", "Den Banner ignorieren", "Den Browser neu starten"], k: 0 }
          ] }
      ]
    },

    /* ================= ABSCHLUSSTEST ================= */
    {
      id: "test", kurz: "★ Abschlusstest",
      titel: "Abschlusstest: Verträge, Zahlungsarten und E-Commerce",
      untertitel: "Gemischte Aufgaben aus allen vier Bausteinen",
      lernen: [
        { html: "<p>Hier prüfst du, ob du für die Klassenarbeit fit bist. Die Aufgaben sind aufgebaut wie in einer Klassenarbeit: <strong>Grundwissen</strong>, <strong>Anwenden</strong> und <strong>Beurteilen</strong>. Schaffst du überall mindestens 80 %, bist du gut vorbereitet.</p>" }
      ],
      uebungen: [
        { id: "t-mc", typ: "mc", titel: "A Grundwissen", fragen: [
            { f: "Wodurch kommt ein Kaufvertrag zustande?", a: ["Durch Antrag und Annahme", "Durch die Lieferung", "Durch die Rechnung", "Durch die Garantie"], k: 0 },
            { f: "Wie nennt man einen Vertrag eines 15-Jährigen, dem die Eltern noch nicht zugestimmt haben?", a: ["schwebend unwirksam", "nichtig", "voll wirksam", "widerrufen"], k: 0 },
            { f: "Was verlangt der Käufer bei einem Mangel zuerst?", a: ["Nacherfüllung", "Rücktritt", "Minderung", "Kulanz"], k: 0 },
            { f: "Welche Zahlung ist halbbar?", a: ["Bareinzahlung auf ein fremdes Konto am Bankschalter", "Bezahlen mit der Girocard", "Taschengeld in bar", "Dauerauftrag"], k: 0 },
            { f: "Für welche Zahlung passt ein Dauerauftrag?", a: ["Gleiche Miete jeden Monat", "Schwankende Stromrechnung", "Einmalige Handwerkerrechnung", "Einkauf im Supermarkt"], k: 0 },
            { f: "Wie lange gilt das Widerrufsrecht bei Online-Käufen?", a: ["14 Tage", "2 Jahre", "30 Tage", "8 Wochen"], k: 0 }
          ] },
        { id: "t-anw", typ: "zuordnen", titel: "B Anwenden: Welche Regel gilt?", anleitung: "Ordne jeden Fall der Regel zu, die hier hilft.",
          kategorien: ["Taschengeldparagraf", "Gewährleistung", "Widerrufsrecht", "Lastschrift zurückholen"],
          items: [
            ["Mia (14) kauft von ihrem gesparten Taschengeld eine Kette für 25 € und zahlt bar.", 0],
            ["Die neue Spielkonsole startet nach zwei Monaten nicht mehr.", 1],
            ["Die online bestellte Hose passt nicht, die Ware ist einwandfrei.", 2],
            ["Ein unbekannter Anbieter hat 29,99 € von deinem Konto abgebucht.", 3],
            ["Ben (16) bezahlt ein Kinoticket für 11 € von seinem Taschengeld.", 0],
            ["Der online gekaufte Föhn wird nach 3 Monaten nicht mehr warm.", 1]
          ] },
        { id: "t-zahl", typ: "zuordnen", titel: "B Anwenden: Risiko beim Online-Kauf", anleitung: "Wer trägt bei dieser Zahlungsart das größere Risiko?",
          kategorien: ["Käufer", "Verkäufer"],
          items: [["Vorkasse per Überweisung", 0], ["Kauf auf Rechnung", 1], ["Überweisung an ein Privatkonto im Ausland", 0]] }
      ],
      danach: [
        { titel: "C Beurteilen: Schreibe deine Stellungnahme", html:
          "<p><strong>Aufgabe:</strong> „Buy now, pay later ist eine gute Sache für junge Leute, weil man sofort bekommt, was man will.“ <strong>Beurteile</strong> diese Aussage.</p>" +
          '<div class="merk"><div class="t">So baust du eine Stellungnahme auf</div><ol style="margin:0;padding-left:1.2em"><li><strong>Einleitung:</strong> Was ist Buy now, pay later?</li><li><strong>Pro:</strong> Was spricht dafür? (z. B. Ware erst prüfen, dann bezahlen)</li><li><strong>Contra:</strong> Was spricht dagegen? (z. B. Kredit, Überblick, Mahngebühren, Schulden)</li><li><strong>Fazit:</strong> Dein eigenes, begründetes Urteil. Denke auch an die neuen Regeln seit November 2026.</li></ol></div>' +
          '<p class="hinweis">Satzanfänge: Einerseits … · Zum Beispiel … · Andererseits … · Insgesamt bin ich der Meinung, dass …, weil …</p>',
          notiz: "t-stellung" }
      ]
    }
  ],

  glossar: [
    ["Antrag", "Erste Willenserklärung beim Vertragsschluss, z. B. die Bestellung im Online-Shop."],
    ["Annahme", "Zweite Willenserklärung, die dem Antrag zustimmt. Erst dann besteht ein Vertrag."],
    ["Kaufvertrag", "Vertrag über Ware gegen Geld. Der Verkäufer übergibt mangelfreie Ware und das Eigentum, der Käufer zahlt und nimmt an."],
    ["Geschäftsunfähig", "Kinder bis 6 Jahre. Ihre Verträge sind nichtig."],
    ["Beschränkt geschäftsfähig", "Jugendliche von 7 bis 17 Jahren. Verträge brauchen die Zustimmung der Eltern."],
    ["Schwebend unwirksam", "Vertrag eines beschränkt Geschäftsfähigen, dem die Eltern noch nicht zugestimmt haben."],
    ["Taschengeldparagraf", "§ 110 BGB: Verträge von 7- bis 17-Jährigen sind wirksam, wenn sie sofort und vollständig mit überlassenem Geld bezahlt werden."],
    ["Schlechtleistung", "Der Verkäufer liefert mangelhafte, falsche oder zu wenig Ware."],
    ["Gewährleistung", "Gesetzliche Rechte des Käufers bei Mängeln gegenüber dem Verkäufer, 2 Jahre."],
    ["Nacherfüllung", "Erstes Recht bei einem Mangel: Reparatur oder Ersatzlieferung."],
    ["Minderung", "Der Käufer behält die mangelhafte Ware und zahlt weniger."],
    ["Rücktritt", "Der Käufer gibt die Ware zurück und bekommt sein Geld zurück."],
    ["Garantie", "Freiwilliges Versprechen, meist des Herstellers."],
    ["Kulanz", "Freiwilliges Entgegenkommen des Verkäufers ohne rechtliche Pflicht."],
    ["Girokonto", "Bankkonto für den täglichen Zahlungsverkehr."],
    ["IBAN", "Internationale Kontonummer, in Deutschland 22 Zeichen, beginnt mit DE."],
    ["Halbbare Zahlung", "Nur eine Seite nutzt ein Konto, die andere zahlt bar ein oder hebt bar ab."],
    ["Dauerauftrag", "Regelmäßige Überweisung mit gleichem Betrag an den gleichen Empfänger zum gleichen Termin."],
    ["Lastschrift", "Der Empfänger zieht mit Erlaubnis (SEPA-Mandat) Geld vom Konto ein. Rückgabe innerhalb von 8 Wochen möglich."],
    ["Debitkarte", "Bankkarte (z. B. Girocard), bei der sofort vom Girokonto abgebucht wird."],
    ["Kreditkarte", "Karte, deren Umsätze gesammelt einmal im Monat abgerechnet werden."],
    ["Vorkasse", "Der Käufer zahlt, bevor er die Ware bekommt."],
    ["Buy now, pay later", "Jetzt kaufen, später oder in Raten bezahlen. Rechtlich ein Kredit."],
    ["Widerrufsrecht", "Recht, einen Fernabsatzvertrag mit einem Unternehmer innerhalb von 14 Tagen ohne Grund zu widerrufen."],
    ["Widerrufsbutton", "Pflicht-Funktion in Online-Shops seit 19. Juni 2026, mit der man online widerrufen kann."],
    ["Fake-Shop", "Gefälschter Online-Shop, der Geld kassiert und keine oder gefälschte Ware liefert."],
    ["Impressum", "Pflichtangaben eines Shops: Name, Anschrift, Kontakt des Betreibers."],
    ["Cookies", "Kleine Dateien, mit denen Webseiten dich wiedererkennen und dein Verhalten verfolgen können."],
    ["DSGVO", "Datenschutz-Grundverordnung der EU. Gibt dir u. a. Rechte auf Auskunft und Löschung."]
  ]
};
