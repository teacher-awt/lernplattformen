/* Inhalt: Zahlungsarten und E-Commerce – Wirtschaft Jg. 9 (Realschulzweig)
   Deckt die ganze UE 2.2 ab: Bausteine 1–4 Vertragsrecht (bereits unterrichtet, Wiederholung),
   Bausteine 5–6 passend zu den 4 Stundendateien (2 Doppelstunden). Rechtsstand: Dezember 2026, vor dem Einsatz prüfen. */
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
      id: "b1", infoblatt: "infoblatt/Infoblatt_B1_Kaufvertrag.pdf", kurz: "1 Kaufvertrag",
      titel: "Baustein 1: Der Kaufvertrag",
      untertitel: "Rechtsgeschäfte · Antrag und Annahme · Formen · Pflichten von Käufer und Verkäufer",
      lernen: [
        { titel: "Rechtsgeschäfte und Willenserklärungen", html:
          "<p>Wer etwas kauft, mietet oder einen Job annimmt, schließt ein <mark>Rechtsgeschäft</mark> ab. Grundlage ist immer eine <strong>Willenserklärung</strong>: Jemand äußert, dass er eine rechtliche Folge will („Ich möchte das kaufen“).</p>" +
          '<div class="tabelle"><table><thead><tr><th>Art</th><th>Wie viele Willenserklärungen?</th><th>Beispiel</th></tr></thead><tbody>' +
          "<tr><td><strong>einseitiges Rechtsgeschäft</strong></td><td>eine</td><td>Kündigung, Testament</td></tr>" +
          "<tr><td><strong>zweiseitiges Rechtsgeschäft = Vertrag</strong></td><td>zwei übereinstimmende</td><td>Kaufvertrag, Mietvertrag</td></tr>" +
          "</tbody></table></div>" },
        { titel: "Wie ein Kaufvertrag entsteht", html:
          "<p>Ein Kaufvertrag (§ 433 BGB) entsteht durch <strong>zwei übereinstimmende Willenserklärungen</strong>:</p>" +
          "<ol><li><mark>Antrag</mark> (§ 145 BGB): Eine Seite macht ein verbindliches Angebot, z. B. „Ich nehme die Jacke für 59 €.“</li><li><mark>Annahme</mark> (§ 147 BGB): Die andere Seite stimmt zu, z. B. die Kassiererin kassiert.</li></ol>" +
          "<p>Den Antrag kann der Käufer oder der Verkäufer machen. <strong>Schaufenster, Prospekte, Werbung und Online-Shops</strong> sind noch kein Antrag, sondern nur eine <strong>Aufforderung</strong>, selbst einen Antrag zu machen. Deshalb muss ein Laden einen falsch ausgezeichneten Preis nicht akzeptieren.</p>" +
          '<div class="merk"><div class="t">Formen</div>Die meisten Kaufverträge sind <strong>formfrei</strong>: <strong>mündlich</strong> (beim Bäcker), <strong>schriftlich</strong> (Autokauf), per Klick oder durch <strong>schlüssiges Handeln</strong> (Ware aufs Kassenband legen und bezahlen). Nur wenige Verträge brauchen eine bestimmte Form, z. B. der Kauf eines Hauses beim Notar.</div>' },
        { titel: "Pflichten aus dem Kaufvertrag", html:
          '<div class="tabelle"><table><thead><tr><th>Der Verkäufer muss …</th><th>Der Käufer muss …</th></tr></thead><tbody>' +
          "<tr><td>die Sache <strong>übergeben</strong></td><td>den <strong>Kaufpreis zahlen</strong></td></tr>" +
          "<tr><td>das <strong>Eigentum</strong> verschaffen</td><td>die Sache <strong>abnehmen</strong></td></tr>" +
          "<tr><td>die Sache <strong>frei von Sach- und Rechtsmängeln</strong> liefern</td><td></td></tr>" +
          "</tbody></table></div>" +
          "<p><strong>Besitz oder Eigentum?</strong> <strong>Besitzer</strong> ist, wer eine Sache tatsächlich hat (z. B. ein geliehenes Fahrrad). <strong>Eigentümer</strong> ist, wem sie rechtlich gehört. Mit dem Kauf wird man Eigentümer.</p>" }
      ],
      uebungen: [
        { id: "b1-mc", typ: "mc", titel: "1.1 Quiz: Wie entsteht ein Kaufvertrag?", anleitung: "Wähle jeweils die richtige Antwort und klicke dann auf „Prüfen“.",
          fragen: [
            { f: "Wodurch entsteht ein Kaufvertrag?", a: ["Durch zwei übereinstimmende Willenserklärungen: Antrag und Annahme", "Nur durch eine Unterschrift auf Papier", "Wenn der Verkäufer die Ware ins Schaufenster stellt", "Erst wenn die Ware geliefert ist"], k: 0, e: "Antrag und Annahme genügen. Eine Unterschrift ist nur bei manchen Verträgen nötig." },
            { f: "Ein Laden hat eine Jacke versehentlich mit 5 € statt 50 € ausgezeichnet. Muss er sie für 5 € verkaufen?", a: ["Nein, das Preisschild ist nur eine Aufforderung, einen Antrag zu machen", "Ja, das Preisschild ist ein verbindlicher Antrag", "Ja, aber nur an Kinder", "Nur wenn man bar zahlt"], k: 0 },
            { f: "Welche Form hat ein Kauf, bei dem du die Ware aufs Kassenband legst und wortlos bezahlst?", a: ["schlüssiges Handeln", "schriftlich", "notariell", "kein Vertrag"], k: 0 },
            { f: "Welches ist ein einseitiges Rechtsgeschäft?", a: ["Kündigung", "Kaufvertrag", "Mietvertrag", "Arbeitsvertrag"], k: 0 },
            { f: "Welche Pflicht hat der Verkäufer?", a: ["Die Sache übergeben, das Eigentum verschaffen und mangelfrei liefern", "Den Kaufpreis zahlen", "Die Sache abnehmen", "Eine Garantie geben"], k: 0 }
          ] },
        { id: "b1-zu", typ: "zuordnen", titel: "1.2 Pflicht von Käufer oder Verkäufer?", anleitung: "Wer muss das aus dem Kaufvertrag tun?",
          kategorien: ["Käufer", "Verkäufer"],
          items: [
            ["den vereinbarten Preis bezahlen", 0], ["die Ware übergeben", 1], ["die bestellte Ware annehmen", 0],
            ["das Eigentum an der Ware übertragen", 1], ["die Ware ohne Mängel liefern", 1], ["die Rechnung rechtzeitig überweisen", 0]
          ] },
        { id: "b1-lt", typ: "luecke", titel: "1.3 Lückentext: Einkauf im Elektromarkt",
          text: "Ali sieht im Prospekt Kopfhörer für 79 €. Der Prospekt ist noch kein [[Antrag|Vertrag|Kauf]], sondern eine Aufforderung.\nIm Markt sagt Ali: „Die nehme ich.“ Das ist sein [[Antrag|Annahme|Kündigung]].\nDer Verkäufer antwortet: „Gern, an der Kasse bitte.“ Das ist die [[Annahme|Ablehnung|Werbung]].\nJetzt ist ein [[Kaufvertrag|Mietvertrag|Werkvertrag]] entstanden.\nAli muss den Kaufpreis zahlen, der Verkäufer muss ihm das [[Eigentum|Garantiezertifikat|Prospekt]] verschaffen." }
      ]
    },

    /* ================= BAUSTEIN 2 ================= */
    {
      id: "b2", infoblatt: "infoblatt/Infoblatt_B2_Vertragsarten.pdf", kurz: "2 Vertragsarten",
      titel: "Baustein 2: Vertragsarten",
      untertitel: "Entgeltlich oder unentgeltlich · Übereignung oder Überlassung · Vertragspartner",
      lernen: [
        { titel: "Zwei Fragen ordnen jeden Vertrag", html:
          "<p>Kauf und Miete fühlen sich ähnlich an: Man zahlt und bekommt etwas. Der Unterschied: Beim Kauf gehört dir die Sache danach (<strong>Übereignung</strong>), bei der Miete darfst du sie nur nutzen und gibst sie zurück (<strong>Überlassung</strong>).</p>" +
          '<div class="merk"><div class="t">Zwei Fragen</div>1. Muss man <strong>etwas dafür geben</strong> (<mark>entgeltlich</mark>) oder nicht (<mark>unentgeltlich</mark>)?<br>2. Wird die Sache <strong>übereignet</strong> (sie gehört dann dem anderen) oder nur <strong>überlassen</strong> (auf Zeit zur Nutzung)?</div>' +
          '<div class="tabelle"><table><thead><tr><th></th><th>entgeltlich</th><th>unentgeltlich</th></tr></thead><tbody>' +
          "<tr><td><strong>Übereignung</strong></td><td>Kaufvertrag, Tauschvertrag</td><td>Schenkungsvertrag</td></tr>" +
          "<tr><td><strong>Überlassung</strong></td><td>Mietvertrag, Pachtvertrag, Leasingvertrag</td><td>Leihvertrag</td></tr>" +
          "</tbody></table></div>" },
        { titel: "Die wichtigsten Vertragsarten", html:
          '<div class="tabelle"><table><thead><tr><th>Vertrag</th><th>Worum geht es?</th><th>Vertragspartner</th><th>Beispiel</th></tr></thead><tbody>' +
          "<tr><td><strong>Kauf</strong></td><td>Sache gegen Geld, Eigentum wechselt</td><td>Käufer – Verkäufer</td><td>Sneaker</td></tr>" +
          "<tr><td><strong>Tausch</strong></td><td>Sache gegen Sache</td><td>Tauschpartner</td><td>Sammelkarten tauschen</td></tr>" +
          "<tr><td><strong>Schenkung</strong></td><td>Sache ohne Gegenleistung</td><td>Schenker – Beschenkter</td><td>Geburtstagsgeschenk</td></tr>" +
          "<tr><td><strong>Miete</strong></td><td>Sache gegen Geld nutzen</td><td>Vermieter – Mieter</td><td>Wohnung, E-Scooter</td></tr>" +
          "<tr><td><strong>Pacht</strong></td><td>Sache nutzen <strong>und die Erträge behalten</strong></td><td>Verpächter – Pächter</td><td>Acker, Kleingarten, Gaststätte</td></tr>" +
          "<tr><td><strong>Leasing</strong></td><td>wie Miete, meist für Autos oder Geräte, oft mit Kaufoption am Ende</td><td>Leasinggeber – Leasingnehmer</td><td>Firmenwagen, E-Bike</td></tr>" +
          "<tr><td><strong>Leihe</strong></td><td>Sache kostenlos nutzen und <strong>dieselbe</strong> Sache zurückgeben</td><td>Verleiher – Entleiher</td><td>Fahrrad vom Nachbarn</td></tr>" +
          "<tr><td><strong>Darlehen</strong></td><td>Geld oder Sachen nutzen und <strong>gleichartige</strong> zurückgeben, Geld meist mit Zinsen</td><td>Darlehensgeber – Darlehensnehmer</td><td>Kredit, 3 Eier von der Nachbarin</td></tr>" +
          "<tr><td><strong>Werkvertrag</strong></td><td>ein bestimmter <strong>Erfolg</strong> wird geschuldet</td><td>Besteller – Unternehmer</td><td>Fahrradreparatur, Haarschnitt</td></tr>" +
          "<tr><td><strong>Dienstvertrag</strong></td><td>eine Tätigkeit wird geschuldet, kein Erfolg</td><td>Dienstberechtigter – Dienstverpflichteter</td><td>Nachhilfe, Arztbehandlung</td></tr>" +
          "<tr><td><strong>Arbeitsvertrag</strong></td><td>besonderer Dienstvertrag: weisungsgebundene Arbeit gegen Lohn</td><td>Arbeitgeber – Arbeitnehmer</td><td>Minijob, Ausbildung</td></tr>" +
          "</tbody></table></div>" }
      ],
      uebungen: [
        { id: "b2-zu", typ: "zuordnen", titel: "2.1 Welcher Vertrag ist das?", anleitung: "Ordne jeden Fall der passenden Vertragsart zu.",
          kategorien: ["Kauf", "Miete", "Pacht", "Leihe", "Darlehen", "Werkvertrag"],
          items: [
            ["Frau Kaya nutzt einen Acker gegen Geld und verkauft die Kartoffeln, die sie erntet.", 2],
            ["Tom leiht sich kostenlos das Fahrrad seines Bruders und bringt es am Abend zurück.", 3],
            ["Eine Familie zahlt monatlich für eine Wohnung.", 1],
            ["Jule lässt ihr Handy-Display beim Reparaturdienst austauschen.", 5],
            ["Herr Becker bekommt von der Bank 5.000 € und zahlt sie mit Zinsen zurück.", 4],
            ["Ben kauft im Laden einen Fußball.", 0],
            ["Die Nachbarin borgt sich drei Eier und bringt am nächsten Tag drei andere zurück.", 4],
            ["Ein Wirt zahlt Geld für eine Gaststätte und behält die Einnahmen aus dem Verkauf.", 2]
          ] },
        { id: "b2-zu2", typ: "zuordnen", titel: "2.2 Entgeltlich oder unentgeltlich, Übereignung oder Überlassung?",
          kategorien: ["entgeltlich + Übereignung", "unentgeltlich + Übereignung", "entgeltlich + Überlassung", "unentgeltlich + Überlassung"],
          items: [["Kaufvertrag", 0], ["Schenkungsvertrag", 1], ["Mietvertrag", 2], ["Leihvertrag", 3], ["Tauschvertrag", 0], ["Pachtvertrag", 2], ["Leasingvertrag", 2]] },
        { id: "b2-mc", typ: "mc", titel: "2.3 Quiz: Feine Unterschiede", fragen: [
            { f: "Was ist der Unterschied zwischen Leihe und Darlehen?", a: ["Bei der Leihe gibt man dieselbe Sache zurück, beim Darlehen eine gleichartige", "Leihe kostet immer Geld, Darlehen nie", "Es gibt keinen Unterschied", "Ein Darlehen gibt es nur für Autos"], k: 0 },
            { f: "Was unterscheidet die Pacht von der Miete?", a: ["Der Pächter darf auch die Erträge (z. B. Ernte) behalten", "Pacht ist kostenlos", "Bei der Pacht wird man Eigentümer", "Pacht gibt es nur für Wohnungen"], k: 0 },
            { f: "Ein Friseur schneidet dir die Haare. Welcher Vertrag ist das?", a: ["Werkvertrag, weil ein Ergebnis geschuldet wird", "Dienstvertrag", "Kaufvertrag", "Mietvertrag"], k: 0 },
            { f: "Ein Nachhilfelehrer verspricht nicht, dass du eine 1 schreibst, sondern nur Unterricht. Welcher Vertrag ist das?", a: ["Dienstvertrag", "Werkvertrag", "Kaufvertrag", "Leihvertrag"], k: 0 },
            { f: "Wie heißen die Vertragspartner beim Mietvertrag?", a: ["Vermieter und Mieter", "Verleiher und Entleiher", "Käufer und Verkäufer", "Verpächter und Pächter"], k: 0 }
          ] }
      ]
    },

    /* ================= BAUSTEIN 3 ================= */
    {
      id: "b3", infoblatt: "infoblatt/Infoblatt_B3_Geschaeftsfaehigkeit.pdf", kurz: "3 Geschäftsfähigkeit",
      titel: "Baustein 3: Geschäftsfähigkeit",
      untertitel: "Wer darf was? · Einwilligung und Genehmigung · Taschengeldparagraf · Ausnahmen",
      lernen: [
        { titel: "Drei Stufen", html:
          "<p><mark>Geschäftsfähigkeit</mark> ist die Fähigkeit, selbst wirksam Rechtsgeschäfte abzuschließen. Sie hängt vom Alter ab:</p>" +
          '<div class="tabelle"><table><thead><tr><th>Stufe</th><th>Wer?</th><th>Folge</th></tr></thead><tbody>' +
          "<tr><td><strong>geschäftsunfähig</strong> (§ 104 BGB)</td><td>Kinder unter 7 Jahren und dauerhaft schwer geistig erkrankte Menschen</td><td>Verträge sind <strong>nichtig</strong> (von Anfang an ungültig).</td></tr>" +
          "<tr><td><strong>beschränkt geschäftsfähig</strong> (§ 106 BGB)</td><td>Minderjährige von 7 bis 17 Jahren</td><td>Verträge brauchen die Zustimmung der gesetzlichen Vertreter (meist der Eltern).</td></tr>" +
          "<tr><td><strong>voll geschäftsfähig</strong></td><td>ab 18 Jahren</td><td>Man kann alle Verträge allein abschließen und trägt die volle Verantwortung.</td></tr>" +
          "</tbody></table></div>" },
        { titel: "Einwilligung, Genehmigung, schwebend unwirksam", html:
          "<p>Die Eltern können einem Vertrag ihres 7- bis 17-jährigen Kindes zustimmen:</p>" +
          "<ul><li><mark>Einwilligung</mark> = Zustimmung <strong>vorher</strong> (§ 107 BGB)</li><li><mark>Genehmigung</mark> = Zustimmung <strong>nachher</strong> (§ 108 BGB)</li></ul>" +
          "<p>Bis die Eltern sich entscheiden, ist der Vertrag <strong>schwebend unwirksam</strong>. Genehmigen sie, wird er wirksam. Lehnen sie ab, ist er unwirksam: Ware und Geld werden zurückgegeben.</p>" },
        { titel: "Wann 7- bis 17-Jährige allein Verträge schließen können", html:
          '<div class="tabelle"><table><thead><tr><th>Ausnahme</th><th>Was gilt?</th><th>Beispiel</th></tr></thead><tbody>' +
          "<tr><td><strong>nur rechtlicher Vorteil</strong> (§ 107)</td><td>Der Minderjährige bekommt etwas, ohne Pflichten zu übernehmen.</td><td>Geschenk annehmen</td></tr>" +
          "<tr><td><strong>Taschengeldparagraf</strong> (§ 110)</td><td>Wirksam, wenn man <strong>sofort und vollständig</strong> mit Geld bezahlt, das man dafür oder zur freien Verfügung bekommen hat. <strong>Nicht</strong> bei Ratenkäufen, Abos oder Handyverträgen.</td><td>Kinokarte vom Taschengeld</td></tr>" +
          "<tr><td><strong>eigenes Geschäft</strong> (§ 112)</td><td>Die Eltern erlauben mit Genehmigung des Familiengerichts ein eigenes Erwerbsgeschäft. Für diese Geschäfte ist man voll geschäftsfähig.</td><td>17-Jährige betreibt einen Online-Handel</td></tr>" +
          "<tr><td><strong>Arbeitsverhältnis</strong> (§ 113)</td><td>Erlauben die Eltern einen Job, kann man alle Verträge rund um diesen Job allein schließen.</td><td>Minijob annehmen, kündigen</td></tr>" +
          "</tbody></table></div>" +
          '<div class="merk"><div class="t">Merke</div>Für ein <strong>Girokonto</strong>, einen <strong>Handyvertrag</strong> oder einen <strong>Ratenkauf</strong> brauchen Jugendliche immer die Zustimmung der Eltern.</div>' }
      ],
      uebungen: [
        { id: "b3-zu", typ: "zuordnen", titel: "3.1 Gültig oder nicht?", anleitung: "Entscheide für jeden Fall, ob der Vertrag wirksam ist.",
          kategorien: ["wirksam", "schwebend unwirksam", "nichtig"],
          items: [
            ["Ben (15) kauft von seinem Taschengeld ein Buch für 12 € und bezahlt sofort.", 0],
            ["Emma (6) kauft am Kiosk eine Zeitschrift für 5 €.", 2],
            ["Noah (16) schließt ohne Wissen der Eltern einen Handyvertrag ab.", 1],
            ["Mila (17) bekommt von ihrer Tante ein Fahrrad geschenkt.", 0],
            ["Tim (14) bestellt online Kopfhörer für 150 € auf Rechnung, die Eltern wissen nichts.", 1],
            ["Anton (19) kauft eine Musikanlage für 1.000 €.", 0],
            ["Leon (13) kauft mit Erlaubnis seiner Eltern ein Skateboard für 90 €.", 0],
            ["Lara (16) jobbt mit Erlaubnis der Eltern im Café und kündigt den Job selbst.", 0],
            ["Finn (15) kauft ein E-Bike für 1.200 € in 12 Raten, die Eltern wissen nichts.", 1]
          ] },
        { id: "b3-mc", typ: "mc", titel: "3.2 Quiz: Begriffe", fragen: [
            { f: "Wie nennt man die Zustimmung der Eltern vor dem Vertragsabschluss?", a: ["Einwilligung", "Genehmigung", "Annahme", "Antrag"], k: 0 },
            { f: "Was passiert, wenn die Eltern einen schwebend unwirksamen Vertrag nicht genehmigen?", a: ["Der Vertrag ist unwirksam, Ware und Geld werden zurückgegeben", "Der Vertrag gilt trotzdem", "Das Kind muss die Hälfte zahlen", "Der Verkäufer darf das Geld behalten"], k: 0 },
            { f: "Warum gilt der Taschengeldparagraf nicht für einen Ratenkauf?", a: ["Weil nicht sofort und vollständig bezahlt wird", "Weil Ratenkäufe verboten sind", "Weil er nur für Bargeld gilt", "Weil er nur für Kinder unter 7 gilt"], k: 0 },
            { f: "Wer ist geschäftsunfähig?", a: ["Kinder unter 7 Jahren", "Alle unter 18 Jahren", "Alle unter 14 Jahren", "Niemand"], k: 0 },
            { f: "Lara (16) hat mit Erlaubnis der Eltern einen Minijob. Darf sie den Arbeitsvertrag allein kündigen?", a: ["Ja, wegen § 113 BGB (Arbeitsverhältnis)", "Nein, nie", "Nur mit Genehmigung des Gerichts", "Nur wenn sie 18 ist"], k: 0 }
          ] },
        { id: "b3-lt", typ: "luecke", titel: "3.3 Lückentext: Jonas will ein Handy",
          text: "Jonas ist 15 Jahre alt und damit [[beschränkt geschäftsfähig|geschäftsunfähig|voll geschäftsfähig]].\nEr kauft ohne Wissen seiner Eltern ein Handy für 400 € auf Raten. Der Vertrag ist [[schwebend unwirksam|sofort wirksam|nichtig]].\nDer Taschengeldparagraf hilft nicht, weil Jonas nicht [[sofort und vollständig|in bar|online]] bezahlt.\nDie Eltern können den Vertrag nachträglich [[genehmigen|kündigen|unterschreiben]].\nTun sie das nicht, muss Jonas das Handy [[zurückgeben|behalten|bezahlen]]." }
      ]
    },

    /* ================= BAUSTEIN 4 ================= */
    {
      id: "b4", infoblatt: "infoblatt/Infoblatt_B4_Maengel_Gewaehrleistung_Garantie.pdf", kurz: "4 Mängel",
      titel: "Baustein 4: Schlechtleistung, Gewährleistung und Garantie",
      untertitel: "Mängelarten · Rechte des Käufers · Gewährleistung, Garantie und Kulanz",
      lernen: [
        { titel: "Mängelarten", html:
          "<p>Liefert der Verkäufer mangelhafte Ware, liegt eine <mark>Schlechtleistung</mark> (mangelhafte Lieferung) vor.</p>" +
          '<div class="tabelle"><table><thead><tr><th>Mangel</th><th>Beispiel</th></tr></thead><tbody>' +
          "<tr><td colspan=\"2\"><strong>Sachmängel</strong></td></tr>" +
          "<tr><td>Mangel in der Beschaffenheit (Qualität)</td><td>Der Kopfhörer rauscht auf einer Seite.</td></tr>" +
          "<tr><td>Falschlieferung (andere Ware)</td><td>Statt Flaggen ohne Adler kommen Flaggen mit Adler.</td></tr>" +
          "<tr><td>Zuweniglieferung (Menge)</td><td>Bestellt 30 Girlanden, geliefert 25.</td></tr>" +
          "<tr><td>falsche Werbeaussage</td><td>Akku hält 4 statt der versprochenen 20 Stunden.</td></tr>" +
          "<tr><td>Montagefehler oder fehlerhafte Montageanleitung</td><td>Der Schrank wackelt, weil die Anleitung falsch ist.</td></tr>" +
          "<tr><td colspan=\"2\"><strong>Rechtsmangel</strong></td></tr>" +
          "<tr><td>Ein anderer hat Rechte an der Sache</td><td>Das gekaufte Fahrrad war gestohlen.</td></tr>" +
          "</tbody></table></div>" },
        { titel: "Rechte des Käufers", html:
          '<div class="merk"><div class="t">Vorrangig: Nacherfüllung</div>Zuerst verlangt der Käufer <strong>Nacherfüllung</strong> und wählt zwischen <strong>Nachbesserung</strong> (Reparatur) und <strong>Neulieferung</strong> (mangelfreie Ware). Der Verkäufer bekommt dafür eine angemessene <strong>Frist</strong>.</div>' +
          "<p>Die Nacherfüllung ist <strong>fehlgeschlagen</strong>, wenn zwei Versuche nicht klappen, die Frist ohne Erfolg abläuft oder der Verkäufer nicht kann oder nicht will. Dann hat der Käufer <strong>nachrangige Rechte</strong>:</p>" +
          '<div class="tabelle"><table><thead><tr><th>Recht</th><th>Bedeutung</th></tr></thead><tbody>' +
          "<tr><td><strong>Rücktritt</strong></td><td>Ware zurück, Geld zurück. Nicht bei geringfügigen Mängeln.</td></tr>" +
          "<tr><td><strong>Minderung</strong></td><td>Ware behalten, weniger zahlen. Auch bei kleinen Mängeln.</td></tr>" +
          "<tr><td><strong>Schadensersatz</strong></td><td>Wenn der Verkäufer schuld ist und ein Schaden entstanden ist, zusätzlich möglich.</td></tr>" +
          "</tbody></table></div>" },
        { titel: "Gewährleistung, Garantie und Kulanz", html:
          "<p>Die <mark>Gewährleistung</mark> ist gesetzlich: Ein Händler haftet <strong>2 Jahre</strong> dafür, dass die Ware bei der Übergabe mangelfrei war (bei gebrauchter Ware kann sie auf 1 Jahr verkürzt werden). Zeigt sich ein Mangel im <strong>ersten Jahr</strong>, wird vermutet, dass er schon beim Kauf da war. Danach muss der Käufer das beweisen.</p>" +
          '<div class="tabelle"><table><thead><tr><th></th><th>Gewährleistung</th><th>Garantie</th><th>Kulanz</th></tr></thead><tbody>' +
          "<tr><td><strong>geregelt in</strong></td><td>Gesetz (BGB)</td><td>Vertrag, freiwillig</td><td>nirgends, freiwillig</td></tr>" +
          "<tr><td><strong>wer?</strong></td><td>Verkäufer</td><td>Hersteller, Verkäufer oder Dritte</td><td>Händler oder Hersteller</td></tr>" +
          "<tr><td><strong>wie lange?</strong></td><td>2 Jahre</td><td>wie versprochen, z. B. 5 Jahre; Bedingungen möglich</td><td>kein Anspruch</td></tr>" +
          "<tr><td><strong>Beispiel</strong></td><td>Display defekt nach 5 Monaten</td><td>„5 Jahre auf den Motor“</td><td>Hilfe kurz nach Ablauf der Garantie</td></tr>" +
          "</tbody></table></div>" }
      ],
      uebungen: [
        { id: "b4-ma", typ: "zuordnen", titel: "4.1 Welcher Mangel liegt vor?", anleitung: "Ordne jeden Fall der Mangelart zu.",
          kategorien: ["Beschaffenheit (Qualität)", "Falschlieferung", "Zuweniglieferung", "falsche Werbeaussage", "Rechtsmangel"],
          items: [
            ["Die bestellten Sneaker kommen in Größe 42 statt 40.", 1], ["Die Kaffeemaschine hat einen Riss im Gehäuse.", 0],
            ["Statt 10 Girlanden sind nur 8 im Paket.", 2], ["Laut Werbung ist die Uhr wasserdicht, sie läuft beim Händewaschen voll.", 3],
            ["Das gebrauchte Handy war gestohlen und muss zurückgegeben werden.", 4], ["Die Girlanden sind alle durchgeschnitten.", 0]
          ] },
        { id: "b4-mc", typ: "mc", titel: "4.2 Quiz: Rechte bei Mängeln", fragen: [
            { f: "Was muss der Käufer bei einem Mangel zuerst verlangen?", a: ["Nacherfüllung: Reparatur oder neue Ware", "Sofort das Geld zurück", "Schadensersatz", "Einen Gutschein"], k: 0, e: "Der Verkäufer bekommt zuerst die Chance, den Mangel zu beheben." },
            { f: "Wann ist die Nacherfüllung fehlgeschlagen?", a: ["Nach zwei erfolglosen Versuchen oder wenn die Frist ohne Erfolg abläuft", "Nach einem Tag", "Wenn der Käufer keine Lust mehr hat", "Nie"], k: 0 },
            { f: "Bei einem kleinen Kratzer: Welches Recht hat der Käufer nach gescheiterter Nacherfüllung nicht?", a: ["Rücktritt", "Minderung", "Nacherfüllung", "Reklamation"], k: 0 },
            { f: "Wie lange gilt die gesetzliche Gewährleistung bei neuer Ware?", a: ["2 Jahre", "6 Monate", "1 Jahr", "5 Jahre"], k: 0 },
            { f: "Gegen wen richtet sich die Gewährleistung?", a: ["Gegen den Verkäufer", "Gegen den Hersteller", "Gegen die Verbraucherzentrale", "Gegen den Paketdienst"], k: 0 },
            { f: "Was bedeutet Minderung?", a: ["Der Käufer behält die Ware und zahlt weniger", "Der Käufer gibt die Ware zurück", "Die Ware wird repariert", "Der Verkäufer erhöht den Preis"], k: 0 }
          ] },
        { id: "b4-zu", typ: "zuordnen", titel: "4.3 Gewährleistung, Garantie oder Kulanz?", anleitung: "Welche Regel hilft in diesem Fall?",
          kategorien: ["Gewährleistung", "Garantie", "Kulanz"],
          items: [
            ["Nach 8 Monaten geht das Handy-Display von selbst kaputt.", 0],
            ["Der Hersteller verspricht 5 Jahre auf den E-Bike-Motor; nach 3 Jahren ist er defekt.", 1],
            ["Die Jacke passt, gefällt aber nicht mehr. Der Laden tauscht trotzdem um.", 2],
            ["Die gelieferte Kaffeemaschine hat einen Riss im Gehäuse.", 0],
            ["Statt 4 Stühlen werden nur 3 geliefert.", 0],
            ["Nach 26 Monaten ist der Akku schwach. Das Geschäft gibt freiwillig 20 % Rabatt auf einen neuen.", 2]
          ] },
        { id: "b4-lt", typ: "luecke", titel: "4.4 Lückentext: Reklamation",
          text: "Jana kauft einen Laptop. Nach drei Monaten funktioniert die Tastatur nicht mehr. Das ist ein [[Sachmangel|Rechtsmangel|Widerruf]].\nSie wendet sich an den [[Verkäufer|Hersteller|Paketdienst]].\nZuerst verlangt sie [[Nacherfüllung|Schadensersatz|Minderung]] und wählt die Reparatur.\nDie Reparatur klappt zweimal nicht. Jetzt kann sie vom Vertrag [[zurücktreten|weglaufen|abweichen]] und bekommt ihr Geld zurück.\nWeil der Mangel im ersten Jahr auftrat, muss sie nicht [[beweisen|bezahlen|verschweigen]], dass er schon beim Kauf da war." }
      ]
    },

    /* ================= BAUSTEIN 5 ================= */
    {
      id: "b5", infoblatt: "infoblatt/Infoblatt_B5_Zahlungsarten.pdf", kurz: "5 Zahlungsarten",
      titel: "Baustein 5: Zahlungsarten",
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
        { id: "b5-zu1", typ: "zuordnen", titel: "5.1 Bar, halbbar oder unbar?", anleitung: "Ordne jede Zahlung der richtigen Form zu.",
          kategorien: ["bar", "halbbar", "unbar"],
          items: [
            ["Du kaufst am Kiosk ein Eis mit einer 2-€-Münze.", 0], ["Opa zahlt am Bankschalter 50 € auf dein Konto ein.", 1],
            ["Deine Mutter überweist die Klassenfahrt.", 2], ["Du hebst am Automaten 20 € von deinem Konto ab.", 1],
            ["Du zahlst im Supermarkt mit dem Handy.", 2], ["Du verkaufst auf dem Flohmarkt Comics gegen Bargeld.", 0],
            ["Das Fitnessstudio bucht den Beitrag per Lastschrift ab.", 2]
          ] },
        { id: "b5-zu2", typ: "zuordnen", titel: "5.2 Welche Zahlungsart passt?", anleitung: "Wähle für jede Situation die passendste Zahlungsart.",
          kategorien: ["Überweisung", "Dauerauftrag", "Lastschrift", "Kreditkarte"],
          items: [
            ["Max bezahlt einmalig die Rechnung für eine Waschmaschine.", 0], ["Lea zahlt jeden Monat 420 € Miete.", 1],
            ["Die Stromrechnung ist jeden Monat etwas anders.", 2], ["Familie Kaya bucht einen Mietwagen in Spanien.", 3],
            ["Jeden 1. des Monats gehen 25 € auf ein Sparkonto.", 1], ["Der Handyanbieter holt die Rechnung selbst ab.", 2],
            ["Du bezahlst eine einmalige Rechnung vom Zahnarzt.", 0]
          ] },
        { id: "b5-mc", typ: "mc", titel: "5.3 Quiz: Konto und Karten", fragen: [
            { f: "Was gilt für ein Girokonto unter 18 Jahren?", a: ["Es darf nicht überzogen werden", "Man kann einen Dispokredit bekommen", "Man braucht keine Zustimmung der Eltern", "Es ist immer kostenpflichtig"], k: 0 },
            { f: "Wie lange kann man eine Lastschrift ohne Grund zurückholen?", a: ["8 Wochen", "3 Tage", "1 Jahr", "gar nicht"], k: 0 },
            { f: "Was unterscheidet die Kreditkarte von der Debitkarte?", a: ["Die Kreditkarte rechnet gesammelt einmal im Monat ab", "Die Kreditkarte funktioniert nur im Inland", "Mit der Debitkarte bekommt man einen Kredit", "Es gibt keinen Unterschied"], k: 0 },
            { f: "Was prüft die Bank seit Oktober 2025 vor einer Überweisung?", a: ["Ob Name und IBAN des Empfängers zusammenpassen", "Ob du genug Taschengeld bekommst", "Ob der Empfänger ein Unternehmen ist", "Ob der Betrag über 1.000 € liegt"], k: 0 },
            { f: "Wofür steht die IBAN?", a: ["Die internationale Kontonummer", "Die Geheimzahl der Karte", "Den Namen der Bank", "Die Steuernummer"], k: 0 },
            { f: "Warum warnen Schuldnerberatungen vor häufigem Bezahlen mit Karte und Handy?", a: ["Man sieht das Geld nicht weggehen und verliert leicht den Überblick", "Es ist verboten", "Es kostet immer Gebühren", "Die Bank kann das Geld nicht abbuchen"], k: 0 }
          ] }
      ]
    },

    /* ================= BAUSTEIN 6 ================= */
    {
      id: "b6", infoblatt: "infoblatt/Infoblatt_B6_Online_einkaufen.pdf", kurz: "6 Online einkaufen",
      titel: "Baustein 6: Online einkaufen",
      untertitel: "Vorteile und Risiken · Bezahlen im Netz · Buy now, pay later · Widerrufsrecht · Fake-Shops · Datenspuren",
      lernen: [
        { titel: "Online oder im Laden? Vorteile und Risiken", html:
          "<p>Fast jeder kauft heute auch online ein. Der <mark>E-Commerce</mark> (elektronischer Handel) hat Vorteile, aber auch Risiken, und zwar nicht nur für dich als Käufer.</p>" +
          '<div class="tabelle"><table><thead><tr><th></th><th>Vorteile</th><th>Risiken</th></tr></thead><tbody>' +
          "<tr><td><strong>für Käufer</strong></td><td>rund um die Uhr einkaufen · große Auswahl · Preise schnell vergleichen · Lieferung nach Hause · 14 Tage Widerrufsrecht</td><td>Ware nicht anfassen oder anprobieren · Betrug durch Fake-Shops · Datenspuren · Spontankäufe durch Ein-Klick-Kauf und „später bezahlen“ · Versandkosten, Wartezeit</td></tr>" +
          "<tr><td><strong>für Händler, Beschäftigte, Stadt und Umwelt</strong></td><td>kleine Händler können überall verkaufen · neue Arbeitsplätze in Lagern und bei Paketdiensten</td><td>Geschäfte in Innenstädten schließen · Zeitdruck für Paketboten und Lagerarbeiter · Rücksendungen, Verpackung und Lieferverkehr belasten die Umwelt</td></tr>" +
          "</tbody></table></div>" +
          '<div class="merk"><div class="t">Abwägen</div>Ob online oder im Laden besser ist, hängt vom Produkt ab: Bei Schuhen hilft Anprobieren, bei Technik der Preisvergleich. Wer bewusst einkauft, wägt Preis, Sicherheit, Beratung und Folgen für Umwelt und Stadt ab.</div>' },
        { titel: "Bezahlen im Netz: Wer trägt das Risiko?", html:
          '<p>Beim Online-Kauf hast du als Käufer <strong>zwei verschiedene Risiken</strong>: <strong>Geld verlieren</strong>, wenn der Shop nicht liefert, und <strong>Schulden machen</strong>, wenn du später mehr zahlen musst, als du hast.</p>' +
          '<div class="tabelle"><table><thead><tr><th>Zahlungsart</th><th>So läuft es</th><th>Risiko 1: Geld verlieren</th><th>Risiko 2: Schulden machen</th></tr></thead><tbody>' +
          "<tr><td><strong>Vorkasse (Überweisung)</strong></td><td>erst zahlen, dann Ware</td><td>hoch</td><td>keins</td></tr>" +
          "<tr><td><strong>Kauf auf Rechnung</strong></td><td>erst Ware, dann zahlen</td><td>gering</td><td>gering (Mahngebühren, wenn man es vergisst)</td></tr>" +
          "<tr><td><strong>PayPal</strong></td><td>PayPal zahlt, Geld kommt vom Konto</td><td>gering (Käuferschutz)</td><td>keins</td></tr>" +
          "<tr><td><strong>Kreditkarte</strong></td><td>Bank zahlt, Abbuchung am Monatsende</td><td>gering (Zahlung kann zurückgeholt werden)</td><td>mittel (Ausgaben sieht man erst später)</td></tr>" +
          "<tr><td><strong>Wero</strong></td><td>Geld geht sofort vom Konto zum Shop</td><td>mittel (Käuferschutz noch im Aufbau)</td><td>keins</td></tr>" +
          "<tr><td><strong>Buy now, pay later</strong></td><td>ein Anbieter zahlt, du später oder in Raten</td><td>gering</td><td>hoch (ist ein Kredit)</td></tr>" +
          "</tbody></table></div>" +
          '<p>Für den <strong>Shop</strong> ist es umgekehrt: Beim Kauf auf Rechnung riskiert er, dass der Kunde nicht zahlt.</p>' +
          '<div class="merk"><div class="t">„Später bezahlen“ ist ein Kredit</div>Seit dem <strong>20. November 2026</strong> gilt für viele Buy-now-pay-later-Angebote und Kleinkredite das Verbraucherkreditrecht: Der Anbieter muss vorher prüfen, ob du dir die Rückzahlung leisten kannst (Einnahmen und Ausgaben). Werbung darf das Risiko nicht verharmlosen.</div>' },
        { titel: "Widerrufen", html:
          "<p>Kaufst du online, per Telefon oder per Katalog bei einem <strong>Unternehmer</strong>, kannst du den Vertrag <strong>14 Tage lang ohne Grund widerrufen</strong>. Die Frist beginnt, wenn die Ware ankommt. Seit dem <strong>19. Juni 2026</strong> muss jeder Shop dafür eine gut sichtbare <mark>Widerrufsfunktion</mark> (Button oder Link) haben.</p>" +
          "<p><strong>Kein Widerrufsrecht</strong> gibt es z. B. bei Käufen von Privatleuten (z. B. auf einem Online-Flohmarkt oder in einer Kleinanzeigen-App), bei extra für dich angefertigter Ware, bei geöffneten versiegelten Hygieneartikeln und bei digitalen Inhalten (Download, In-Game-Käufe), wenn du dem sofortigen Start zugestimmt hast.</p>" +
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
        { id: "b6-wd", typ: "zuordnen", titel: "6.1 Widerruf möglich?", anleitung: "Entscheide, ob ein Widerruf möglich ist oder ob etwas anderes gilt.",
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
        { id: "b6-fs", typ: "zuordnen", titel: "6.2 Fake-Shop-Check", anleitung: "Ist das ein Warnzeichen oder spricht es eher für einen seriösen Shop?",
          kategorien: ["Warnzeichen", "eher seriös"],
          items: [
            ["Am Ende der Bestellung ist nur Vorkasse möglich.", 0], ["Das Impressum nennt Firma, Adresse, Telefon und Handelsregister.", 1],
            ["Markenschuhe kosten 75 % weniger als überall sonst.", 0], ["Das Gütesiegel führt per Klick zur Prüfseite des Siegel-Anbieters.", 1],
            ["Ein Countdown zeigt „Angebot endet in 9 Minuten“.", 0], ["Man kann auf Rechnung oder mit Bezahldienst zahlen.", 1],
            ["Im Internet finden sich viele Warnungen vor dem Shop.", 0], ["Die Adresse lautet www.adidas-sale-outlet24.top.", 0]
          ] },
        { id: "b6-mc", typ: "mc", titel: "6.3 Quiz: Sicher online einkaufen", fragen: [
            { f: "Bei welcher Zahlungsart riskiert der Käufer am ehesten, Geld zu verlieren?", a: ["Vorkasse", "Kauf auf Rechnung", "Lastschrift", "Bezahldienst mit Käuferschutz"], k: 0 },
            { f: "Warum ist „Buy now, pay later“ gefährlich?", a: ["Es ist ein Kredit: Man gibt Geld aus, das man noch nicht hat", "Die Ware wird nie geliefert", "Es ist verboten", "Man muss immer sofort bezahlen"], k: 0 },
            { f: "Wie lange kann man einen Online-Kauf bei einem Unternehmer ohne Grund widerrufen?", a: ["14 Tage", "2 Jahre", "3 Tage", "gar nicht"], k: 0 },
            { f: "Was musst du beim Widerruf über den Widerrufsbutton angeben?", a: ["Welchen Vertrag du widerrufst, z. B. die Bestellnummer", "Einen ausführlichen Grund", "Deine Kontonummer und dein Passwort", "Ein Foto der Ware"], k: 0 },
            { f: "Welches Recht gibt dir die DSGVO?", a: ["Auskunft über deine gespeicherten Daten und ihre Löschung", "Einen Rabatt bei jedem Einkauf", "Kostenlosen Versand", "Das Recht auf Garantie"], k: 0 },
            { f: "Was schützt am besten deine Daten im Cookie-Banner?", a: ["„Nur notwendige“ auswählen", "„Alle akzeptieren“ klicken", "Den Banner ignorieren", "Den Browser neu starten"], k: 0 }
          ] },
        { id: "b6-vr", typ: "zuordnen", titel: "6.4 Vorteil oder Risiko?", anleitung: "Ist die Aussage ein Vorteil oder ein Risiko des Online-Handels, und für wen?",
          kategorien: ["Vorteil für Käufer", "Risiko für Käufer", "Vorteil für Händler/Gesellschaft", "Risiko für Gesellschaft/Umwelt"],
          items: [
            ["Du kannst nachts um 23 Uhr noch Schulsachen bestellen.", 0], ["In drei Klicks findest du das günstigste Angebot.", 0],
            ["Die Jeans sieht auf dem Foto anders aus als in echt.", 1], ["Mit „später bezahlen“ bestellt man schnell mehr, als man sich leisten kann.", 1],
            ["Eine kleine Gronauer Rösterei verschickt ihren Kaffee in ganz Deutschland.", 2], ["In Logistikzentren entstehen neue Arbeitsplätze.", 2],
            ["Jede Rücksendung bedeutet zusätzliche Transporte und Verpackungsmüll.", 3], ["In der Fußgängerzone stehen immer mehr Läden leer.", 3]
          ] }
      ]
    },

    /* ================= ABSCHLUSSTEST ================= */
    {
      id: "test", kurz: "★ Abschlusstest",
      titel: "Abschlusstest: Verträge, Zahlungsarten und E-Commerce",
      untertitel: "Gemischte Aufgaben aus allen sechs Bausteinen",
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
            { f: "Wie lange gilt das Widerrufsrecht bei Online-Käufen?", a: ["14 Tage", "2 Jahre", "30 Tage", "8 Wochen"], k: 0 },
            { f: "Ist ein Preisschild im Schaufenster ein Antrag?", a: ["Nein, nur eine Aufforderung, selbst einen Antrag zu machen", "Ja, immer", "Nur bei Sonderangeboten", "Nur online"], k: 0 },
            { f: "Was ist der Unterschied zwischen Gewährleistung und Garantie?", a: ["Gewährleistung ist gesetzlich, Garantie ist freiwillig", "Garantie ist gesetzlich, Gewährleistung freiwillig", "Beides ist dasselbe", "Beides gibt es nur beim Hersteller"], k: 0 }
          ] },
        { id: "t-va", typ: "zuordnen", titel: "B Anwenden: Welcher Vertrag?", anleitung: "Ordne jeden Fall der Vertragsart zu.",
          kategorien: ["Kauf", "Miete", "Leihe", "Pacht", "Werkvertrag", "Arbeitsvertrag"],
          items: [
            ["Ein Landwirt nutzt gegen Geld eine Wiese und verkauft das Heu.", 3], ["Du lässt in der Werkstatt deinen Fahrradreifen flicken.", 4],
            ["Eine Studentin zahlt monatlich für ein WG-Zimmer.", 1], ["Lena leiht sich kostenlos das Tablet ihrer Schwester.", 2],
            ["Kai beginnt eine Ausbildung als Kfz-Mechatroniker.", 5], ["Mia kauft eine Jacke im Online-Shop.", 0]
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
        { id: "t-zahl", typ: "zuordnen", titel: "B Anwenden: Risiko beim Online-Kauf", anleitung: "Wer riskiert bei dieser Zahlungsart eher, Geld zu verlieren: Käufer oder Verkäufer?",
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
    ["Willenserklärung", "Äußerung, mit der jemand eine rechtliche Folge will, z. B. „Ich kaufe das.“"],
    ["Rechtsgeschäft", "Geschäft mit rechtlichen Folgen. Einseitig (Kündigung) oder zweiseitig (Vertrag)."],
    ["Eigentum", "Wem eine Sache rechtlich gehört. Besitz heißt dagegen nur, sie tatsächlich zu haben."],
    ["Übereignung", "Das Eigentum an einer Sache geht auf den anderen über (Kauf, Tausch, Schenkung)."],
    ["Überlassung", "Eine Sache wird nur auf Zeit zur Nutzung gegeben (Miete, Pacht, Leasing, Leihe)."],
    ["Pacht", "Eine Sache gegen Geld nutzen und die Erträge behalten, z. B. Acker oder Gaststätte."],
    ["Leihe", "Eine Sache kostenlos nutzen und dieselbe Sache zurückgeben."],
    ["Darlehen", "Geld oder Sachen nutzen und gleichartige zurückgeben, bei Geld meist mit Zinsen."],
    ["Werkvertrag", "Vertrag, bei dem ein bestimmter Erfolg geschuldet wird, z. B. eine Reparatur."],
    ["Dienstvertrag", "Vertrag, bei dem eine Tätigkeit, aber kein Erfolg geschuldet wird, z. B. Nachhilfe."],
    ["Einwilligung", "Zustimmung der Eltern vor dem Vertragsabschluss."],
    ["Genehmigung", "Zustimmung der Eltern nach dem Vertragsabschluss."],
    ["Sachmangel", "Die Ware ist nicht so wie vereinbart: Qualität, falsche Ware, zu wenig, falsche Werbeaussage, Montagefehler."],
    ["Rechtsmangel", "Ein anderer hat Rechte an der verkauften Sache, z. B. weil sie gestohlen war."],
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
