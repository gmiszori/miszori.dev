---
layout: ../layouts/LegalLayout.astro
title: Privacy policy
description: How miszori.dev, all its subdomains and the CANIS website handle personal data.
lang: en
updated: Last updated 26 December 2026
other:
  href: /datenschutz/
  lang: de
  label: Deutsch
---

This policy covers [miszori.dev](https://miszori.dev) and every site and app on its subdomains, including the [CANIS website](https://canis.miszori.dev). They are personal, non-commercial projects. I follow the Swiss Federal Act on Data Protection (FADP) and, where it applies, the EU General Data Protection Regulation (GDPR).

The general sections apply to all of them. [Mensaplan Zürich](#mensaplan-zürich), [amőba](#amőba), [vault](#vault) and [CANIS](#canis) also have their own sections, which describe what is specific to them.

In short: there are no accounts for visitors, no advertising, no tracking cookies, and I don't sell or share your data. Your settings stay in your browser, unless you create or join a Mensaplan sync chain, which stores them on my server encrypted, so that I can't read them ([details](#mensaplan-sync)). Only Mensaplan Zürich sends a short daily summary of which features are used, with no identifier, and you can turn it off ([details](#mensaplan-statistics)). Apart from vault's retrieval records and these encrypted sync chains, my servers write nothing about you to disk.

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

- **Requests and server log.** Requests go through Cloudflare, as described above. The app's web server logs one line per request with the time, the page, the result, the size and how long it took, so I can run the app and find errors or attacks. It doesn't log your IP address or any other detail your browser sends, such as your browser or the page you came from. Older log lines are deleted automatically once the log reaches 30 MB. The app's warnings and errors are also saved separately, likewise without IP addresses or browser details, and deleted after 30 days. The app itself never reads or stores IP addresses, browser details or cookies, and it sets no cookies.
- **Settings and favourites** (language, theme, price group, diet, hidden allergens, chosen campuses, favourite canteens, starred dishes, budget, what matters to you in a dish and display options) are stored only in your browser (local storage, under "mp"). They are not sent anywhere, except for the short summary in the [anonymous statistics](#mensaplan-statistics) and, if you use one, your [sync chain](#mensaplan-sync), both described below.
- **What the app remembers.** Also only in your browser (local storage), the app keeps how often you opened dishes of each canteen, by weekday and meal, to list the ones you usually look at on that day first (under "mp-habits", in older versions "mp-opens"; older counts fade over time), which tips you have seen ("mp-tips") and the last version whose news you were shown ("mp-news"). None of this is sent anywhere or synced.
- **Search.** The search runs in your browser. What you type is not stored or sent anywhere.
- **Location.** If you turn on "Sort canteens by distance", your browser asks for your location. The app uses it only in your browser's memory to sort the canteens and never stores or sends it.
- **Offline use.** The app saves menus, their photos and its own files in your browser (Cache Storage, under names starting with "mp-"), so it works offline. They contain no personal data and are not sent anywhere.

<h3 id="mensaplan-sync">Sync chains</h3>

A sync chain keeps your settings the same on several devices, without an account. It is optional: nothing is synced until you create or join a chain in the app's settings.

**What is synced.** Your language, price group, diet, hidden allergens, chosen campuses, budget, what matters to you in a dish, favourite canteens, starred dishes and most display options, with the time each was last changed, and which canteens and dishes you recently unstarred. The allergens you hide and what matters to you in a dish, such as little salt, may say something about your health. Your theme, sorting by distance, expanded dishes and the statistics setting are not synced.

**Encryption.** Your browser encrypts all of this before sending it. The key comes from a random secret that is only on your devices and in the chain's link and QR code. In the link, it is in the part after "#", which browsers don't send to servers, and the app removes it from the address as soon as the link is opened. The server therefore stores only encrypted data and can't read it.

**What the server stores.** The encrypted settings, under an ID that is also worked out from the secret, a number that counts the changes, and the day the chain was last used. Each change overwrites the settings stored before. The server doesn't store which or how many devices use a chain, or their IP addresses. Like every request, syncing goes through Cloudflare, which sees your IP address, as described [above](#cloudflare-all-sites).

**Who can read it.** Anyone who has the chain's link or QR code can see and change the synced settings, so use it only on your own devices.

**How long.** A chain that no device has used for about six months (183 days) is deleted automatically. "Disconnect this device" deletes the secret from that browser, but not the chain from the server: once no device uses it any more, it is deleted after the same time.

**In your browser.** While a device is in a chain, the app stores the secret, the synced settings and the times of their changes in local storage (under "mp-sync").

**Legal basis.** Providing the feature you asked for (Art. 6(1)(b) GDPR).

<h3 id="mensaplan-statistics">Anonymous statistics</h3>

To see which features are used and what to improve, the app sends me a short report once a day. It contains no identifier, and the server keeps only aggregated daily totals. You can turn the statistics off at any time.

**When.** At most once a day per browser, on your first visit of the day (Zurich time).

**What is sent.** These answers, and nothing else:

- whether you use a phone or a computer; your browser works this out from the shape of your screen, and neither the shape nor the size is sent
- whether you opened Mensaplan from your home screen (yes or no)
- your language (English or German)
- your theme (system, light or dark)
- your price group (student, staff or external)
- your diet filter (all, vegetarian or vegan)
- for each of these, only whether it is on (yes or no): hiding allergens, only some campuses, sorting by distance, only canteens open now, a budget limit, sorting dishes by what matters to you, the search bar, expanded dishes, footer removed, protein per franc, nutrition hidden, messages about new features, the hidden "Informatiker" mode
- how many canteens and how many dishes you have starred, in ranges: 0, 1, 2, 3–5, 6–10 or 11 and more
- how often you did each of these since your browser's last report, in the same ranges: opened a canteen's week, shared a dish, opened a dish someone shared, opened a dish of the coming days from the search, starred a dish
- how often the app went offline and how often its script had an error since then, in the same ranges, and where in the script the last error happened (the part and the line)
- the version number of the report format
- the solution of a small random puzzle that prevents spam

**What is never sent.** Which allergens, campuses, canteens or dishes you chose, opened, starred or shared, how much your budget is, or what matters to you in a dish. Not what you search for. Not the text of an error. No ID, cookie or fingerprint. Not your location.

**What the server does with it.** Each answer is added on its own to that day's totals, for example "vegetarian: one more". The answers are never stored together or combined with each other, so no one's set of answers can be pieced back together. The server also counts, on its own, the 10-minute slot (Zurich time) in which the report arrived. Nothing else about the request is kept: no IP address and no other detail your browser sends. Like every request, the report goes through Cloudflare, which sees your IP address, as described [above](#cloudflare-all-sites).

**How long.** The daily totals are kept for 90 days, then deleted.

**How to refuse.** Turn off "Anonymous statistics" in the app's settings. It is on by default. Turning it off takes effect at once: no more reports are sent from that browser, and what was counted for the next one is deleted. A report already sent stays in that day's totals, because nothing links it to you, so I can't find it or delete it. Nothing is counted or sent either when your browser sends Global Privacy Control or Do Not Track. No report is sent when you are offline or when your browser can't store data.

**In your browser.** The app stores the date of its last report in local storage (under "mp-stats"), only so it doesn't send the report twice on the same day. This date is not sent anywhere. The counts for the next report, and where the last error happened, are also kept in local storage (under "mp-counts") until they are sent.

**Legal basis.** My legitimate interest in knowing which features are used, so I can improve Mensaplan (Art. 6(1)(f) GDPR). You can object at any time, simply by turning the setting off; under the FADP, I may not process your data against your express objection (Art. 30(2)(b) FADP). For storing the date and the counts in your browser and reading the shape of your screen, Swiss law requires that you are told about this and its purpose and can refuse it (Art. 45c of the Telecommunications Act, TCA): this section tells you, and the setting lets you refuse.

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

The CANIS website is a static site with no server code of its own.

- **Requests.** Cloudflare delivers the whole site, as described [above](#cloudflare-all-sites). There is no other server, and the site has no forms or accounts.
- **Language.** If you choose a language, it is stored in your browser (local storage), so the site opens in that language next time. It is not sent anywhere.

## Email

When you write to me, Cloudflare Email Routing forwards your email to my Gmail mailbox, and I reply from there. Google (Google LLC, USA) stores the emails in my account under its own terms; how Google handles them is described in [Google's privacy policy](https://policies.google.com/privacy). Google is certified under the EU–US and Swiss–US Data Privacy Frameworks. I use your address and message only to answer you and, for requests about your rights and security reports, to keep a record of how I handled them. I keep emails as long as I need them for that, then delete them. The legal basis is my legitimate interest in answering you (Art. 6(1)(f) GDPR) and, for requests about your rights, my legal obligation to handle them (Art. 6(1)(c) GDPR).

## Cookies and browser storage

None of these sites set cookies. Some store settings in your browser's local storage, such as the light or dark theme on miszori.dev or the language on the CANIS website, only so the site works as you set it up. Mensaplan Zürich stores more in your browser, as described in [its section](#mensaplan-zürich). You can delete all of this at any time in your browser's settings for the site.

## Who receives data

Cloudflare and my hosting provider, on my behalf, as described above; Google, for emails you send me; the other players, who see your amőba username; and anyone you give the link or QR code of your Mensaplan sync chain. I don't sell data or pass it on, unless the law requires me to.

## Do you have to provide data?

No. But without your IP address and the technical request data, the sites can't be delivered to you, and without a username you can't play amőba online.

## Your rights

You can ask me for access to your data, and have it corrected, deleted or restricted. You can ask for your data in a portable format. These rights come from the GDPR (Art. 15–20) and the FADP. Send your request to [gergo@miszori.dev](mailto:gergo@miszori.dev). It is free.

Apart from vault's retrieval records and emails you send me, I keep no data that I could link to you. To find a retrieval record, I need details such as your IP address and the time you opened the package, because I can't otherwise tell which records are yours. I also can't tell whose a Mensaplan sync chain is: I can only find yours with its link, which would also let me read your settings. You can see and change what is in it in the app itself.

I only give out data when you can show that it is about you. Many people can share one IP address, and anyone can claim one, so an IP address alone is not proof. If you can't show that the data you ask for is yours, I won't give it out, because it could be someone else's (Art. 12(6) and 15(4) GDPR, Art. 26 FADP).

You can also complain to a supervisory authority: in Switzerland the [Federal Data Protection and Information Commissioner (FDPIC)](https://www.edoeb.admin.ch), in the EU the authority of the country where you live or work.

There is no automated decision-making or profiling.

## Your right to object

**Where I process your data based on my legitimate interest (Art. 6(1)(f) GDPR), you can object at any time, on grounds relating to your particular situation (Art. 21 GDPR).** I then stop, unless I have compelling legitimate grounds that override your interests, rights and freedoms, or the processing is needed for legal claims. Send your objection to [gergo@miszori.dev](mailto:gergo@miszori.dev).

## Changes

I update this policy when the sites change. The date at the top shows the latest version.
