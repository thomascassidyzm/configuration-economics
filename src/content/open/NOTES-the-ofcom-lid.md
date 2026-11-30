# The Ofcom lid: published statistics a machine reader cannot fetch

_Published live (2026-11-30). Enters at `forming`. A specimen, in the manner of `NOTES-journal-paywall-specimen.md`: one case, run end to end, with its strongest objections printed on the face. It came out of `NOTES-how-far-from-the-buffet.md`, whose first pass had to read Ofcom's figures second-hand and got some of them wrong. It serves `held-value-not-reachable` and sheet 4, the well. Nothing in `propositions.ts` changes because of this note._

_**Process honesty.** One assembler, one day. Every test below was run on 2026-11-30 between 18:15 and 19:30 UTC, from one machine, with a plain request: a generic user agent (`research-reader/1.0`), no personal details, no browser, nothing done to get past a challenge. A refusal was taken as a refusal. Pages Ofcom's site would not serve were read, where possible, from the Internet Archive's copies; those carry the date the copy was taken, and Ofcom may have changed the page since. All reasoning is the assembler's and is marked [ASSEMBLER]._

---

## The answer, on the face

**Ofcom publishes its statistics openly, says so, and licenses them for re-use. A person at a browser can read all of them. A plain machine request for any of them, even for the file that tells machines what they may read, gets a "prove you are a person" page instead.** That is a full well with the lid on. The lid is not a price. It is a rule about who may ask.

Nothing here shows that anyone meant to keep the statistics from anybody.

---

## 1. What a plain request to Ofcom gets

Tested 2026-11-30, 18:15 UTC.

