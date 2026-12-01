/* Inhalt: Unsere Wirtschaftsordnung – Wirtschaft Jg. 10 (Realschulzweig)
   Passend zur UE mit AB 01–16. Zahlen: Stand Dezember 2026, vor dem Einsatz prüfen. */
window.LP = {
  id: "wirtschaft-wirtschaftsordnung-10",
  kuerzel: "WO10",
  fach: "Wirtschaft",
  farbe: "#2f6e3a",
  farbeHell: "#e6f1e7",
  titel: "Unsere Wirtschaftsordnung",
  einleitung:
    "<p>Wie soll eine Gesellschaft ihre Wirtschaft organisieren? Hier wiederholst und übst du alles aus der Unterrichtseinheit – von Adam Smith und Karl Marx über die Soziale Marktwirtschaft bis zu den Problemen von heute.</p>" +
    "<p><strong>So gehst du vor:</strong> Lies in jedem Baustein zuerst die Infos, dann löse die Übungen. Du kannst jede Übung so oft wiederholen, wie du willst – gespeichert wird dein bestes Ergebnis. Am Ende prüfst du mit dem Abschlusstest, ob du fit für die Klassenarbeit bist.</p>",

  bausteine: [
    /* ================= BAUSTEIN 1 ================= */
    {
      id: "b1", infoblatt: "infoblatt/Infoblatt_B1_Wirtschaftsordnung.pdf", kurz: "1 Wirtschaftsordnungen",
      titel: "Baustein 1: Idealtypische Wirtschaftsordnungen",
      untertitel: "Grundfragen · Adam Smith und Karl Marx · Marktwirtschaft und Planwirtschaft",
      lernen: [
        { titel: "Warum braucht die Wirtschaft Regeln?", html:
          "<p>Die Bedürfnisse der Menschen sind fast unbegrenzt, die Güter aber <strong>knapp</strong>. Deshalb muss jede Gesellschaft drei <mark>Grundfragen</mark> beantworten:</p>" +
          "<ol><li><strong>Was</strong> wird produziert? (Welche Güter und wie viele?)</li><li><strong>Wie</strong> wird produziert? (Mit welchen Maschinen, Arbeitskräften, Rohstoffen?)</li><li><strong>Für wen</strong> wird produziert? (Wer bekommt die Güter?)</li></ol>" +
          '<div class="merk"><div class="t">Merke</div>Die <mark>Wirtschaftsordnung</mark> ist die Gesamtheit aller Regeln, nach denen in einem Land gewirtschaftet wird. Sie legt fest, wer die Grundfragen beantwortet: der Markt oder der Staat.</div>' },
        { titel: "Zwei Denker – zwei Ideen", html:
          '<div class="material"><h3>Adam Smith (1723–1790)</h3>Der schottische Wirtschaftswissenschaftler schrieb 1776 das Buch „Der Wohlstand der Nationen“. Seine Idee: Wenn jeder Mensch frei seinen eigenen Vorteil verfolgt, entsteht über den Markt Wohlstand für alle – so, als würde eine <strong>„unsichtbare Hand“</strong> alles lenken. Der Staat soll sich aus der Wirtschaft heraushalten und nur für Sicherheit, Recht und Ordnung sorgen.</div>' +
          '<div class="material"><h3>Karl Marx (1818–1883)</h3>Der deutsche Philosoph erlebte die Industrialisierung mit Hungerlöhnen, Kinderarbeit und Elend. Er kritisierte, dass die Besitzer der Fabriken (Kapitalisten) die Arbeiter ausbeuten. Seine Forderung: Die <strong>Produktionsmittel</strong> (Fabriken, Maschinen, Boden) sollen allen gemeinsam gehören. Auf seinen Ideen bauten später die Planwirtschaften der Sowjetunion und der DDR auf.</div>' },
        { titel: "Zwei Modelle im Vergleich", html:
          "<p>Aus den Ideen von Smith und Marx lassen sich zwei <mark>idealtypische</mark> Wirtschaftsordnungen ableiten. Idealtypisch heißt: Es sind gedachte Modelle. In Reinform gibt es sie in keinem Land – reale Wirtschaftsordnungen sind Mischformen.</p>" +
          '<div class="tabelle"><table><thead><tr><th>Ordnungselement</th><th>Freie Marktwirtschaft</th><th>Zentralverwaltungswirtschaft (Planwirtschaft)</th></tr></thead><tbody>' +
          "<tr><td><strong>Eigentum</strong> an Produktionsmitteln</td><td>Privateigentum</td><td>Gemeineigentum („Volkseigentum“)</td></tr>" +
          "<tr><td><strong>Planung</strong></td><td>dezentral: Haushalte und Unternehmen planen selbst</td><td>zentral: eine staatliche Planbehörde plant alles (z. B. Fünfjahrplan)</td></tr>" +
          "<tr><td><strong>Preisbildung</strong></td><td>am Markt durch Angebot und Nachfrage</td><td>Preise werden vom Staat festgelegt</td></tr>" +
          "<tr><td><strong>Wettbewerb</strong></td><td>Konkurrenz zwischen Unternehmen</td><td>kein Wettbewerb, staatliche Betriebe</td></tr>" +
          "<tr><td><strong>Ziel der Betriebe</strong></td><td>Gewinn</td><td>Erfüllung des Plans</td></tr>" +
          "<tr><td><strong>Rolle des Staates</strong></td><td>hält sich heraus, schützt Eigentum und Verträge</td><td>lenkt die gesamte Wirtschaft</td></tr>" +
          "<tr><td><strong>Freiheiten</strong></td><td>Berufs-, Gewerbe-, Vertrags- und Konsumfreiheit</td><td>stark eingeschränkt</td></tr>" +
          "</tbody></table></div>" },
        { titel: "Stärken und Schwächen", html:
          '<div class="tabelle"><table><thead><tr><th></th><th>Freie Marktwirtschaft</th><th>Planwirtschaft</th></tr></thead><tbody>' +
          "<tr><td><strong>Stärken</strong></td><td>Leistung lohnt sich, viele neue Ideen (Innovation), großes Warenangebot</td><td>stabile Preise, offiziell keine Arbeitslosigkeit, Grundversorgung für alle</td></tr>" +
          "<tr><td><strong>Schwächen</strong></td><td>große Unterschiede zwischen Arm und Reich, Gefahr von Monopolen, Umweltschäden, Arbeitslosigkeit in Krisen</td><td>Mangel an Waren und lange Wartezeiten, wenig Anreiz zur Leistung, kaum Innovation, wenig Freiheit</td></tr>" +
          "</tbody></table></div>" +
          '<div class="material"><strong>Fallbeispiel Deutschland 1949–1990:</strong> In der DDR galt die Planwirtschaft, in der Bundesrepublik die Soziale Marktwirtschaft. Auf ein Auto (Trabant) mussten Familien in der DDR oft mehr als zehn Jahre warten. In der Bundesrepublik waren Autos sofort zu kaufen – wenn man das Geld hatte.</div>' }
      ],
      uebungen: [
        { id: "b1-mc", typ: "mc", titel: "1.1 Quiz: Grundwissen", anleitung: "Wähle jeweils die richtige Antwort und klicke dann auf „Prüfen“.",
          fragen: [
            { f: "Warum muss jede Gesellschaft wirtschaftliche Grundfragen beantworten?", a: ["Weil Güter knapp sind, die Bedürfnisse aber fast unbegrenzt", "Weil es das Grundgesetz vorschreibt", "Weil es zu viele Güter gibt", "Weil der Staat Steuern braucht"], k: 0, e: "Knappheit ist der Grund: Nicht alle Wünsche können erfüllt werden. Also muss entschieden werden, was, wie und für wen produziert wird." },
            { f: "Welche Frage gehört NICHT zu den drei Grundfragen?", a: ["Wer regiert das Land?", "Was wird produziert?", "Wie wird produziert?", "Für wen wird produziert?"], k: 0, e: "Die drei Grundfragen lauten: Was? Wie? Für wen? Die Frage nach der Regierung ist eine politische Frage." },
            { f: "Was meinte Adam Smith mit der „unsichtbaren Hand“?", a: ["Der Markt lenkt den Eigennutz aller so, dass Wohlstand für alle entsteht", "Der Staat plant heimlich die Wirtschaft", "Die Kirche regelt die Preise", "Gewerkschaften verhandeln die Löhne"], k: 0, e: "Wenn jeder seinen Vorteil verfolgt, sorgen Angebot und Nachfrage dafür, dass am Ende alle profitieren – ohne dass jemand plant." },
            { f: "Was forderte Karl Marx?", a: ["Gemeineigentum an den Produktionsmitteln", "Möglichst wenig Staat", "Mehr Wettbewerb zwischen Fabriken", "Freie Preisbildung am Markt"], k: 0, e: "Marx wollte, dass Fabriken, Maschinen und Boden allen gemeinsam gehören, damit niemand mehr ausgebeutet wird." },
            { f: "Was bedeutet „idealtypisch“?", a: ["Ein gedachtes Modell, das es so in der Wirklichkeit nicht gibt", "Die beste Wirtschaftsordnung", "Eine Ordnung, die in Deutschland gilt", "Eine Ordnung ohne Staat"], k: 0, e: "Idealtypen sind vereinfachte Modelle. Echte Länder haben immer Mischformen." },
            { f: "Wie entstehen die Preise in einer Zentralverwaltungswirtschaft?", a: ["Eine staatliche Behörde legt sie fest", "Durch Angebot und Nachfrage", "Durch Verhandlungen zwischen Käufer und Verkäufer", "Durch Versteigerungen"], k: 0, e: "In der Planwirtschaft bestimmt der Staat die Preise. Sie zeigen deshalb nicht an, ob ein Gut knapp ist." }
          ] },
        { id: "b1-zu", typ: "zuordnen", titel: "1.2 Marktwirtschaft oder Planwirtschaft?", anleitung: "Ordne jedes Merkmal dem passenden Modell zu.",
          kategorien: ["Freie Marktwirtschaft", "Planwirtschaft"],
          items: [
            ["Fabriken gehören dem Staat.", 1], ["Unternehmen wollen Gewinn machen.", 0], ["Ein Fünfjahrplan legt fest, was produziert wird.", 1],
            ["Preise entstehen durch Angebot und Nachfrage.", 0], ["Betriebe konkurrieren um Kunden.", 0], ["Der Staat legt den Brotpreis fest.", 1],
            ["Jeder darf ein Unternehmen gründen.", 0], ["Das Ziel der Betriebe ist die Planerfüllung.", 1], ["Lange Wartezeiten auf ein Auto.", 1],
            ["Der Staat schützt vor allem Eigentum und Verträge.", 0]
          ] },
        { id: "b1-lt", typ: "luecke", titel: "1.3 Lückentext: Smith und Marx", anleitung: "Wähle in jeder Lücke das passende Wort.",
          text: "Adam Smith veröffentlichte [[1776|1848|1948]] sein Buch „Der Wohlstand der Nationen“.\nEr meinte, der [[Eigennutz|Staat|Plan]] jedes Einzelnen führe über den Markt zum Wohlstand aller.\nDer Staat sollte nur für [[Sicherheit und Recht|Preise und Löhne|Fabriken und Maschinen]] sorgen.\nKarl Marx kritisierte die [[Ausbeutung|Planung|Freiheit]] der Arbeiter in der Industrialisierung.\nEr forderte [[Gemeineigentum|Privateigentum|Wettbewerb]] an den Produktionsmitteln.\nSeine Ideen waren später die Grundlage für die [[Planwirtschaft|Marktwirtschaft|Soziale Marktwirtschaft]] in der DDR." }
      ]
    },

    /* ================= BAUSTEIN 2 ================= */
    {
      id: "b2", infoblatt: "infoblatt/Infoblatt_B2_Wirtschaftsordnung.pdf", kurz: "2 Soziale Marktwirtschaft",
      titel: "Baustein 2: Die Soziale Marktwirtschaft",
      untertitel: "Entstehung 1948 · Grundgesetz · marktkonforme Eingriffe · Aufgaben des Staates",
      lernen: [
        { titel: "1948: Ein Neuanfang", html:
          "<p>Nach dem Zweiten Weltkrieg herrschte in Deutschland große Not: Lebensmittel gab es nur auf Marken, viele Waren nur auf dem Schwarzmarkt. Am <strong>20. Juni 1948</strong> wurde in den Westzonen die <strong>D-Mark</strong> eingeführt (Währungsreform). Gleichzeitig hob <strong>Ludwig Erhard</strong> viele staatliche Preisvorschriften auf. Kurz darauf waren die Schaufenster wieder voll.</p>" +
          "<p>Ludwig Erhard wurde 1949 erster Wirtschaftsminister der Bundesrepublik. Den Begriff <mark>Soziale Marktwirtschaft</mark> prägte der Wirtschaftswissenschaftler <strong>Alfred Müller-Armack</strong>.</p>" +
          '<div class="merk"><div class="t">Merke: Die Grundidee</div>Die Soziale Marktwirtschaft verbindet die <strong>Freiheit des Marktes</strong> mit <strong>sozialem Ausgleich</strong>. Kurz gesagt: So viel Markt wie möglich, so viel Staat wie nötig. Erhards Ziel war „Wohlstand für alle“.</div>' },
        { titel: "Das Grundgesetz als Rahmen", html:
          "<p>Das Grundgesetz schreibt keine bestimmte Wirtschaftsordnung vor. Einige Grundrechte und Prinzipien setzen aber den Rahmen:</p>" +
          '<div class="tabelle"><table><thead><tr><th>Artikel</th><th>Inhalt</th><th>Bedeutung für die Wirtschaft</th></tr></thead><tbody>' +
          "<tr><td>Art. 2</td><td>Freie Entfaltung der Persönlichkeit</td><td>Vertragsfreiheit, Konsumfreiheit</td></tr>" +
          "<tr><td>Art. 9</td><td>Vereinigungs- und Koalitionsfreiheit</td><td>Gewerkschaften und Arbeitgeberverbände, Tarifautonomie</td></tr>" +
          "<tr><td>Art. 12</td><td>Berufsfreiheit</td><td>freie Wahl von Beruf und Arbeitsplatz, Gewerbefreiheit</td></tr>" +
          "<tr><td>Art. 14</td><td>Eigentum – „Eigentum verpflichtet.“</td><td>Privateigentum ist geschützt, soll aber auch der Allgemeinheit dienen</td></tr>" +
          "<tr><td>Art. 20</td><td>„sozialer Bundesstaat“</td><td>Sozialstaatsprinzip: Der Staat sorgt für sozialen Ausgleich</td></tr>" +
          "</tbody></table></div>" },
        { titel: "Die Säulen der Sozialen Marktwirtschaft", html:
          "<ul><li><strong>Privateigentum und Markt:</strong> Preise bilden sich durch Angebot und Nachfrage.</li>" +
          "<li><strong>Wettbewerb:</strong> Das <strong>Bundeskartellamt</strong> verhindert Kartelle (verbotene Preisabsprachen) und zu viel Marktmacht.</li>" +
          "<li><strong>Sozialstaat:</strong> Die fünf Sozialversicherungen – Kranken-, Pflege-, Renten-, Arbeitslosen- und Unfallversicherung – sichern gegen große Lebensrisiken ab. Wer kein Einkommen hat, bekommt Grundsicherung.</li>" +
          "<li><strong>Tarifautonomie:</strong> Gewerkschaften und Arbeitgeber handeln Löhne ohne den Staat aus.</li></ul>" +
          '<div class="merk"><div class="t">Merke: Wie darf der Staat eingreifen?</div><strong>Marktkonforme Eingriffe</strong> beeinflussen den Markt, aber die Preise bilden sich weiter durch Angebot und Nachfrage – z. B. Wohngeld, Kindergeld, Subventionen, Steuern oder ein CO₂-Preis.<br><strong>Nicht marktkonforme Eingriffe</strong> setzen den Preismechanismus außer Kraft, weil der Staat Preise oder Mengen festlegt – z. B. Höchstpreise (Mietpreisbremse) oder Mindestpreise (Mindestlohn).</div>' },
        { titel: "Aufgaben des Staates und öffentliche Güter", html:
          "<p>In der Sozialen Marktwirtschaft hat der Staat wichtige Aufgaben: Er setzt Regeln für den Wettbewerb, schützt Verbraucher, sorgt für sozialen Ausgleich, stützt die Wirtschaft in Krisen, schützt die Umwelt und stellt <mark>öffentliche Güter</mark> bereit.</p>" +
          '<div class="merk"><div class="t">Merke: Öffentliches Gut</div>Bei einem öffentlichen Gut kann <strong>niemand von der Nutzung ausgeschlossen</strong> werden, und die Nutzung durch eine Person <strong>schränkt andere nicht ein</strong>. Beispiele: Straßenbeleuchtung, Deiche, Landesverteidigung. Private Firmen bieten solche Güter nicht an, weil niemand freiwillig dafür bezahlen würde – man kann sie ja trotzdem nutzen (Trittbrettfahrer). Deshalb übernimmt der Staat sie und finanziert sie über Steuern.</div>' }
      ],
      uebungen: [
        { id: "b2-mc", typ: "mc", titel: "2.1 Quiz: Entstehung und Grundidee",
          fragen: [
            { f: "Welches Ereignis gilt als Startpunkt der Sozialen Marktwirtschaft?", a: ["Die Währungsreform 1948", "Der Mauerfall 1989", "Die Gründung der EU 1993", "Das Stabilitätsgesetz 1967"], k: 0, e: "Mit der Währungsreform im Juni 1948 und der Aufhebung vieler Preisvorschriften begann die Soziale Marktwirtschaft." },
            { f: "Wer prägte den Begriff „Soziale Marktwirtschaft“?", a: ["Alfred Müller-Armack", "Ludwig Erhard", "Karl Marx", "Adam Smith"], k: 0, e: "Der Begriff stammt von Alfred Müller-Armack. Ludwig Erhard setzte die Idee als Politiker um." },
            { f: "Welcher Satz beschreibt die Grundidee am besten?", a: ["So viel Markt wie möglich, so viel Staat wie nötig", "Der Staat plant alles", "Der Staat hält sich völlig heraus", "Alle verdienen gleich viel"], k: 0, e: "Freiheit des Marktes plus sozialer Ausgleich – das ist der Kern." },
            { f: "Welche Aufgabe hat das Bundeskartellamt?", a: ["Es schützt den Wettbewerb, z. B. vor Preisabsprachen", "Es legt die Löhne fest", "Es zahlt das Kindergeld aus", "Es druckt das Geld"], k: 0, e: "Kartelle schaden den Verbrauchern, weil die Preise künstlich hoch bleiben. Das Bundeskartellamt kann sie verbieten und Strafen verhängen." },
            { f: "Was gehört NICHT zu den fünf Sozialversicherungen?", a: ["Hausratversicherung", "Pflegeversicherung", "Unfallversicherung", "Arbeitslosenversicherung"], k: 0, e: "Die fünf Säulen sind Kranken-, Pflege-, Renten-, Arbeitslosen- und Unfallversicherung. Eine Hausratversicherung schließt man privat ab." },
            { f: "Was bedeutet Tarifautonomie?", a: ["Gewerkschaften und Arbeitgeber handeln Löhne ohne den Staat aus", "Der Staat legt alle Löhne fest", "Jeder Arbeitnehmer verhandelt allein", "Löhne werden ausgelost"], k: 0, e: "Die Tarifautonomie ist durch Art. 9 GG (Koalitionsfreiheit) geschützt." }
          ] },
        { id: "b2-gg", typ: "luecke", titel: "2.2 Grundgesetz: Welcher Artikel passt?", anleitung: "Ordne jedem Beispiel den passenden Artikel des Grundgesetzes zu.",
          text: "Lena darf selbst entscheiden, ob sie Mechatronikerin oder Erzieherin wird: [[Art. 12|Art. 14|Art. 20]]\nTom kauft sein Handy, wo er will, und schließt den Vertrag mit dem Anbieter seiner Wahl: [[Art. 2|Art. 9|Art. 12]]\nEine Gewerkschaft verhandelt mit den Arbeitgebern über höhere Löhne: [[Art. 9|Art. 2|Art. 14]]\nDie Bäckerei gehört Frau Yilmaz – niemand darf sie ihr einfach wegnehmen: [[Art. 14|Art. 12|Art. 20]]\nWer arbeitslos wird, bekommt Unterstützung vom Staat: [[Art. 20|Art. 9|Art. 2]]" },
        { id: "b2-mk", typ: "zuordnen", titel: "2.3 Marktkonform oder nicht?", anleitung: "Entscheide für jede Maßnahme. Tipp: Legt der Staat einen Preis fest?",
          kategorien: ["marktkonform", "nicht marktkonform"],
          items: [
            ["Familien mit wenig Einkommen bekommen Wohngeld.", 0], ["Die Miete darf bei Neuvermietung nur begrenzt über der Vergleichsmiete liegen (Mietpreisbremse).", 1],
            ["Es gilt ein gesetzlicher Mindestlohn.", 1, "der Staat legt eine Preisuntergrenze für Arbeit fest"], ["Der Staat erhebt einen CO₂-Preis auf Benzin und Heizöl.", 0],
            ["Eltern bekommen Kindergeld.", 0], ["Der Staat legt einen festen Höchstpreis für Brot fest.", 1],
            ["Ein Unternehmen bekommt eine Subvention für eine neue Fabrik.", 0], ["Der Staat bestimmt, wie viele Autos hergestellt werden dürfen.", 1]
          ] },
        { id: "b2-og", typ: "zuordnen", titel: "2.4 Öffentliches Gut oder nicht?", anleitung: "Frage dich: Kann man jemanden von der Nutzung ausschließen?",
          kategorien: ["öffentliches Gut", "kein öffentliches Gut"],
          items: [
            ["Straßenbeleuchtung", 0], ["Deich an der Nordsee", 0], ["Landesverteidigung durch die Bundeswehr", 0],
            ["Smartphone", 1], ["Kinokarte", 1, "wer nicht bezahlt, kommt nicht hinein"], ["Pizza", 1]
          ] }
      ],
      danach: [
        { titel: "Soll der Staat eingreifen? Denk-Aufgabe", html:
          "<p>Die Mieten in Großstädten steigen stark. Zwei Vorschläge: <strong>A</strong> – eine Mietpreisbremse begrenzt die Miete. <strong>B</strong> – Haushalte mit wenig Geld bekommen mehr Wohngeld.</p><p>Welcher Vorschlag ist marktkonform? Welche Folgen könnte jeder Vorschlag für Mieter und Vermieter haben? Notiere deine Gedanken.</p>",
          notiz: "b2-miete" }
      ]
    },

    /* ================= BAUSTEIN 3 ================= */
    {
      id: "b3", infoblatt: "infoblatt/Infoblatt_B3_Wirtschaftsordnung.pdf", kurz: "3 Magisches Sechseck",
      titel: "Baustein 3: Das magische Viereck und Sechseck",
      untertitel: "Stabilitätsgesetz 1967 · Ziele und Messgrößen · Zielbeziehungen · Datenauswertung",
      lernen: [
        { titel: "Das Stabilitätsgesetz von 1967", html:
          "<p>1966/67 erlebte die Bundesrepublik ihre erste Wirtschaftskrise (Rezession). Die Politik beschloss daraufhin 1967 das <strong>Stabilitätsgesetz</strong>. Es verpflichtet Bund und Länder, vier Ziele gleichzeitig anzustreben:</p>" +
          '<div class="tabelle"><table><thead><tr><th>Ziel</th><th>Messgröße</th><th>Richtwert</th></tr></thead><tbody>' +
          "<tr><td><strong>Stabilität des Preisniveaus</strong></td><td>Inflationsrate (Verbraucherpreisindex)</td><td>etwa 2 % pro Jahr (Ziel der Europäischen Zentralbank)</td></tr>" +
          "<tr><td><strong>Hoher Beschäftigungsstand</strong></td><td>Arbeitslosenquote</td><td>möglichst niedrig</td></tr>" +
          "<tr><td><strong>Außenwirtschaftliches Gleichgewicht</strong></td><td>Außenbeitrag bzw. Leistungsbilanzsaldo (Exporte minus Importe)</td><td>möglichst ausgeglichen</td></tr>" +
          "<tr><td><strong>Stetiges und angemessenes Wirtschaftswachstum</strong></td><td>Veränderung des realen Bruttoinlandsprodukts (BIP)</td><td>gleichmäßig, ohne starke Schwankungen</td></tr>" +
          "</tbody></table></div>" +
          '<div class="merk"><div class="t">Merke: Warum „magisch“?</div>Alle Ziele gleichzeitig zu erreichen, gelingt fast nie – das wäre wie Zauberei. Deshalb spricht man vom <mark>magischen Viereck</mark>.</div>' },
        { titel: "Vom Viereck zum Sechseck", html:
          "<p>Später kamen zwei Ziele hinzu, die nicht im Stabilitätsgesetz stehen, aber heute als sehr wichtig gelten. Zusammen bilden sie das <mark>magische Sechseck</mark>:</p>" +
          "<ul><li><strong>Gerechte Einkommens- und Vermögensverteilung</strong> – gemessen z. B. mit der Armutsgefährdungsquote oder dem Gini-Koeffizienten.</li>" +
          "<li><strong>Erhaltung einer lebenswerten Umwelt</strong> – gemessen z. B. am Ausstoß von Treibhausgasen (CO₂).</li></ul>" },
        { titel: "Wie hängen die Ziele zusammen?", html:
          '<div class="tabelle"><table><thead><tr><th>Zielbeziehung</th><th>Bedeutung</th><th>Beispiel</th></tr></thead><tbody>' +
          "<tr><td><strong>Zielharmonie</strong></td><td>Wird ein Ziel erreicht, hilft das auch einem anderen.</td><td>Die Wirtschaft wächst → Unternehmen stellen mehr Leute ein → die Arbeitslosigkeit sinkt.</td></tr>" +
          "<tr><td><strong>Zielkonflikt</strong></td><td>Wird ein Ziel erreicht, schadet das einem anderen.</td><td>Die Wirtschaft wächst → es wird mehr produziert und transportiert → mehr CO₂-Ausstoß.</td></tr>" +
          "<tr><td><strong>Zielneutralität</strong></td><td>Die Ziele beeinflussen sich nicht.</td><td>selten, meist hängen die Ziele irgendwie zusammen</td></tr>" +
          "</tbody></table></div>" },
        { titel: "Wie steht Deutschland da?", html:
          '<div class="tabelle"><table><thead><tr><th>Messgröße</th><th>2023</th><th>2024</th><th>2025</th></tr></thead><tbody>' +
          "<tr><td>Wachstum des realen BIP</td><td>−0,9 %</td><td>−0,5 %</td><td>+0,2 %</td></tr>" +
          "<tr><td>Inflationsrate</td><td>5,9 %</td><td>2,2 %</td><td>2,2 %</td></tr>" +
          "<tr><td>Arbeitslosenquote</td><td>5,7 %</td><td>6,0 %</td><td>6,3 %</td></tr>" +
          "</tbody></table></div>" +
          '<p class="quelle">Quellen: Statistisches Bundesamt (Destatis), Bundesagentur für Arbeit; Jahreswerte. Stand: Dezember 2026.</p>' }
      ],
      uebungen: [
        { id: "b3-mg", typ: "luecke", titel: "3.1 Ziel und Messgröße", anleitung: "Wähle zu jedem Ziel die passende Messgröße.",
          text: "Stabilität des Preisniveaus: [[Inflationsrate|Arbeitslosenquote|CO₂-Ausstoß]]\nHoher Beschäftigungsstand: [[Arbeitslosenquote|Inflationsrate|Gini-Koeffizient]]\nAußenwirtschaftliches Gleichgewicht: [[Außenbeitrag (Exporte minus Importe)|reales BIP|Arbeitslosenquote]]\nStetiges Wirtschaftswachstum: [[Veränderung des realen BIP|Inflationsrate|Außenbeitrag (Exporte minus Importe)]]\nGerechte Einkommensverteilung: [[Gini-Koeffizient|CO₂-Ausstoß|Inflationsrate]]\nLebenswerte Umwelt: [[CO₂-Ausstoß|reales BIP|Gini-Koeffizient]]" },
        { id: "b3-zb", typ: "zuordnen", titel: "3.2 Harmonie oder Konflikt?", anleitung: "Entscheide, welche Zielbeziehung beschrieben wird.",
          kategorien: ["Zielharmonie", "Zielkonflikt"],
          items: [
            ["Die Wirtschaft wächst, Betriebe stellen neue Mitarbeiter ein.", 0], ["Mehr Produktion in Fabriken erhöht den CO₂-Ausstoß.", 1],
            ["Weil fast alle Arbeit haben, steigt die Nachfrage stark – die Preise steigen.", 1], ["Weniger Arbeitslose bedeuten mehr Einkommen und dadurch gerechtere Verteilung.", 0],
            ["Eine neue Autobahn bringt Wachstum, zerstört aber Natur.", 1], ["Investitionen in Solaranlagen schaffen Arbeitsplätze und senken den CO₂-Ausstoß.", 0]
          ] },
        { id: "b3-mc", typ: "mc", titel: "3.3 Quiz: Stabilitätsgesetz", fragen: [
            { f: "Wann wurde das Stabilitätsgesetz beschlossen?", a: ["1967", "1948", "1990", "2002"], k: 0, e: "Nach der ersten Rezession 1966/67 wurde 1967 das Stabilitätsgesetz beschlossen." },
            { f: "Welches Ziel steht NICHT im Stabilitätsgesetz?", a: ["Erhaltung einer lebenswerten Umwelt", "Hoher Beschäftigungsstand", "Stabilität des Preisniveaus", "Außenwirtschaftliches Gleichgewicht"], k: 0, e: "Umwelt und gerechte Verteilung wurden später ergänzt – daraus wurde das magische Sechseck." },
            { f: "Warum heißt das Viereck „magisch“?", a: ["Weil es kaum gelingt, alle Ziele gleichzeitig zu erreichen", "Weil es ein Zauberer erfunden hat", "Weil die Ziele geheim sind", "Weil es vier Ecken hat"], k: 0, e: "Zwischen den Zielen gibt es oft Konflikte – alle gleichzeitig zu erreichen, wäre wie Zauberei." },
            { f: "Welche Inflationsrate strebt die Europäische Zentralbank an?", a: ["etwa 2 %", "0 %", "etwa 5 %", "etwa 10 %"], k: 0, e: "Die EZB strebt mittelfristig eine Inflationsrate von 2 % an. Leicht steigende Preise gelten als gesund." }
          ] },
        { id: "b3-da", typ: "mc", titel: "3.4 Datenauswertung: Wie steht Deutschland da?", anleitung: "Nutze die Tabelle unten.",
          material: '<div class="tabelle"><table><thead><tr><th>Messgröße</th><th>2023</th><th>2024</th><th>2025</th></tr></thead><tbody><tr><td>Wachstum des realen BIP</td><td>−0,9 %</td><td>−0,5 %</td><td>+0,2 %</td></tr><tr><td>Inflationsrate</td><td>5,9 %</td><td>2,2 %</td><td>2,2 %</td></tr><tr><td>Arbeitslosenquote</td><td>5,7 %</td><td>6,0 %</td><td>6,3 %</td></tr></tbody></table></div><p class="quelle">Quellen: Destatis, Bundesagentur für Arbeit. Stand: Dezember 2026.</p>',
          fragen: [
            { f: "In welchem Jahr war das Ziel Preisstabilität am weitesten verfehlt?", a: ["2023", "2024", "2025"], k: 0, e: "2023 lag die Inflation mit 5,9 % fast dreimal so hoch wie das Ziel von 2 %." },
            { f: "Was zeigt das BIP-Wachstum von −0,9 % und −0,5 % in den Jahren 2023 und 2024?", a: ["Die Wirtschaftsleistung ist geschrumpft", "Die Wirtschaft ist stark gewachsen", "Die Preise sind gesunken", "Die Arbeitslosigkeit ist gesunken"], k: 0, e: "Ein negatives Wachstum heißt: Die Wirtschaft hat weniger produziert als im Vorjahr." },
            { f: "Wie hat sich die Arbeitslosenquote von 2023 bis 2025 entwickelt?", a: ["Sie ist gestiegen", "Sie ist gesunken", "Sie ist gleich geblieben"], k: 0, e: "Von 5,7 % auf 6,3 % – das Ziel „hoher Beschäftigungsstand“ wurde schlechter erreicht." },
            { f: "Welche Zielbeziehung erkennst du zwischen Wachstum und Beschäftigung?", a: ["Zielharmonie: schwaches Wachstum und steigende Arbeitslosigkeit gehen zusammen", "Zielkonflikt: Mehr Wachstum führt zu mehr Arbeitslosigkeit", "Zielneutralität: Die Werte haben nichts miteinander zu tun"], k: 0, e: "Wächst die Wirtschaft kaum, stellen Unternehmen weniger ein – Wachstum und Beschäftigung hängen harmonisch zusammen." },
            { f: "Welches Ziel wurde 2025 am ehesten erreicht?", a: ["Stabilität des Preisniveaus", "Hoher Beschäftigungsstand", "Stetiges und angemessenes Wachstum"], k: 0, e: "Mit 2,2 % lag die Inflation nahe am Zielwert von 2 %. Wachstum (+0,2 %) und Beschäftigung blieben schwach." }
          ] }
      ]
    },

    /* ================= BAUSTEIN 4 ================= */
    {
      id: "b4", infoblatt: "infoblatt/Infoblatt_B4_Wirtschaftsordnung.pdf", kurz: "4 Probleme",
      titel: "Baustein 4: Probleme der Sozialen Marktwirtschaft",
      untertitel: "Arbeitslosigkeit · Inflation · demografischer Wandel · Klima und Energie",
      lernen: [
        { titel: "Arbeitslosigkeit", html:
          '<div class="tabelle"><table><thead><tr><th>Form</th><th>Ursache</th><th>Beispiel</th></tr></thead><tbody>' +
          "<tr><td><strong>friktionelle</strong> Arbeitslosigkeit</td><td>kurze Zeit zwischen zwei Jobs (Such- oder Wechselarbeitslosigkeit)</td><td>Ein Koch kündigt und findet nach sechs Wochen eine neue Stelle.</td></tr>" +
          "<tr><td><strong>saisonale</strong> Arbeitslosigkeit</td><td>abhängig von der Jahreszeit</td><td>Ein Bauarbeiter hat bei Frost keine Arbeit; Eisverkäufer im Winter.</td></tr>" +
          "<tr><td><strong>konjunkturelle</strong> Arbeitslosigkeit</td><td>schwache Wirtschaftslage, weniger Nachfrage</td><td>In einer Krise werden weniger Autos verkauft, Zulieferer entlassen Personal.</td></tr>" +
          "<tr><td><strong>strukturelle</strong> Arbeitslosigkeit</td><td>dauerhafter Wandel: Branchen schrumpfen, neue Technik, Qualifikation passt nicht mehr</td><td>Bergleute nach dem Ende des Steinkohlebergbaus; Jobs fallen durch Automatisierung weg.</td></tr>" +
          "</tbody></table></div>" +
          "<p><strong>Folgen:</strong> Betroffene haben weniger Geld und leiden oft unter fehlender Anerkennung. Der Staat nimmt weniger Steuern und Beiträge ein und muss mehr ausgeben. <strong>Gegenmaßnahmen:</strong> Weiterbildung und Umschulung, Vermittlung durch die Agentur für Arbeit, Konjunkturprogramme.</p>" },
        { titel: "Inflation", html:
          "<p>Steigen die Preise allgemein, sinkt die <mark>Kaufkraft</mark>: Für dasselbe Geld bekommt man weniger. 2022 und 2023 stiegen die Preise in Deutschland stark, vor allem wegen teurer Energie nach dem russischen Angriff auf die Ukraine. Besonders betroffen sind Menschen mit wenig Einkommen und Sparer. Die Europäische Zentralbank bekämpft Inflation, indem sie die <strong>Leitzinsen erhöht</strong>: Kredite werden teurer, es wird weniger gekauft, der Preisanstieg bremst ab.</p>" },
        { titel: "Demografischer Wandel", html:
          "<p>Die Menschen werden älter, und es werden weniger Kinder geboren. Das trifft die <strong>Rentenversicherung</strong>: Sie funktioniert im <mark>Umlageverfahren</mark> – die Beiträge der heute Beschäftigten werden sofort an die heutigen Rentner ausgezahlt (Generationenvertrag). Kommen auf einen Rentner immer weniger Beitragszahler, müssen die Beiträge steigen oder die Renten fallen geringer aus. Zugleich fehlen Fachkräfte. Diskutiert werden z. B. längeres Arbeiten, mehr Zuwanderung von Fachkräften und mehr private Vorsorge.</p>" },
        { titel: "Klima und Energie", html:
          "<p>Wer Kohle, Öl oder Gas verbrennt, schadet dem Klima. Für diese Schäden zahlt aber nicht der Verursacher, sondern die Allgemeinheit (<mark>externe Kosten</mark>). Deshalb gibt es in Deutschland seit 2021 einen <strong>CO₂-Preis</strong> auf Benzin, Diesel, Heizöl und Gas. Klimaschädliches Verhalten wird teurer, klimafreundliches lohnt sich mehr. Der CO₂-Preis ist <strong>marktkonform</strong>: Der Staat setzt einen Anreiz, aber Verbraucher und Unternehmen entscheiden selbst. Problem: Menschen mit wenig Einkommen werden stärker belastet – ein Ausgleich wird deshalb diskutiert.</p>" }
      ],
      uebungen: [
        { id: "b4-al", typ: "zuordnen", titel: "4.1 Welche Form der Arbeitslosigkeit?", anleitung: "Ordne jedes Beispiel einer Form zu.",
          kategorien: ["friktionell", "saisonal", "konjunkturell", "strukturell"],
          items: [
            ["Eine Verkäuferin zieht um und sucht drei Wochen lang eine neue Stelle.", 0], ["Ein Dachdecker hat im Januar wegen Schnee keine Aufträge.", 1],
            ["Wegen einer Wirtschaftskrise entlässt ein Möbelhersteller 50 Beschäftigte.", 2], ["Ein Werk für Verbrennungsmotoren schließt, weil nur noch E-Autos gebaut werden.", 3],
            ["Eine Kellnerin in einem Ostsee-Hotel ist im Winter ohne Job.", 1], ["Kassierer verlieren ihre Stelle, weil Supermärkte Selbstbedienungskassen aufstellen.", 3],
            ["Ein Mechatroniker wechselt den Betrieb und überbrückt einen Monat.", 0], ["Weil die Menschen sparen, sinken die Umsätze im Handel und Läden bauen Personal ab.", 2]
          ] },
        { id: "b4-mc", typ: "mc", titel: "4.2 Quiz: Inflation, Demografie, Klima", fragen: [
            { f: "Was passiert bei Inflation mit der Kaufkraft des Geldes?", a: ["Sie sinkt", "Sie steigt", "Sie bleibt gleich"], k: 0, e: "Wenn die Preise steigen, bekommt man für dasselbe Geld weniger Waren." },
            { f: "Wie bekämpft die Europäische Zentralbank eine hohe Inflation?", a: ["Sie erhöht die Leitzinsen", "Sie druckt mehr Geld", "Sie senkt die Steuern", "Sie legt Höchstpreise fest"], k: 0, e: "Höhere Zinsen machen Kredite teurer. Es wird weniger gekauft und investiert, die Preise steigen langsamer." },
            { f: "Was bedeutet Umlageverfahren bei der Rente?", a: ["Die Beiträge der Beschäftigten werden direkt an die heutigen Rentner ausgezahlt", "Jeder spart nur für sich selbst", "Der Staat zahlt alle Renten aus Steuern", "Die Rente wird per Los verteilt"], k: 0, e: "Das ist der Generationenvertrag: Die Jungen zahlen für die Alten – und hoffen, dass später die nächste Generation für sie zahlt." },
            { f: "Warum gerät die Rentenversicherung durch den demografischen Wandel unter Druck?", a: ["Auf jeden Rentner kommen immer weniger Beitragszahler", "Es gibt immer mehr junge Menschen", "Die Menschen sterben früher", "Die Löhne sind zu hoch"], k: 0, e: "Mehr ältere und weniger junge Menschen bedeuten: weniger Einzahler, mehr Empfänger." },
            { f: "Was sind „externe Kosten“?", a: ["Kosten, die nicht der Verursacher, sondern die Allgemeinheit trägt", "Kosten für Waren aus dem Ausland", "Kosten für Werbung", "Steuern, die ein Unternehmen zahlt"], k: 0, e: "Beispiel: Klimaschäden durch CO₂-Ausstoß zahlt nicht der, der sie verursacht, sondern die Gesellschaft." },
            { f: "Warum ist der CO₂-Preis ein marktkonformer Eingriff?", a: ["Er verteuert CO₂, aber Verbraucher und Unternehmen entscheiden selbst, wie sie reagieren", "Er verbietet Autos mit Verbrennungsmotor", "Er legt fest, wie viel jeder tanken darf", "Er schafft den Markt für Energie ab"], k: 0, e: "Der Preismechanismus bleibt erhalten – der Staat setzt nur einen Anreiz über den Preis." }
          ] },
        { id: "b4-lt", typ: "luecke", titel: "4.3 Lückentext: Der Generationenvertrag",
          text: "Die gesetzliche Rente funktioniert im [[Umlageverfahren|Kapitaldeckungsverfahren|Planverfahren]].\nDie Beiträge der [[Beschäftigten|Rentner|Schüler]] werden direkt an die heutigen Rentner ausgezahlt.\nWeil die Menschen immer [[älter|jünger|ärmer]] werden und weniger Kinder geboren werden, gibt es immer mehr Rentner.\nAuf jeden Rentner kommen deshalb [[weniger|mehr|gleich viele]] Beitragszahler.\nDie Folge: Die Beiträge müssen [[steigen|sinken|wegfallen]] oder die Renten fallen niedriger aus." }
      ]
    },

    /* ================= ABSCHLUSSTEST ================= */
    {
      id: "test", kurz: "★ Abschlusstest",
      titel: "Abschlusstest: Fit für die Klassenarbeit?",
      untertitel: "Gemischte Aufgaben aus allen vier Bausteinen",
      lernen: [
        { html: "<p>Hier kannst du prüfen, ob du für die Klassenarbeit bereit bist. Die Aufgaben sind ähnlich aufgebaut wie die Teile der Klassenarbeit: <strong>Grundwissen</strong>, <strong>Anwenden</strong> und <strong>Beurteilen</strong>. Schaffst du überall mindestens 80 %, bist du gut vorbereitet.</p>" }
      ],
      uebungen: [
        { id: "t-mc", typ: "mc", titel: "A Grundwissen", fragen: [
            { f: "Wer beantwortet in der freien Marktwirtschaft die Frage „Was wird produziert?“", a: ["Der Markt – Haushalte und Unternehmen entscheiden selbst", "Eine staatliche Planbehörde", "Die Gewerkschaften", "Das Bundeskartellamt"], k: 0 },
            { f: "Welches Ordnungselement passt zur Planwirtschaft?", a: ["Gemeineigentum an Produktionsmitteln", "Gewinnstreben", "Wettbewerb", "Freie Preisbildung"], k: 0 },
            { f: "Was verbindet die Soziale Marktwirtschaft?", a: ["Freiheit des Marktes und sozialen Ausgleich", "Planwirtschaft und Diktatur", "Freie Marktwirtschaft ohne Staat", "Gleiche Löhne für alle"], k: 0 },
            { f: "Welche Messgröße gehört zum Ziel „Stabilität des Preisniveaus“?", a: ["Inflationsrate", "Arbeitslosenquote", "Außenbeitrag", "Gini-Koeffizient"], k: 0 },
            { f: "Welche beiden Ziele erweitern das Viereck zum Sechseck?", a: ["Gerechte Einkommensverteilung und lebenswerte Umwelt", "Hohe Löhne und niedrige Steuern", "Wachstum und Preisstabilität", "Export und Import"], k: 0 },
            { f: "Welcher Artikel des Grundgesetzes enthält das Sozialstaatsprinzip?", a: ["Art. 20", "Art. 12", "Art. 14", "Art. 9"], k: 0 }
          ] },
        { id: "t-land", typ: "zuordnen", titel: "B Anwenden: Länder einordnen", anleitung: "Welchem Modell kommt die Wirtschaftsordnung am nächsten?",
          kategorien: ["eher Marktwirtschaft", "eher Planwirtschaft"],
          items: [
            ["Nordkorea", 1], ["Bundesrepublik Deutschland heute", 0], ["DDR (1949–1990)", 1], ["USA", 0], ["Sowjetunion", 1], ["Schweiz", 0]
          ] },
        { id: "t-anw", typ: "mc", titel: "B Anwenden: Fälle", fragen: [
            { f: "Der Staat zahlt Familien mit wenig Geld einen Zuschuss zur Miete. Das ist …", a: ["ein marktkonformer Eingriff", "ein nicht marktkonformer Eingriff", "kein Eingriff in den Markt"], k: 0 },
            { f: "Warum baut kein privates Unternehmen Deiche an der Küste?", a: ["Niemand kann von ihrem Schutz ausgeschlossen werden, also zahlt niemand freiwillig", "Deiche sind verboten", "Deiche sind zu günstig", "Der Staat verbietet privaten Deichbau"], k: 0 },
            { f: "Die Wirtschaft wächst stark, die Preise steigen dadurch kräftig. Welche Zielbeziehung liegt vor?", a: ["Zielkonflikt zwischen Wachstum und Preisstabilität", "Zielharmonie", "Zielneutralität"], k: 0 },
            { f: "Eine Fabrik für Fernseher schließt, weil die Geräte billiger in Asien gebaut werden. Die Beschäftigten sind …", a: ["strukturell arbeitslos", "saisonal arbeitslos", "friktionell arbeitslos", "nicht arbeitslos"], k: 0 },
            { f: "Zwei große Tankstellenketten sprechen heimlich ihre Preise ab. Wer greift ein?", a: ["Das Bundeskartellamt", "Die Bundesagentur für Arbeit", "Die Rentenversicherung", "Die Gewerkschaft"], k: 0 },
            { f: "Die Arbeitslosenquote steigt von 5,7 % auf 6,3 %. Was bedeutet das?", a: ["Das Ziel „hoher Beschäftigungsstand“ wird schlechter erreicht", "Das Ziel wird besser erreicht", "Die Preise sinken", "Die Wirtschaft wächst stark"], k: 0 }
          ] },
        { id: "t-mil", typ: "zuordnen", titel: "C Beurteilen: Mindestlohn abschaffen?", anleitung: "Sortiere die Argumente: Sprechen sie FÜR oder GEGEN die Abschaffung des Mindestlohns?",
          kategorien: ["für die Abschaffung", "gegen die Abschaffung"],
          items: [
            ["Ohne Mindestlohn könnten Betriebe mehr einfache Jobs anbieten.", 0], ["Der Mindestlohn schützt vor Hungerlöhnen.", 1],
            ["Wer Vollzeit arbeitet, soll davon leben können.", 1], ["Löhne sollen Gewerkschaften und Arbeitgeber aushandeln, nicht der Staat.", 0],
            ["Höhere Löhne bedeuten mehr Kaufkraft und stärken die Nachfrage.", 1], ["Kleine Betriebe müssen wegen höherer Lohnkosten ihre Preise erhöhen.", 0]
          ] }
      ],
      danach: [
        { titel: "C Beurteilen: Schreibe deine Stellungnahme", html:
          "<p><strong>Aufgabe:</strong> Ein Politiker fordert: „Der Mindestlohn sollte abgeschafft werden.“ <strong>Nimm Stellung</strong> zu dieser Forderung.</p>" +
          '<div class="merk"><div class="t">So baust du eine Stellungnahme auf</div><ol style="margin:0;padding-left:1.2em"><li><strong>Einleitung:</strong> Worum geht es? Was ist der Mindestlohn?</li><li><strong>Argumente dafür</strong> mit Begründung und Beispiel</li><li><strong>Argumente dagegen</strong> mit Begründung und Beispiel</li><li><strong>Fazit:</strong> Deine eigene Meinung – begründet. Beziehe dich auf die stärksten Argumente.</li></ol></div>',
          notiz: "t-stellung" }
      ]
    }
  ],

  glossar: [
    ["Wirtschaftsordnung", "Gesamtheit aller Regeln, nach denen in einem Land gewirtschaftet wird."],
    ["Knappheit", "Die Güter reichen nicht aus, um alle Bedürfnisse zu erfüllen. Deshalb muss man wirtschaften."],
    ["Freie Marktwirtschaft", "Idealtypische Ordnung: Privateigentum, Wettbewerb, Preise durch Angebot und Nachfrage, der Staat hält sich heraus."],
    ["Zentralverwaltungswirtschaft", "Idealtypische Ordnung (Planwirtschaft): Gemeineigentum, eine staatliche Behörde plant Produktion und Preise."],
    ["Produktionsmittel", "Alles, was man zum Herstellen von Gütern braucht: Fabriken, Maschinen, Boden."],
    ["Unsichtbare Hand", "Bild von Adam Smith: Der Markt lenkt den Eigennutz aller so, dass Wohlstand für alle entsteht."],
    ["Soziale Marktwirtschaft", "Wirtschaftsordnung der Bundesrepublik seit 1948: freier Markt mit sozialem Ausgleich durch den Staat."],
    ["Währungsreform", "Einführung der D-Mark am 20. Juni 1948 in den Westzonen; Startpunkt der Sozialen Marktwirtschaft."],
    ["Sozialstaatsprinzip", "Art. 20 GG: Der Staat sorgt für sozialen Ausgleich und soziale Sicherheit."],
    ["Tarifautonomie", "Gewerkschaften und Arbeitgeber handeln Löhne und Arbeitsbedingungen ohne den Staat aus."],
    ["Kartell", "Verbotene Absprache von Unternehmen, z. B. über Preise. Das Bundeskartellamt geht dagegen vor."],
    ["Marktkonformer Eingriff", "Staatliche Maßnahme, bei der sich die Preise weiter durch Angebot und Nachfrage bilden (z. B. Wohngeld, CO₂-Preis)."],
    ["Nicht marktkonformer Eingriff", "Der Staat setzt den Preismechanismus außer Kraft, z. B. durch Höchst- oder Mindestpreise."],
    ["Öffentliches Gut", "Gut, von dessen Nutzung niemand ausgeschlossen werden kann und bei dem die Nutzung andere nicht einschränkt (z. B. Deich)."],
    ["Stabilitätsgesetz", "Gesetz von 1967 mit den vier Zielen des magischen Vierecks."],
    ["Magisches Viereck", "Preisstabilität, hoher Beschäftigungsstand, außenwirtschaftliches Gleichgewicht, stetiges Wachstum."],
    ["Magisches Sechseck", "Magisches Viereck plus gerechte Einkommensverteilung und lebenswerte Umwelt."],
    ["Inflationsrate", "Prozentualer Anstieg des Preisniveaus gegenüber dem Vorjahr."],
    ["Bruttoinlandsprodukt (BIP)", "Wert aller Waren und Dienstleistungen, die in einem Jahr im Inland hergestellt werden. Real = ohne Preissteigerungen."],
    ["Zielkonflikt", "Das Erreichen eines Ziels erschwert das Erreichen eines anderen."],
    ["Zielharmonie", "Das Erreichen eines Ziels unterstützt ein anderes."],
    ["Strukturelle Arbeitslosigkeit", "Arbeitslosigkeit durch dauerhaften Wandel, z. B. neue Technik oder schrumpfende Branchen."],
    ["Konjunkturelle Arbeitslosigkeit", "Arbeitslosigkeit durch eine schwache Wirtschaftslage."],
    ["Umlageverfahren", "Die Rentenbeiträge der Beschäftigten werden direkt an die heutigen Rentner ausgezahlt (Generationenvertrag)."],
    ["Externe Kosten", "Kosten, die nicht der Verursacher trägt, sondern die Allgemeinheit, z. B. Klimaschäden."]
  ]
};
