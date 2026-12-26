---
layout: ../layouts/LegalLayout.astro
title: Datenschutzerklärung
description: Wie miszori.dev, alle Subdomains und die CANIS-Website mit Personendaten umgehen.
lang: de
updated: Stand 26. Dezember 2026
other:
  href: /privacy/
  lang: en
  label: English
---

Diese Erklärung gilt für [miszori.dev](https://miszori.dev) und alle Websites und Apps auf den Subdomains, einschliesslich der [CANIS-Website](https://canis.miszori.dev). Es sind private, nicht kommerzielle Projekte. Ich halte mich an das Schweizer Datenschutzgesetz (DSG) und, soweit sie anwendbar ist, an die EU-Datenschutz-Grundverordnung (DSGVO).

Die allgemeinen Abschnitte gelten für alle. [Mensaplan Zürich](#mensaplan-zürich), [amőba](#amőba), [vault](#vault) und [CANIS](#canis) haben zusätzlich eigene Abschnitte, die ihre Besonderheiten beschreiben.

Kurz gesagt: Es gibt keine Konten für Besucherinnen und Besucher, keine Werbung und keine Tracking-Cookies, und ich verkaufe oder teile Ihre Daten nicht. Ihre Einstellungen bleiben in Ihrem Browser, ausser Sie erstellen eine Sync-Kette von Mensaplan oder treten einer bei: Dann liegen sie verschlüsselt auf meinem Server, sodass ich sie nicht lesen kann ([Details](#mensaplan-sync)). Nur Mensaplan Zürich sendet täglich eine kurze Übersicht, welche Funktionen genutzt werden, ohne Kennung, und Sie können sie ausschalten ([Details](#mensaplan-statistics)). Ausser den Abrufprotokollen von vault und diesen verschlüsselten Sync-Ketten schreiben meine Server nichts über Sie auf die Festplatte.

## Verantwortlicher

Gergő Miszori, Schweiz  
E-Mail: [gergo@miszori.dev](mailto:gergo@miszori.dev)

Schreiben Sie an diese Adresse, wenn Sie Fragen zu Ihren Daten haben oder Ihre Rechte ausüben möchten.

Die CANIS-Website gehört CANIS, meinem früheren CanSat-Team aus dem Gymnasium. Ich betreibe und hoste sie im Namen des Teams und bin deshalb auch für sie verantwortlich.

## Cloudflare (alle Websites)

Jede Anfrage an diese Websites läuft über Cloudflare (Cloudflare, Inc., USA). Cloudflare liefert sie aus, schützt sie vor Angriffen und stellt HTTPS bereit; statische Websites wie miszori.dev und die CANIS-Website werden vollständig von Cloudflare ausgeliefert. Dafür verarbeitet Cloudflare Ihre IP-Adresse und technische Angaben zu jeder Anfrage, etwa die aufgerufene Adresse, die Uhrzeit, Ihren Browser (User-Agent) und die Seite, von der Sie kommen. Cloudflare handelt in meinem Auftrag, gestützt auf seinen Auftragsverarbeitungsvertrag. Für manche Daten, etwa Sicherheits- und Missbrauchsprotokolle, ist Cloudflare selbst verantwortlich; wie Cloudflare diese Daten bearbeitet und wie lange es sie aufbewahrt, steht in der [Datenschutzerklärung von Cloudflare](https://www.cloudflare.com/privacypolicy/).

Dabei können Daten in die USA übermittelt werden. Cloudflare ist unter dem EU-US- und dem Swiss-US Data Privacy Framework zertifiziert, das die EU und die Schweiz als angemessenen Schutz anerkennen.

Rechtsgrundlage ist mein berechtigtes Interesse, die Websites sicher und zuverlässig auszuliefern (Art. 6 Abs. 1 lit. f DSGVO).

### Cloudflare Web Analytics

Einige der Websites, darunter miszori.dev, Mensaplan Zürich und die CANIS-Website, zählen mit Cloudflare Web Analytics die Seitenaufrufe und zeigen mir grob, wie sie genutzt werden. Dabei werden keine Cookies gesetzt, nichts in Ihrem Browser gespeichert und keine Profile erstellt. Ich sehe nur Gesamtzahlen, nie einzelne Besucherinnen oder Besucher. Ein Inhaltsblocker kann es verhindern. Rechtsgrundlage ist mein berechtigtes Interesse zu wissen, ob und wie die Websites genutzt werden (Art. 6 Abs. 1 lit. f DSGVO).

## Hosting (Apps mit eigenem Server)

Apps, die einen eigenen Server brauchen, etwa Mensaplan Zürich, amőba und vault, laufen auf einem gemieteten Server in einem Rechenzentrum in Ungarn (EU). Der Hosting-Anbieter speichert die unten beschriebenen Daten in meinem Auftrag.

Ein gemeinsamer Proxy vor den Apps protokolliert Verbindungen. Weil der ganze Verkehr über Cloudflare kommt, sieht er nur die Adressen von Cloudflare, nicht Ihre.

## Mensaplan Zürich

- **Anfragen und Server-Log.** Anfragen laufen über Cloudflare, wie oben beschrieben. Der Webserver der App protokolliert pro Anfrage eine Zeile mit der Uhrzeit, der Seite, dem Ergebnis, der Grösse und der Dauer, damit ich die App betreiben und Fehler oder Angriffe finden kann. Ihre IP-Adresse und andere Angaben, die Ihr Browser mitsendet, etwa Ihren Browser oder die Seite, von der Sie kommen, protokolliert er nicht. Ältere Log-Zeilen werden automatisch gelöscht, sobald das Log 30 MB erreicht. Warnungen und Fehler der App werden zusätzlich separat gespeichert, ebenfalls ohne IP-Adressen und Browserangaben, und nach 30 Tagen gelöscht. Die App selbst liest und speichert nie IP-Adressen, Browserangaben oder Cookies und setzt keine Cookies.
- **Einstellungen und Favoriten** (Sprache, Darstellung, Preisgruppe, Ernährung, ausgeblendete Allergene, gewählte Standorte, Lieblingsmensen, markierte Gerichte, Budget, was Ihnen bei einem Gericht wichtig ist, und Anzeigeoptionen) werden nur in Ihrem Browser gespeichert (Local Storage, unter «mp»). Sie werden nirgendwohin gesendet, ausser der kurzen Übersicht in der [anonymen Statistik](#mensaplan-statistics) und, falls Sie eine nutzen, Ihrer [Sync-Kette](#mensaplan-sync); beide sind unten beschrieben.
- **Was sich die App merkt.** Ebenfalls nur in Ihrem Browser (Local Storage) hält die App fest, wie oft Sie Gerichte jeder Mensa geöffnet haben, nach Wochentag und Mahlzeit, um die zuerst zu zeigen, die Sie an diesem Tag meistens ansehen (unter «mp-habits», in älteren Versionen «mp-opens»; ältere Zählungen verblassen mit der Zeit), welche Tipps Sie gesehen haben («mp-tips») und die letzte Version, deren Neuigkeiten Ihnen gezeigt wurden («mp-news»). Nichts davon wird irgendwohin gesendet oder synchronisiert.
- **Suche.** Die Suche läuft in Ihrem Browser. Was Sie eingeben, wird weder gespeichert noch irgendwohin gesendet.
- **Standort.** Wenn Sie «Mensen nach Entfernung sortieren» einschalten, fragt Ihr Browser nach Ihrem Standort. Die App nutzt ihn nur im Arbeitsspeicher Ihres Browsers, um die Mensen zu sortieren, und speichert oder sendet ihn nie.
- **Offline-Nutzung.** Die App speichert Menüs, deren Fotos und ihre eigenen Dateien in Ihrem Browser (Cache Storage, unter Namen, die mit «mp-» beginnen), damit sie offline funktioniert. Sie enthalten keine Personendaten und werden nirgendwohin gesendet.

<h3 id="mensaplan-sync">Sync-Ketten</h3>

Eine Sync-Kette hält Ihre Einstellungen auf mehreren Geräten gleich, ohne Konto. Sie ist freiwillig: Es wird nichts synchronisiert, bis Sie in den Einstellungen der App eine Kette erstellen oder einer beitreten.

**Was synchronisiert wird.** Ihre Sprache, Preisgruppe, Ernährung, ausgeblendeten Allergene, gewählten Standorte, Ihr Budget, was Ihnen bei einem Gericht wichtig ist, Ihre Lieblingsmensen, markierten Gerichte und die meisten Anzeigeoptionen, jeweils mit der Zeit der letzten Änderung, sowie die Mensen und Gerichte, deren Markierung Sie kürzlich entfernt haben. Die Allergene, die Sie ausblenden, und was Ihnen bei einem Gericht wichtig ist, etwa wenig Salz, können etwas über Ihre Gesundheit aussagen. Darstellung, Sortierung nach Entfernung, ausgeklappte Gerichte und die Einstellung zur Statistik werden nicht synchronisiert.

**Verschlüsselung.** Ihr Browser verschlüsselt all dies, bevor er es sendet. Der Schlüssel entsteht aus einem zufälligen Geheimnis, das nur auf Ihren Geräten und im Link und QR-Code der Kette steht. Im Link steht es im Teil nach «#», den Browser nicht an Server senden, und die App entfernt es aus der Adresse, sobald der Link geöffnet wird. Der Server speichert deshalb nur verschlüsselte Daten und kann sie nicht lesen.

**Was der Server speichert.** Die verschlüsselten Einstellungen unter einer ID, die ebenfalls aus dem Geheimnis berechnet wird, eine Zahl, die die Änderungen zählt, und den Tag, an dem die Kette zuletzt genutzt wurde. Jede Änderung überschreibt die zuvor gespeicherten Einstellungen. Der Server speichert nicht, welche oder wie viele Geräte eine Kette nutzen, und auch nicht ihre IP-Adressen. Wie jede Anfrage läuft das Synchronisieren über Cloudflare, das Ihre IP-Adresse sieht, wie [oben](#cloudflare-alle-websites) beschrieben.

**Wer sie lesen kann.** Wer den Link oder QR-Code der Kette hat, kann die synchronisierten Einstellungen sehen und ändern. Nutzen Sie ihn deshalb nur auf Ihren eigenen Geräten.

**Wie lange.** Eine Kette, die etwa sechs Monate lang (183 Tage) kein Gerät genutzt hat, wird automatisch gelöscht. «Dieses Gerät trennen» löscht das Geheimnis aus diesem Browser, aber nicht die Kette vom Server: Sobald kein Gerät sie mehr nutzt, wird sie nach derselben Zeit gelöscht.

**In Ihrem Browser.** Solange ein Gerät in einer Kette ist, speichert die App das Geheimnis, die synchronisierten Einstellungen und die Zeiten ihrer Änderungen im Local Storage (unter «mp-sync»).

**Rechtsgrundlage.** Die Bereitstellung der gewünschten Funktion (Art. 6 Abs. 1 lit. b DSGVO).

<h3 id="mensaplan-statistics">Anonyme Statistik</h3>

Um zu sehen, welche Funktionen genutzt werden und was ich verbessern kann, sendet mir die App einmal am Tag einen kurzen Bericht. Er enthält keine Kennung, und der Server behält nur zusammengezählte Tagessummen. Sie können die Statistik jederzeit ausschalten.

**Wann.** Höchstens einmal am Tag pro Browser, beim ersten Besuch des Tages (Zürcher Zeit).

**Was gesendet wird.** Diese Antworten und sonst nichts:

- ob Sie ein Handy oder einen Computer nutzen; Ihr Browser leitet das aus der Form Ihres Bildschirms ab, und weder die Form noch die Grösse wird gesendet
- ob Sie Mensaplan vom Home-Bildschirm aus geöffnet haben (ja oder nein)
- Ihre Sprache (Englisch oder Deutsch)
- Ihre Darstellung (System, hell oder dunkel)
- Ihre Preisgruppe (Studierende, Mitarbeitende oder Externe)
- Ihr Ernährungsfilter (alle, vegetarisch oder vegan)
- für jede dieser Optionen nur, ob sie eingeschaltet ist (ja oder nein): Allergene ausblenden, nur einige Standorte, nach Entfernung sortieren, nur jetzt geöffnete Mensen, ein Budgetlimit, Gerichte danach sortieren, was Ihnen wichtig ist, die Suchleiste, ausgeklappte Gerichte, Fusszeile entfernt, Protein pro Franken, Nährwerte ausgeblendet, Hinweise auf neue Funktionen, der versteckte «Informatiker»-Modus
- wie viele Mensen und wie viele Gerichte Sie markiert haben, in Bereichen: 0, 1, 2, 3–5, 6–10 oder 11 und mehr
- wie oft Sie Folgendes seit dem letzten Bericht Ihres Browsers getan haben, in denselben Bereichen: die Woche einer Mensa geöffnet, ein Gericht geteilt, ein geteiltes Gericht geöffnet, ein Gericht der nächsten Tage aus der Suche geöffnet, ein Gericht markiert
- wie oft die App seither offline ging und wie oft ihr Skript einen Fehler hatte, in denselben Bereichen, und wo im Skript der letzte Fehler auftrat (der Teil und die Zeile)
- die Versionsnummer des Berichtsformats
- die Lösung eines kleinen zufälligen Rätsels, das Spam verhindert

**Was nie gesendet wird.** Welche Allergene, Standorte, Mensen oder Gerichte Sie gewählt, geöffnet, markiert oder geteilt haben, wie hoch Ihr Budget ist oder was Ihnen bei einem Gericht wichtig ist. Nicht, wonach Sie suchen. Nicht der Text eines Fehlers. Keine ID, kein Cookie und kein Fingerprint. Nicht Ihr Standort.

**Was der Server damit macht.** Jede Antwort wird einzeln zu den Summen dieses Tages gezählt, zum Beispiel «vegetarisch: eins mehr». Die Antworten werden nie zusammen gespeichert oder miteinander verknüpft, sodass sich niemandes Antworten wieder zusammensetzen lassen. Der Server zählt ausserdem, ebenfalls einzeln, das 10-Minuten-Fenster (Zürcher Zeit), in dem der Bericht ankam. Sonst wird nichts über die Anfrage aufbewahrt: keine IP-Adresse und keine anderen Angaben, die Ihr Browser mitsendet. Wie jede Anfrage läuft der Bericht über Cloudflare, das Ihre IP-Adresse sieht, wie [oben](#cloudflare-alle-websites) beschrieben.

**Wie lange.** Die Tagessummen werden 90 Tage lang aufbewahrt und dann gelöscht.

**Wie Sie ablehnen.** Schalten Sie «Anonyme Statistik» in den Einstellungen der App aus. Sie ist standardmässig eingeschaltet. Das Ausschalten wirkt sofort: Aus diesem Browser werden keine Berichte mehr gesendet, und was für den nächsten gezählt wurde, wird gelöscht. Ein bereits gesendeter Bericht bleibt in den Summen dieses Tages, weil nichts ihn mit Ihnen verbindet; ich kann ihn deshalb weder finden noch löschen. Es wird auch nichts gezählt oder gesendet, wenn Ihr Browser Global Privacy Control oder Do Not Track sendet. Kein Bericht wird gesendet, wenn Sie offline sind oder wenn Ihr Browser keine Daten speichern kann.

**In Ihrem Browser.** Die App speichert das Datum ihres letzten Berichts im Local Storage (unter «mp-stats»), nur damit sie den Bericht nicht zweimal am selben Tag sendet. Dieses Datum wird nirgendwohin gesendet. Die Zählungen für den nächsten Bericht und die Stelle des letzten Fehlers liegen ebenfalls im Local Storage (unter «mp-counts»), bis sie gesendet werden.

**Rechtsgrundlage.** Mein berechtigtes Interesse zu wissen, welche Funktionen genutzt werden, damit ich Mensaplan verbessern kann (Art. 6 Abs. 1 lit. f DSGVO). Sie können jederzeit widersprechen, einfach indem Sie die Einstellung ausschalten; nach dem DSG darf ich Ihre Daten nicht gegen Ihren ausdrücklichen Widerspruch bearbeiten (Art. 30 Abs. 2 lit. b DSG). Für das Speichern des Datums und der Zählungen in Ihrem Browser und das Auslesen der Form Ihres Bildschirms verlangt das Schweizer Recht, dass Sie darüber und über den Zweck informiert werden und es ablehnen können (Art. 45c Fernmeldegesetz, FMG): Dieser Abschnitt informiert Sie, und mit der Einstellung können Sie es ablehnen.

## amőba

- **Benutzername.** Um online zu spielen, wählen Sie einen Benutzernamen. Er wird den anderen Spielerinnen und Spielern in Ihren Spielen und Räumen angezeigt und mit einer Liste anstössiger Wörter abgeglichen.
- **Spieldaten.** Ihre Sitzung, Räume und Züge werden nur im Arbeitsspeicher des Servers gehalten und nie auf die Festplatte geschrieben. Eine Sitzung wird 10 Minuten nach dem Verlassen gelöscht (1 Minute, wenn Sie nie einen Namen gewählt haben); bei einem Neustart des Servers ist alles weg.
- **IP-Adresse.** Solange Sie verbunden sind, und bis zu einer Minute nach dem Start einer Sitzung, hält der Server Ihre IP-Adresse im Arbeitsspeicher, um zu begrenzen, wie viele Verbindungen und neue Sitzungen eine Adresse öffnen kann. Sie wird weder protokolliert noch gespeichert.
- **Ihr Browser** speichert Ihren Benutzernamen und ein Sitzungstoken (Local Storage), damit Sie sich wieder mit einem Spiel verbinden können.
- Spiele gegen Amőbot und auf demselben Gerät laufen vollständig in Ihrem Browser und senden nichts an den Server.

Rechtsgrundlage ist die Bereitstellung des gewünschten Spiels (Art. 6 Abs. 1 lit. b DSGVO) und mein berechtigtes Interesse, Missbrauch zu verhindern (Art. 6 Abs. 1 lit. f DSGVO).

## vault

Mit vault teile ich Dateien und Texte mit bestimmten Personen.

- **Inhalte.** Dateien und Texte werden vor dem Hochladen in meinem Browser verschlüsselt. Der Schlüssel steht nur im Link; der Server speichert also nur verschlüsselte Daten und kann sie nicht lesen. Ein Paket wird gelöscht, wenn es abläuft, bei einem Einmal-Link nach dem einen Download oder wenn ich es lösche.
- **Abrufprotokoll.** Wenn Sie ein Paket herunterladen oder anzeigen, speichert der Server die Uhrzeit, Ihre IP-Adresse und die Angaben zu Browser, Betriebssystem und Gerät, die Ihr Browser mitsendet (User-Agent und Client Hints). Das Protokoll ist so verschlüsselt, dass nur ich es lesen kann. Ich nutze es, um zu sehen, ob und wann ein Paket abgerufen wurde, und um den Missbrauch eines weitergegebenen Links zu erkennen. Es wird bis 90 Tage nach Ablauf des Pakets aufbewahrt.
- **IP-Adresse.** Der Server nutzt Ihre IP-Adresse ausserdem im Arbeitsspeicher, um fehlgeschlagene Anfragen zu begrenzen. Das Log des Webservers enthält keine IP-Adressen und keine Browserangaben.

Rechtsgrundlage ist mein berechtigtes Interesse, Dateien sicher zu teilen und zu wissen, ob sie angekommen sind (Art. 6 Abs. 1 lit. f DSGVO).

## CANIS

Die CANIS-Website ist eine statische Website ohne eigenen Servercode.

- **Anfragen.** Cloudflare liefert die ganze Website aus, wie [oben](#cloudflare-alle-websites) beschrieben. Es gibt keinen weiteren Server, und die Website hat keine Formulare und keine Konten.
- **Sprache.** Wenn Sie eine Sprache wählen, wird sie in Ihrem Browser gespeichert (Local Storage), damit die Website beim nächsten Mal in dieser Sprache öffnet. Sie wird nirgendwohin gesendet.

## E-Mail

Wenn Sie mir schreiben, leitet Cloudflare Email Routing Ihre E-Mail an mein Gmail-Postfach weiter, und ich antworte von dort. Google (Google LLC, USA) speichert die E-Mails in meinem Konto nach seinen eigenen Bedingungen; wie Google mit ihnen umgeht, steht in der [Datenschutzerklärung von Google](https://policies.google.com/privacy?hl=de). Google ist unter dem EU-US- und dem Swiss-US Data Privacy Framework zertifiziert. Ich nutze Ihre Adresse und Ihre Nachricht nur, um Ihnen zu antworten und bei Anfragen zu Ihren Rechten und Sicherheitsmeldungen festzuhalten, wie ich sie bearbeitet habe. Ich bewahre E-Mails so lange auf, wie ich sie dafür brauche, und lösche sie dann. Rechtsgrundlage ist mein berechtigtes Interesse, Ihnen zu antworten (Art. 6 Abs. 1 lit. f DSGVO), und bei Anfragen zu Ihren Rechten meine rechtliche Pflicht, sie zu bearbeiten (Art. 6 Abs. 1 lit. c DSGVO).

## Cookies und Browserspeicher

Keine dieser Websites setzt Cookies. Einige speichern Einstellungen im Local Storage Ihres Browsers, etwa das helle oder dunkle Design auf miszori.dev oder die Sprache auf der CANIS-Website, nur damit die Website so funktioniert, wie Sie sie eingestellt haben. Mensaplan Zürich speichert mehr in Ihrem Browser, wie in [seinem Abschnitt](#mensaplan-zürich) beschrieben. Sie können all dies jederzeit in den Website-Einstellungen Ihres Browsers löschen.

## Wer Daten erhält

Cloudflare und mein Hosting-Anbieter in meinem Auftrag, wie oben beschrieben; Google für E-Mails, die Sie mir schicken; die anderen Spielerinnen und Spieler, die Ihren amőba-Benutzernamen sehen; und alle, denen Sie den Link oder QR-Code Ihrer Sync-Kette von Mensaplan geben. Ich verkaufe keine Daten und gebe sie nicht weiter, ausser das Gesetz verpflichtet mich dazu.

## Müssen Sie Daten angeben?

Nein. Ohne Ihre IP-Adresse und die technischen Anfragedaten können die Websites Ihnen aber nicht ausgeliefert werden, und ohne Benutzernamen können Sie amőba nicht online spielen.

## Ihre Rechte

Sie können Auskunft über Ihre Daten verlangen und sie berichtigen, löschen oder einschränken lassen. Sie können Ihre Daten in einem übertragbaren Format verlangen. Diese Rechte ergeben sich aus der DSGVO (Art. 15–20) und dem DSG. Senden Sie Ihre Anfrage an [gergo@miszori.dev](mailto:gergo@miszori.dev); sie ist kostenlos.

Ausser den Abrufprotokollen von vault und E-Mails, die Sie mir schicken, bewahre ich keine Daten auf, die ich Ihnen zuordnen könnte. Um ein Abrufprotokoll zu Ihnen zu finden, brauche ich Angaben wie Ihre IP-Adresse und die Zeit, zu der Sie das Paket geöffnet haben, weil ich sonst nicht erkennen kann, welche Einträge Ihre sind. Ich kann auch nicht erkennen, wem eine Sync-Kette von Mensaplan gehört: Ihre finde ich nur mit ihrem Link, mit dem ich auch Ihre Einstellungen lesen könnte. Was darin steht, sehen und ändern Sie in der App selbst.

Ich gebe Daten nur heraus, wenn Sie zeigen können, dass sie Sie betreffen. Viele Menschen können sich eine IP-Adresse teilen, und jede Person kann eine angeben; eine IP-Adresse allein ist deshalb kein Nachweis. Können Sie nicht zeigen, dass die verlangten Daten Ihre sind, gebe ich sie nicht heraus, weil sie jemand anderem gehören könnten (Art. 12 Abs. 6 und Art. 15 Abs. 4 DSGVO, Art. 26 DSG).

Sie können sich auch bei einer Aufsichtsbehörde beschweren: in der Schweiz beim [Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB)](https://www.edoeb.admin.ch), in der EU bei der Behörde des Landes, in dem Sie wohnen oder arbeiten.

Es gibt keine automatisierten Einzelentscheidungen und kein Profiling.

## Ihr Widerspruchsrecht

**Soweit ich Ihre Daten aufgrund meines berechtigten Interesses bearbeite (Art. 6 Abs. 1 lit. f DSGVO), können Sie jederzeit aus Gründen, die sich aus Ihrer besonderen Situation ergeben, widersprechen (Art. 21 DSGVO).** Ich höre dann damit auf, es sei denn, ich habe zwingende schutzwürdige Gründe, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Bearbeitung dient Rechtsansprüchen. Senden Sie Ihren Widerspruch an [gergo@miszori.dev](mailto:gergo@miszori.dev).

## Änderungen

Ich passe diese Erklärung an, wenn sich die Websites ändern. Das Datum oben zeigt die aktuelle Fassung.
