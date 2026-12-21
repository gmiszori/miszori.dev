---
layout: ../layouts/LegalLayout.astro
title: Datenschutzerklärung
description: Wie miszori.dev, alle Subdomains und die CANIS-Website mit Personendaten umgehen.
lang: de
updated: Stand 21. Dezember 2026
other:
  href: /privacy/
  lang: en
  label: English
---

Diese Erklärung gilt für [miszori.dev](https://miszori.dev) und alle Websites und Apps auf den Subdomains, einschliesslich der [CANIS-Website](https://canis.miszori.dev). Es sind private, nicht kommerzielle Projekte. Ich halte mich an das Schweizer Datenschutzgesetz (DSG) und, soweit sie anwendbar ist, an die EU-Datenschutz-Grundverordnung (DSGVO).

Die allgemeinen Abschnitte gelten für alle. [Mensaplan Zürich](#mensaplan-zürich), [amőba](#amőba), [vault](#vault) und [CANIS](#canis) haben zusätzlich eigene Abschnitte, die ihre Besonderheiten beschreiben.

Kurz gesagt: Es gibt keine Konten für Besucherinnen und Besucher, keine Werbung und keine Tracking-Cookies, und ich verkaufe oder teile Ihre Daten nicht. Ihre Einstellungen bleiben in Ihrem Browser. Nur Mensaplan Zürich sendet täglich eine kurze Übersicht, welche Funktionen genutzt werden, ohne Kennung, und Sie können sie ausschalten ([Details](#mensaplan-statistics)). Ausser den Abrufprotokollen von vault schreiben meine Server nichts über Sie auf die Festplatte.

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

- **Anfragen und Server-Log.** Anfragen laufen über Cloudflare, wie oben beschrieben, und dann über den gemeinsamen Proxy, der sie verschlüsselt weiterreicht, ohne sie zu lesen. Der Webserver der App protokolliert pro Anfrage eine Zeile mit der Uhrzeit, der Seite, dem Ergebnis, der Grösse und der Dauer, damit ich die App betreiben und Fehler oder Angriffe finden kann. Ihre IP-Adresse und andere Angaben, die Ihr Browser mitsendet, etwa Ihren Browser oder die Seite, von der Sie kommen, protokolliert er nicht. Ältere Log-Zeilen werden automatisch gelöscht, sobald das Log 30 MB erreicht. Die App selbst liest und speichert nie IP-Adressen, Browserangaben oder Cookies und setzt keine Cookies.
- **Serverstatistik.** Der Server zählt seine eigene Arbeit pro Minute: Anfragen nach Art der Seite, ihr Ergebnis und ihre Dauer sowie seinen Arbeitsspeicher- und CPU-Verbrauch. Diese Zahlen enthalten nichts über Besucherinnen und Besucher. Sie werden 7 Tage lang pro Minute und 90 Tage lang als Tagessummen aufbewahrt.
- **Cloudflare Web Analytics.** Die App lädt das Analyse-Skript von Cloudflare von static.cloudflareinsights.com, wie [oben](#cloudflare-web-analytics) beschrieben.
- **Einstellungen und Favoriten** (Sprache, Darstellung, Preisgruppe, Ernährung, ausgeblendete Allergene, gewählte Standorte, Lieblingsmensen, markierte Gerichte, Budget und Anzeigeoptionen) werden nur in Ihrem Browser gespeichert (Local Storage, unter «mp»). Sie werden nirgendwohin gesendet, ausser der kurzen Übersicht in der [anonymen Statistik](#mensaplan-statistics) unten.
- **Standort.** Wenn Sie «Mensen nach Entfernung sortieren» einschalten, fragt Ihr Browser nach Ihrem Standort. Die App nutzt ihn nur im Arbeitsspeicher Ihres Browsers, um die Mensen zu sortieren, und speichert oder sendet ihn nie.
- **Offline-Nutzung.** Die App speichert die Menüs aller angebotenen Tage, ihre Fotos und ihre eigenen Dateien in Ihrem Browser (Cache Storage, unter «mp-pages», «mp-photos» und «mp-static-…»), damit sie offline funktioniert. Sie enthalten keine Personendaten und werden nirgendwohin gesendet.

<h3 id="mensaplan-statistics">Anonyme Statistik</h3>

Mensaplan ist für Studierende gemacht. Um zu sehen, welche Funktionen genutzt werden und was ich verbessern kann, sendet mir die App einmal am Tag einen kurzen Bericht. Er enthält keine Kennung, und der Server behält nur zusammengezählte Tagessummen. Wenn Sie die Statistik eingeschaltet lassen, helfen Sie dem Projekt. Sie können sie jederzeit ausschalten.

**Wann.** Höchstens einmal am Tag pro Browser, beim ersten Besuch des Tages (Zürcher Zeit).

**Was gesendet wird.** Diese Antworten und sonst nichts:

- ob Sie Mensaplan vom Home-Bildschirm aus geöffnet haben (ja oder nein)
- Ihre Sprache (Englisch oder Deutsch)
- Ihre Darstellung (System, hell oder dunkel)
- Ihre Preisgruppe (Studierende, Mitarbeitende oder Externe)
- Ihr Ernährungsfilter (alle, vegetarisch oder vegan)
- für jede dieser Optionen nur, ob sie eingeschaltet ist (ja oder nein): Allergene ausblenden, nur einige Standorte, nach Entfernung sortieren, nur jetzt geöffnete Mensen, ein Budgetlimit, die Suchleiste, ausgeklappte Gerichte, Fusszeile entfernt
- wie viele Mensen und wie viele Gerichte Sie markiert haben, in Bereichen: 0, 1, 2, 3–5, 6–10 oder 11 und mehr
- die Versionsnummer des Berichtsformats

**Was nie gesendet wird.** Welche Allergene, Standorte, Mensen oder Gerichte Sie gewählt haben oder wie hoch Ihr Budget ist. Keine ID, kein Cookie und kein Fingerprint. Nicht Ihr Standort.

**Was der Server damit macht.** Jede Antwort wird einzeln zu den Summen dieses Tages gezählt, zum Beispiel «vegetarisch: eins mehr». Die Antworten werden nie zusammen gespeichert oder miteinander verknüpft, sodass sich niemandes Antworten wieder zusammensetzen lassen. Der Server zählt ausserdem, ebenfalls einzeln, das 10-Minuten-Fenster (Zürcher Zeit), in dem der Bericht ankam. Sonst wird nichts über die Anfrage aufbewahrt: keine IP-Adresse und keine anderen Angaben, die Ihr Browser mitsendet. Wie jede Anfrage läuft der Bericht über Cloudflare, das Ihre IP-Adresse sieht, wie [oben](#cloudflare-alle-websites) beschrieben.

**Wie lange.** Die Tagessummen werden 90 Tage lang aufbewahrt und dann gelöscht.

**Wie Sie ablehnen.** Schalten Sie «Anonyme Statistik» in den Einstellungen der App aus. Sie ist standardmässig eingeschaltet. Das Ausschalten wirkt sofort: Aus diesem Browser werden keine Berichte mehr gesendet. Ein bereits gesendeter Bericht bleibt in den Summen dieses Tages, weil nichts ihn mit Ihnen verbindet; ich kann ihn deshalb weder finden noch löschen. Es wird auch kein Bericht gesendet, wenn Ihr Browser Global Privacy Control oder Do Not Track sendet, wenn Sie offline sind oder wenn Ihr Browser keine Daten speichern kann.

**In Ihrem Browser.** Die App speichert das Datum ihres letzten Berichts im Local Storage (unter «mp-stats»), nur damit sie den Bericht nicht zweimal am selben Tag sendet. Dieses Datum wird nirgendwohin gesendet.

**Rechtsgrundlage.** Mein berechtigtes Interesse zu wissen, welche Funktionen genutzt werden, damit ich Mensaplan verbessern kann (Art. 6 Abs. 1 lit. f DSGVO). Sie können jederzeit widersprechen, einfach indem Sie die Einstellung ausschalten; nach dem DSG darf ich Ihre Daten nicht gegen Ihren ausdrücklichen Widerspruch bearbeiten (Art. 30 Abs. 2 lit. b DSG). Für das Speichern des Datums in Ihrem Browser verlangt das Schweizer Recht, dass Sie darüber und über den Zweck informiert werden und es ablehnen können (Art. 45c Fernmeldegesetz, FMG): Dieser Abschnitt informiert Sie, und mit der Einstellung können Sie es ablehnen.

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

Die CANIS-Website stellt das Team, seine CanSats und seine Wettbewerbe vor. Sie ist eine statische Website ohne eigenen Servercode.

- **Anfragen.** Cloudflare liefert die ganze Website aus, wie [oben](#cloudflare-alle-websites) beschrieben. Es gibt keinen weiteren Server, und die Website hat keine Formulare und keine Konten.
- **Cloudflare Web Analytics.** Die Website zählt Seitenaufrufe, wie [oben](#cloudflare-web-analytics) beschrieben.
- **Sprache.** Wenn Sie eine Sprache wählen, wird sie in Ihrem Browser gespeichert (Local Storage), damit die Website beim nächsten Mal in dieser Sprache öffnet. Sie wird nirgendwohin gesendet.
- **3D-Modelle.** Die CanSat-Modelle werden von der Website selbst geladen und in Ihrem Browser angezeigt. Über Ihre Nutzung wird nichts gesendet.

## E-Mail

Wenn Sie mir schreiben, leitet Cloudflare Email Routing Ihre E-Mail an mein Gmail-Postfach weiter, und ich antworte von dort. Google (Google LLC, USA) speichert die E-Mails in meinem Konto nach seinen eigenen Bedingungen; wie Google mit ihnen umgeht, steht in der [Datenschutzerklärung von Google](https://policies.google.com/privacy?hl=de). Google ist unter dem EU-US- und dem Swiss-US Data Privacy Framework zertifiziert. Ich nutze Ihre Adresse und Ihre Nachricht nur, um Ihnen zu antworten und bei Anfragen zu Ihren Rechten und Sicherheitsmeldungen festzuhalten, wie ich sie bearbeitet habe. Ich bewahre E-Mails so lange auf, wie ich sie dafür brauche, und lösche sie dann. Rechtsgrundlage ist mein berechtigtes Interesse, Ihnen zu antworten (Art. 6 Abs. 1 lit. f DSGVO), und bei Anfragen zu Ihren Rechten meine rechtliche Pflicht, sie zu bearbeiten (Art. 6 Abs. 1 lit. c DSGVO).

## Cookies und Browserspeicher

Keine dieser Websites setzt Cookies. Einige speichern Einstellungen im Local Storage Ihres Browsers, etwa das helle oder dunkle Design auf miszori.dev oder die Sprache auf der CANIS-Website, nur damit die Website so funktioniert, wie Sie sie eingestellt haben. Mensaplan Zürich speichert ausserdem das Datum ihres letzten Berichts der [anonymen Statistik](#mensaplan-statistics) und hält Menüs, Fotos und ihre eigenen Dateien in Ihrem Browser bereit, damit sie offline funktioniert, wie [oben](#mensaplan-zürich) beschrieben. Sie können all dies jederzeit in den Website-Einstellungen Ihres Browsers löschen.

## Wer Daten erhält

Cloudflare und mein Hosting-Anbieter in meinem Auftrag, wie oben beschrieben; Google für E-Mails, die Sie mir schicken; und die anderen Spielerinnen und Spieler, die Ihren amőba-Benutzernamen sehen. Ich verkaufe keine Daten und gebe sie nicht weiter, ausser das Gesetz verpflichtet mich dazu.

## Müssen Sie Daten angeben?

Nein. Ohne Ihre IP-Adresse und die technischen Anfragedaten können die Websites Ihnen aber nicht ausgeliefert werden, und ohne Benutzernamen können Sie amőba nicht online spielen.

## Ihre Rechte

Sie können Auskunft über Ihre Daten verlangen und sie berichtigen, löschen oder einschränken lassen. Sie können Ihre Daten in einem übertragbaren Format verlangen. Diese Rechte ergeben sich aus der DSGVO (Art. 15–20) und dem DSG. Senden Sie Ihre Anfrage an [gergo@miszori.dev](mailto:gergo@miszori.dev); sie ist kostenlos.

Ausser den Abrufprotokollen von vault und E-Mails, die Sie mir schicken, bewahre ich keine Daten auf, die ich Ihnen zuordnen könnte. Um ein Abrufprotokoll zu Ihnen zu finden, brauche ich Angaben wie Ihre IP-Adresse und die Zeit, zu der Sie das Paket geöffnet haben, weil ich sonst nicht erkennen kann, welche Einträge Ihre sind.

Ich gebe Daten nur heraus, wenn Sie zeigen können, dass sie Sie betreffen. Viele Menschen können sich eine IP-Adresse teilen, und jede Person kann eine angeben; eine IP-Adresse allein ist deshalb kein Nachweis. Können Sie nicht zeigen, dass die verlangten Daten Ihre sind, gebe ich sie nicht heraus, weil sie jemand anderem gehören könnten (Art. 12 Abs. 6 und Art. 15 Abs. 4 DSGVO, Art. 26 DSG).

Sie können sich auch bei einer Aufsichtsbehörde beschweren: in der Schweiz beim [Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB)](https://www.edoeb.admin.ch), in der EU bei der Behörde des Landes, in dem Sie wohnen oder arbeiten.

Es gibt keine automatisierten Einzelentscheidungen und kein Profiling.

## Ihr Widerspruchsrecht

**Soweit ich Ihre Daten aufgrund meines berechtigten Interesses bearbeite (Art. 6 Abs. 1 lit. f DSGVO), können Sie jederzeit aus Gründen, die sich aus Ihrer besonderen Situation ergeben, widersprechen (Art. 21 DSGVO).** Ich höre dann damit auf, es sei denn, ich habe zwingende schutzwürdige Gründe, die Ihre Interessen, Rechte und Freiheiten überwiegen, oder die Bearbeitung dient Rechtsansprüchen. Senden Sie Ihren Widerspruch an [gergo@miszori.dev](mailto:gergo@miszori.dev).

## Änderungen

Ich passe diese Erklärung an, wenn sich die Websites ändern. Das Datum oben zeigt die aktuelle Fassung.