| What was asked for | Address | Answer |
|---|---|---|
| The robots file | [www.ofcom.org.uk/robots.txt](https://www.ofcom.org.uk/robots.txt) | **403**, page titled "Just a moment..." |
| A web page | [Connected Nations update, Spring 2026](https://www.ofcom.org.uk/phones-and-broadband/coverage-and-speeds/connected-nations-update-spring-2026) | **403**, "Just a moment..." |
| A PDF | [Communications Market Report 2026](https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/multi-sector/cmr/cmr26/communications-market-report-2026.pdf) | **403**, "Just a moment..." |
| A data file | [Postal volumes and revenues 2017 (CSV)](https://www.ofcom.org.uk/__data/assets/file/0018/117306/Postal-volumes-and-revenues-2017.csv), as listed on data.gov.uk | **403**, "Just a moment..." |
| The home page, the sitemap, the open-data page | [www.ofcom.org.uk](https://www.ofcom.org.uk/) | **403**, "Just a moment..." |

Every answer came from Cloudflare (`server: cloudflare`) with the header `cf-mitigated: challenge`. That is a page asking the visitor's browser to show it is a person before the real page is sent. A plain program cannot answer it, and this study did not try.

**What the robots file says.** The robots file is where a website tells machines what they may and may not read. Ofcom's own could not be fetched, but the Internet Archive took a copy on 27 November 2026 ([archived copy](https://web.archive.org/web/20261127160101/https://www.ofcom.org.uk/robots.txt)). It shuts machines out of a handful of back-office and search addresses, and nothing else. On its own terms, published reports and data are open to machine readers. [ASSEMBLER] So the written rule and the gate disagree: the robots file says come in, and the gate says prove you are a person.

---

## 2. What Ofcom says about its data

- **Open data.** Ofcom's open-data page (published 27 November 2023, last updated 24 July 2025; [archived copy, 14 Aug 2025](https://web.archive.org/web/20250814023630/https://www.ofcom.org.uk/about-ofcom/our-research/opendata?language=en)) says: _"Ofcom follows open data principles, making the data we collect and create available to the public wherever possible."_ It adds: _"Where we can make the data available on an open basis, we use the Open Government Licence"_. It gives an address for comments, open.data@ofcom.org.uk.
- **Re-use.** Ofcom's copyright page (last updated 16 March 2023; [archived copy, 10 Jan 2025](https://web.archive.org/web/20250110153934/https://www.ofcom.org.uk/about-ofcom/our-website/copyright/)) says that, unless marked otherwise, its material _"may be reproduced free of charge in any format or medium, provided that it is reproduced accurately and not used in a misleading context"_. Under the Re-use of Public Sector Information Regulations 2015 it says: _"Ofcom is committed to making information available for re-use."_
- **Automated access and bulk download.** No statement was found on either, in the pages that could be read. This is a weak finding, because the pages that might say so are behind the same gate.
- **An API.** Ofcom does run one. Its developer portal at [api.ofcom.org.uk](https://api.ofcom.org.uk/) answered a plain request (**200**). It lists one published interface, the _Ofcom Connected Nations Broadband API_: coverage data by postcode. A call without a key gets **401**, with the message _"Access denied due to missing subscription key"_. The key is free, but getting one means signing up with an account, which this study did not do. The portal says the old mobile coverage API closes on 30 November 2026 and new 2G and 4G/5G coverage APIs are on a new portal. These cover where the networks reach. They do not cover the market statistics: usage, prices, call volumes, who is offline and why.

---

## 3. What the same requests get from comparable publishers

Tested 2026-11-30, about 18:30 UTC, the same way.

| Publisher | Robots file | A page | A PDF or data file | A data interface |
|---|---|---|---|---|
| **Ofcom** | 403 challenge | 403 challenge | 403 challenge | Coverage API: portal 200, data needs a free key (401 without one) |
| GOV.UK (DESNZ and others) | 200 | 200 | 200 ([fuel poverty PDF](https://assets.publishing.service.gov.uk/media/69c3af123ed0546101e0dc3e/Main_Report__2026_Fuel_Poverty_Statistics_Publication_.pdf)) | — |
| ONS | none published (404) | 200 | — | 200 ([api.beta.ons.gov.uk](https://api.beta.ons.gov.uk/v1/datasets), no key) |
| Ofgem | 200 | 200 | 200 (price-cap PDF) | — |
| NESO | 200 | — | 200 (Winter Outlook PDF) | 200 ([CKAN API](https://api.neso.energy/api/3/action/package_list), no key) |
| Scottish Government | 200 | 200 | — | 200 ([statistics.gov.scot](https://statistics.gov.scot/)) |
| Welsh Government | 200 | 200 | — | 200 ([StatsWales](https://statswales.gov.wales/)) |
| National Audit Office | — | — | 200 (June 2026 report PDF) | — |
| **UK Parliament** (Commons Library, Lords Library, committees, research briefing PDFs) | — | **403 challenge** | **403 challenge** | — |
| UK Government Web Archive | — | **405, "Human Verification"** | **405** | — |

"—" means not tested. [ASSEMBLER] Ofcom is not alone. Parliament's library and committee sites sent back the same challenge page, and so did the government's own web archive, in a different form. Of the statistics publishers in the table, Ofcom was the only one whose robots file and published PDFs could not be fetched.

---

## 4. Which Ofcom data a machine can reach, and how current it is

- **data.gov.uk.** The government's data catalogue lists **45** Ofcom datasets with **168** links ([catalogue API](https://ckan.publishing.service.gov.uk/api/action/package_search?fq=organization:office-of-communications&rows=100), read 2026-11-30). The newest link was added on **8 October 2020**. Of the 168, **150** point back to www.ofcom.org.uk (behind the gate), **11** to the government web archive (behind its own check) and **6** to static.ofcom.org.uk, which also answered 403. So the catalogue is reachable, but nearly everything it points to is not, and none of it is newer than 2020.
- **Ofcom's own open-data page** (archived July 2025) lists Communications Market Report data downloads up to **2021**. Newer data exists. It sits on the pages for each report.
- **The Internet Archive.** This is the route that worked. Copies were found and read of the Communications Market Report 2026 (taken 8 August 2026), the telecoms market data page and its Q1 2026 CSV (5 September and 19 August 2026), the March 2026 call-termination statement, the Connected Nations 2025 and Spring 2026 pages, and Ofcom's 2025 analysis of who is offline. It had no copy of the 2025 _Pricing and consumer engagement_ report, which carries the social-tariff take-up figure, so that figure could not be read (see the buffet note, §8). The archive's own record shows that some of its 2026 visits to Ofcom were refused with a 403 too. During this study the archive was briefly offline altogether.

---

## 5. Read against the work

[ASSEMBLER]

**The well.** Sheet 4 draws a full well with the lid on, and lists four kinds of lid: a lock, a price, a rule, or nobody's job to open it. The water here is real, clean and plentiful. Ofcom collects the figures under a duty in law (the Communications Act 2003, s.358, as its own open-data page notes), publishes them, and licenses them for re-use. The lid is the third kind, **a rule**. It is a rule about who may ask, not what they must pay. Anyone who can show they are a person at a browser drinks freely. A program cannot ask at all, even a program run by a person in the public interest that reads slowly and says who it is.

**Held, and not reaching.** `held-value-not-reachable` says value that is kept but does not reach anything is closer to dead than to stored. This case is milder than that. The statistics do reach people, one reader at a time. What they do not reach is the kind of reading that checks many figures at once, keeps them up to date, and catches its own mistakes. That kind of reading is done by machines.

**The cost showed up as error, not as silence.** This is the specimen's sharpest finding. The lid did not stop the buffet study reading Ofcom. It pushed it on to a worse route: figures seen through a search engine's summary. When those were checked against archived copies, several were wrong. One count was for the wrong nation (1,800 premises in Northern Ireland, given as England, where the true figure is 26,000). One share was last year's (13%, where the 2025 figure is 11%). One coverage figure was wrong (89–90%, where Ofcom says 84%). A shut lid does not keep everyone thirsty. It sends some of them to drink from puddles.

**What the lid is probably for.** _This is a guess, not a finding._ Challenge pages like this one are usually switched on to protect a website from abusive traffic: floods of requests, attacks, and lately crawlers that copy whole sites at speed. Those are real costs, a public body has to pay them, and nothing here says the setting is unreasonable for that purpose. Nothing here shows that anyone chose to keep the statistics from machine readers. It may be a default that nobody has looked at in this light. That would make it a lid of the fourth kind as well: nobody's job to open it.

---

## 6. The sharpest objections

1. **A careful person could have done this study by hand.** True. Every figure is one click away in a browser. The lid costs a person's time, not access. [ASSEMBLER] Response: that is the right size for the claim. This is a cost, not a wall. It is paid every time anyone, in any public-interest project, wants to read Ofcom's figures in bulk or keep them current. And it is not small: the buffet study did not take the hand route, and the shortcut it took in its place is how its errors got in.
2. **Automated readers are also what scrapers and attackers are.** True, and this is probably the whole reason for the gate. A challenge page cannot tell a slow public-interest reader from an abusive one. [ASSEMBLER] Response: the two are told apart by behaviour, not by asking. A limit on how fast any one machine may ask stops a flood and still lets a polite reader through. Whether that is cheap for Ofcom to run is not known here.
3. **The Internet Archive route worked.** Mostly true: most of the figures needed were found there. [ASSEMBLER] Response: it is a well reached through a neighbour's garden. It depends on a charity in another country having happened to take a copy, it had gaps (the social-tariff report), it is itself sometimes refused by Ofcom's gate, and it was offline for part of this study. A route that works on a good day is not the same as a door.
4. **Ofcom does publish an API.** True, for coverage. It needs only a free key, which is a sensible lid of a different kind: a name, not a price. [ASSEMBLER] Response: it does not cover the market statistics this study needed, and the note says so rather than claiming there is no machine route at all.
5. **This is one machine, one day.** True. The gate may behave differently from other networks or at other times. The test is cheap to repeat, and the table in §3 says how.

---

## 7. What would lift the lid at almost no cost

[ASSEMBLER] Offered as observations, not as a campaign.

- **Let plain requests through for the robots file and for published documents and data files** (the PDFs and CSVs under `/siteassets/`), with a limit on how fast any one machine may ask. The robots file already says these are open to machines. This would make the gate agree with it.
- **Allow the Internet Archive's crawler through consistently**, so the public copy of the public record has no gaps.
- **A documented data endpoint for published statistics**, like the ones ONS and NESO run with no key, or the same free-key arrangement Ofcom already runs for coverage, extended to the market data.
- **Keep the data.gov.uk listings current.** They exist and they can be read. They stopped in 2020.

Any one of these would make Ofcom's own words, "available to the public wherever possible", true for machine readers too.

---

## 8. What this does and does not show

[ASSEMBLER]

**It shows** that on 30 November 2026 a plain, polite machine request to Ofcom for any published statistic, or for the robots file, was answered with a challenge page. It shows that Ofcom's written rules (its robots file, open-data page and copyright page) invite re-use. It shows that most comparable statistics publishers answered the same request, and that Parliament's sites did not. And it shows that the workaround made a real study less accurate.

**It does not show** intent. It does not show that the setting is wrong for Ofcom's purposes, which this note cannot see. It does not show that the lid has cost anyone anything beyond time and accuracy, or that it reaches past machine readers. It does not show what it would cost Ofcom to open it. It is one specimen of one kind of lid. It is not a measure of how much held value it keeps out of reach.

---

## Sources

Tested directly, 2026-11-30: [www.ofcom.org.uk](https://www.ofcom.org.uk/), [api.ofcom.org.uk](https://api.ofcom.org.uk/), [api-proxy.ofcom.org.uk](https://api-proxy.ofcom.org.uk/broadband/coverage/SW1A1AA), [static.ofcom.org.uk](https://static.ofcom.org.uk/), [gov.uk](https://www.gov.uk/robots.txt), [ons.gov.uk](https://www.ons.gov.uk/), [ofgem.gov.uk](https://www.ofgem.gov.uk/robots.txt), [neso.energy](https://www.neso.energy/robots.txt), [gov.scot](https://www.gov.scot/robots.txt), [gov.wales](https://www.gov.wales/robots.txt), [commonslibrary.parliament.uk](https://commonslibrary.parliament.uk/), [lordslibrary.parliament.uk](https://lordslibrary.parliament.uk/), [committees.parliament.uk](https://committees.parliament.uk/), [researchbriefings.files.parliament.uk](https://researchbriefings.files.parliament.uk/documents/CBP-9802/CBP-9802.pdf), [webarchive.nationalarchives.gov.uk](https://webarchive.nationalarchives.gov.uk/), [nao.org.uk](https://www.nao.org.uk/wp-content/uploads/2026/06/regulating-water-energy-and-broadband-to-protect-consumers-in-vulnerable-circumstances-1.pdf), and the [data.gov.uk catalogue API](https://ckan.publishing.service.gov.uk/api/action/package_search?fq=organization:office-of-communications&rows=100).

Read from Internet Archive copies: Ofcom [robots.txt](https://web.archive.org/web/20261127160101/https://www.ofcom.org.uk/robots.txt) (27 Nov 2026); [Open data](https://web.archive.org/web/20250814023630/https://www.ofcom.org.uk/about-ofcom/our-research/opendata?language=en) (14 Aug 2025); [Copyright and information re-use](https://web.archive.org/web/20250110153934/https://www.ofcom.org.uk/about-ofcom/our-website/copyright/) (10 Jan 2025). The Ofcom statistics read the same way are listed in `NOTES-how-far-from-the-buffet.md`.

---

_A specimen at `forming`. Not a proposition and not on the spine. Sheet 4 draws the well; this is one lid on it, measured._
