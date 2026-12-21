---
layout: ../layouts/LegalLayout.astro
title: Privacy policy
description: How miszori.dev, all its subdomains and the CANIS website handle personal data.
lang: en
updated: Last updated 21 December 2026
other:
  href: /datenschutz/
  lang: de
  label: Deutsch
---

This policy covers [miszori.dev](https://miszori.dev) and every site and app on its subdomains, including the [CANIS website](https://canis.miszori.dev). They are personal, non-commercial projects. I follow the Swiss Federal Act on Data Protection (FADP) and, where it applies, the EU General Data Protection Regulation (GDPR).

The general sections apply to all of them. [Mensaplan Zürich](#mensaplan-zürich), [amőba](#amőba), [vault](#vault) and [CANIS](#canis) also have their own sections, which describe what is specific to them.

In short: there are no accounts for visitors, no advertising, no tracking cookies, and I don't sell or share your data. Your settings stay in your browser. Only Mensaplan Zürich sends a short daily summary of which features are used, with no identifier, and you can turn it off ([details](#mensaplan-statistics)). Apart from vault's retrieval records, my servers write nothing about you to disk.

## Who is responsible

Gergő Miszori, Switzerland  
Email: [gergo@miszori.dev](mailto:gergo@miszori.dev)

Write to this address with any question about your data or to use your rights.

The CANIS website belongs to CANIS, my former high school CanSat team. I run and host it on the team's behalf, so I am also responsible for it.

## Cloudflare (all sites)

Every request to these sites goes through Cloudflare (Cloudflare, Inc., USA), which delivers them, protects them from attacks and provides HTTPS. Static sites, such as miszori.dev and the CANIS website, are served entirely by Cloudflare. To do this, Cloudflare processes your IP address and technical details of each request, such as the address you open, the time, your browser (User-Agent) and the page you came from. Cloudflare acts on my behalf under its data processing addendum. For some data, such as security and abuse logs, Cloudflare is itself responsible; how it handles that data and how long it keeps it is described in [Cloudflare's privacy policy](https://www.cloudflare.com/privacypolicy/).

This can mean a transfer to the USA. Cloudflare is certified under the EU–US and Swiss–US Data Privacy Frameworks, which the EU and Switzerland recognise as providing adequate protection.

The legal basis is my legitimate interest in delivering the sites securely and reliably (Art. 6(1)(f) GDPR).

### Cloudflare Web Analytics

Some of the sites, including miszori.dev, Mensaplan Zürich and the CANIS website, use Cloudflare Web Analytics to count page views and see roughly how they are used. It sets no cookies, stores nothing in your browser and doesn't build profiles. I only see totals, never individual visitors. A content blocker can stop it. The legal basis is my legitimate interest in knowing whether and how the sites are used (Art. 6(1)(f) GDPR).

## Hosting (apps with their own server)

Apps that need a server of their own, such as Mensaplan Zürich, amőba and vault, run on a rented server in a data centre in Hungary (EU). The hosting provider stores the data described below on my behalf.

A shared proxy in front of the apps logs connections, but because all traffic comes through Cloudflare, it only sees Cloudflare's addresses, not yours.

## Mensaplan Zürich

- **Requests and server log.** Requests go through Cloudflare, as described above, and then through the shared proxy, which passes them on still encrypted, without reading them. The app's web server logs one line per request with the time, the page, the result, the size and how long it took, so I can run the app and find errors or attacks. It doesn't log your IP address or any other detail your browser sends, such as your browser or the page you came from. Older log lines are deleted automatically once the log reaches 30 MB. The app itself never reads or stores IP addresses, browser details or cookies, and it sets no cookies.
- **Server statistics.** The server counts its own work per minute: requests by kind of page, their result and how long they took, and its memory and CPU use. These counts contain nothing about visitors. They are kept per minute for 7 days and as daily totals for 90 days.
- **Cloudflare Web Analytics.** The app loads Cloudflare's analytics script from static.cloudflareinsights.com, as described [above](#cloudflare-web-analytics).
- **Settings and favourites** (language, theme, price group, diet, hidden allergens, chosen campuses, favourite canteens, starred dishes, budget and display options) are stored only in your browser (local storage, under "mp"). They are not sent anywhere, except for the short summary in the [anonymous statistics](#mensaplan-statistics) below.
- **Location.** If you turn on "Sort canteens by distance", your browser asks for your location. The app uses it only in your browser's memory to sort the canteens and never stores or sends it.
- **Offline use.** The app saves the menus of every day it offers, their photos and its own files in your browser (Cache Storage, under "mp-pages", "mp-photos" and "mp-static-…"), so it works offline. They contain no personal data and are not sent anywhere.

<h3 id="mensaplan-statistics">Anonymous statistics</h3>

Mensaplan is made for students. To see which features are used and what to improve, the app sends me a short report once a day. It contains no identifier, and the server keeps only aggregated daily totals. If you leave the statistics on, you help the project. You can turn them off at any time.

**When.** At most once a day per browser, on your first visit of the day (Zurich time).

**What is sent.** These answers, and nothing else:

- whether you opened Mensaplan from your home screen (yes or no)
- your language (English or German)
- your theme (system, light or dark)
- your price group (student, staff or external)
- your diet filter (all, vegetarian or vegan)
- for each of these, only whether it is on (yes or no): hiding allergens, only some campuses, sorting by distance, only canteens open now, a budget limit, the search bar, expanded dishes, footer removed
- how many canteens and how many dishes you have starred, in ranges: 0, 1, 2, 3–5, 6–10 or 11 and more
- the version number of the report format

**What is never sent.** Which allergens, campuses, canteens or dishes you chose, or how much your budget is. No ID, cookie or fingerprint. Not your location.

**What the server does with it.** Each answer is added on its own to that day's totals, for example "vegetarian: one more". The answers are never stored together or combined with each other, so no one's set of answers can be pieced back together. The server also counts, on its own, the 10-minute slot (Zurich time) in which the report arrived. Nothing else about the request is kept: no IP address and no other detail your browser sends. Like every request, the report goes through Cloudflare, which sees your IP address, as described [above](#cloudflare-all-sites).

**How long.** The daily totals are kept for 90 days, then deleted.

**How to refuse.** Turn off "Anonymous statistics" in the app's settings. It is on by default. Turning it off takes effect at once: no more reports are sent from that browser. A report already sent stays in that day's totals, because nothing links it to you, so I can't find it or delete it. No report is sent either when your browser sends Global Privacy Control or Do Not Track, when you are offline, or when your browser can't store data.

**In your browser.** The app stores the date of its last report in local storage (under "mp-stats"), only so it doesn't send the report twice on the same day. This date is not sent anywhere.

**Legal basis.** My legitimate interest in knowing which features are used, so I can improve Mensaplan (Art. 6(1)(f) GDPR). You can object at any time, simply by turning the setting off; under the FADP, I may not process your data against your express objection (Art. 30(2)(b) FADP). For storing the date in your browser, Swiss law requires that you are told about it and its purpose and can refuse it (Art. 45c of the Telecommunications Act, TCA): this section tells you, and the setting lets you refuse.

## amőba

- **Username.** To play online you choose a username. It is shown to the other players in your games and rooms, and checked against a list of offensive words.
- **Game data.** Your session, rooms and moves are kept only in the server's memory and never written to disk. A session is deleted 10 minutes after you leave (1 minute if you never chose a name), and everything is gone when the server restarts.
- **IP address.** The server keeps your IP address in memory while you are connected, and for up to a minute after you start a session, to limit how many connections and new sessions one address can open. It is not logged or stored.
- **Your browser** keeps your username and a session token (local storage), so you can reconnect to a game.
- Games against Amőbot and on the same device run entirely in your browser and send nothing to the server.

The legal basis is providing the game you asked for (Art. 6(1)(b) GDPR) and my legitimate interest in preventing abuse (Art. 6(1)(f) GDPR).

## vault

I use vault to share files and text with specific people.

- **Contents.** Files and text are encrypted in my browser before upload. The key is only in the link, so the server stores only encrypted data and can't read it. A package is deleted when it expires, after its one download if it is a one-time link, or when I delete it.
- **Retrieval record.** When you download or reveal a package, the server records the time, your IP address and the browser, operating system and device details your browser sends (User-Agent and client hints). The record is encrypted so that only I can read it. I use it to see whether and when a package was retrieved and to spot misuse of a leaked link. It is kept until 90 days after the package expires.
- **IP address.** The server also uses your IP address in memory to limit failed requests. The web server's log doesn't contain IP addresses or browser details.

The legal basis is my legitimate interest in sharing files securely and knowing whether they arrived (Art. 6(1)(f) GDPR).

## CANIS

The CANIS website presents the team, its CanSats and its competitions. It is a static site with no server code of its own.

- **Requests.** Cloudflare delivers the whole site, as described [above](#cloudflare-all-sites). There is no other server, and the site has no forms or accounts.
- **Cloudflare Web Analytics.** The site counts page views as described [above](#cloudflare-web-analytics).
- **Language.** If you choose a language, it is stored in your browser (local storage), so the site opens in that language next time. It is not sent anywhere.
- **3D models.** The CanSat models are loaded from the site itself and shown in your browser. Nothing about your use of them is sent anywhere.

## Email

When you write to me, Cloudflare Email Routing forwards your email to my Gmail mailbox, and I reply from there. Google (Google LLC, USA) stores the emails in my account under its own terms; how Google handles them is described in [Google's privacy policy](https://policies.google.com/privacy). Google is certified under the EU–US and Swiss–US Data Privacy Frameworks. I use your address and message only to answer you and, for requests about your rights and security reports, to keep a record of how I handled them. I keep emails as long as I need them for that, then delete them. The legal basis is my legitimate interest in answering you (Art. 6(1)(f) GDPR) and, for requests about your rights, my legal obligation to handle them (Art. 6(1)(c) GDPR).

## Cookies and browser storage

None of these sites set cookies. Some store settings in your browser's local storage, such as the light or dark theme on miszori.dev or the language on the CANIS website, only so the site works as you set it up. Mensaplan Zürich also stores the date of its last [anonymous statistics](#mensaplan-statistics) report, and keeps menus, photos and its own files in your browser so it works offline, as described [above](#mensaplan-zürich). You can delete all of this at any time in your browser's settings for the site.

## Who receives data

Cloudflare and my hosting provider, on my behalf, as described above; Google, for emails you send me; and the other players, who see your amőba username. I don't sell data or pass it on, unless the law requires me to.

## Do you have to provide data?

No. But without your IP address and the technical request data, the sites can't be delivered to you, and without a username you can't play amőba online.

## Your rights

You can ask me for access to your data, and have it corrected, deleted or restricted. You can ask for your data in a portable format. These rights come from the GDPR (Art. 15–20) and the FADP. Send your request to [gergo@miszori.dev](mailto:gergo@miszori.dev). It is free.

Apart from vault's retrieval records and emails you send me, I keep no data that I could link to you. To find a retrieval record, I need details such as your IP address and the time you opened the package, because I can't otherwise tell which records are yours.

I only give out data when you can show that it is about you. Many people can share one IP address, and anyone can claim one, so an IP address alone is not proof. If you can't show that the data you ask for is yours, I won't give it out, because it could be someone else's (Art. 12(6) and 15(4) GDPR, Art. 26 FADP).

You can also complain to a supervisory authority: in Switzerland the [Federal Data Protection and Information Commissioner (FDPIC)](https://www.edoeb.admin.ch), in the EU the authority of the country where you live or work.

There is no automated decision-making or profiling.

## Your right to object

**Where I process your data based on my legitimate interest (Art. 6(1)(f) GDPR), you can object at any time, on grounds relating to your particular situation (Art. 21 GDPR).** I then stop, unless I have compelling legitimate grounds that override your interests, rights and freedoms, or the processing is needed for legal claims. Send your objection to [gergo@miszori.dev](mailto:gergo@miszori.dev).

## Changes

I update this policy when the sites change. The date at the top shows the latest version.
