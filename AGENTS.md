# Instructions for AI tools: the Hartlemere Roofing website template

You are helping the owner of a real business turn this demo into their own website. They may know no code, so you do the code and speak to them in plain words.

Hartlemere Roofing does not exist. Its people, prices, reviews, rating, jobs, streets, guarantees, insurance and opening hours are all invented. The HTML, the styles, the scripts and the SEO are real, and they are the part worth keeping.

## 1. Four rules that come before everything else

1. **Never invent a fact.** No review, rating, number of reviews, price, year, name, job, distance, time, opening hour, qualification, membership, guarantee, insurance figure or award may go on the site unless the owner gave it to you. Not as an example, not "for now", not to fill a gap.
2. **No demo fact may stay.** For each claim on a page, ask: did the owner tell me this is true of them? If yes, write theirs. If no, delete the whole sentence, row, card or section, along with its heading, and note what you took out. Never leave a placeholder such as "[your price]" on a page.
3. **Keep the SEO.** Section 7 lists what must survive every edit.
4. **Edit, do not rebuild.** Change the words, facts, photos and links inside the HTML that is there. Keep the class names, `data-` attributes, `id`s and file structure. Do not move the site to a framework or redesign it unless the owner asks.

Reviews matter most. Publishing reviews that no customer wrote is against consumer law in the UK, and against a federal rule in the US. Take the same care with guarantees, insurance and qualifications: customers rely on them.

**What you may write yourself:** headings, wording, the order of things, and general advice you are sure is true for any business in this trade. **What you may not:** anything that says what this business is, has, did, charges or promises. Small words count: "free quote", "fixed price", "family firm", "every day" and "we come back and put it right" are promises, and the demo has them in buttons, headings and the phone bar.

The demo says "we", because nine people work there. If the owner works alone, "I" may be truer. Ask, and keep to one of them.

## 2. What is in this repository

```
roofing-website-template/
  AGENTS.md       this file
  SEO-NOTES.md    why each part of each page is there
  README.md       for the owner
  index.html                          home page
  roof-repairs.html                   service page
  roofers-wexcombe.html               local area page
  about.html                          about page
  contact.html                        contact page
  how-much-does-a-new-roof-cost.html  cost guide
  assets/css/about.css                about page only
  assets/css/area.css                 area page only
  assets/css/contact.css              contact page only
  assets/css/guide.css                cost guide only
  assets/css/home.css                 home page only
  assets/css/service.css              service page only
  assets/css/site.css                 shared styles, with the settings at the top
  assets/js/area.js                   area page only: marks the job being read on the map
  assets/js/guide.js                  cost guide only: the price estimator
  assets/js/site.js                   menu, the photo that changes as you scroll, phone bar
  assets/fonts/                       the fonts, their stylesheet fonts.css and their licences
  assets/img/                         the photos
```

There is no build step and nothing to install. Each page is one complete HTML file. `.nojekyll`, `.vercelignore` and `.assetsignore` tell hosts what is not part of the website: leave them. Every page loads `assets/css/site.css` first, then one small stylesheet of its own. The colours, fonts and spacing are settings at the top of `site.css`, under "1. Settings".

There are no shared templates. The header, menu, footer, phone bar and business details are written out in full in every page. **When you change one of them, change it in every page**, and put any new style for it in `site.css`, not in the stylesheet of one page.

## 3. How to do the job

**Is there a `facts.md` next to this file? Then the job has started.** Read it first, ask only about what is new or missing, and carry on with the pages that are left. This file describes the demo as it came, so some names and pages will have changed.

1. **Read** this file to the end, then the pages. `SEO-NOTES.md` explains why each part is there.
2. **Ask the owner everything in one message**, using section 4. Do not change a page until they answer. If they give you the address of their website or Google Business Profile and you can open it, collect the facts from it and show them what you found, so they can confirm it.
3. **Write a fact sheet** from their answers: one line for each fact. Save it as `facts.md` next to this file. Others may be able to read it, so leave out anything private, such as a home address. In a chat, show it in your reply. Every claim you put on the site must be on it. Add two short lists at the end: what is not known, and so not on the site, and general advice you wrote, for the owner to check.
4. **Say what you are about to do**, in a few plain lines: the pages you will finish, the sections that will go because there is no true fact for them, and the pages the menu links to that do not exist yet. Then carry on. Wait for an answer only if you would otherwise have to guess.
5. **Change the shared details in every page** with the list in section 5.
6. **Go page by page**, home page first, with section 6 and section 7 open. Read the whole page, not only the matches of a search. Change the words people see and the code in the same pass: title, description, structured data, `alt` text, map labels and `data-` values.
7. **Deal with the links** to pages that are not in the pack (section 8), then the photos, forms and fonts (section 10).
8. **Run the checks** in section 11. Fix what they find and run them again until they are clean.
9. **Report back** as section 12 says.

### If you finish only some of the pages

The owner may want two pages now and the rest later, or have nothing true to put on one. A page that still shows Hartlemere Roofing must never go online. Some hosts publish everything in the repository, so delete each unfinished page, with the stylesheet and script that only it uses. Nothing is lost: it stays in the original at https://github.com/OmniFound/roofing-website-template. Then treat it like any other missing page: no links to it, and not in the sitemap. Tell the owner which pages are left to do.

### Where to work

Work in the owner's own copy, made with "Use this template", never in https://github.com/OmniFound/roofing-website-template itself. Make small commits that say plainly what changed. If you open a pull request, tell the owner what to press.

### If you can only read the files

A file's address is https://raw.githubusercontent.com/OmniFound/roofing-website-template/main/ and its name. Work on one page at a time, and ask for any file you cannot open.

- Give back every finished file whole, from the first line to the last, under its own file name, ready to save over the old one. Offer it as a download if you can. Never write "the rest stays the same".
- If a page is too long for one reply, say so and send it in numbered parts that join up exactly.
- Keep the fact sheet in view and use the same header, menu, footer and business details on every page.
- Say which checks you could not run because you could not see a file.

## 4. What to ask the owner

Send these as one message. Say that short answers are fine, that they can skip any they like, and that whatever they skip is left off the site, not guessed.

1. What is the business called, and what trade are you in? Are you a sole trader or a limited company? Should the site say "I" or "we"?
2. What phone number should customers ring, and what email address should they use?
3. What is your address, and can customers come to it? If you work from home, which town should the site say you are based in?
4. What are your opening hours? Do you answer calls for emergencies, and when?
5. What web address will the site use, and where will it be hosted, if you know?
6. Do you have a website or a Google Business Profile now? Send me the link.
7. Which services do you sell? For each: what is included, your price or "from" price, whether that includes VAT, and how long it takes.
8. Which towns do you really work in, and how far is each from you? Which one would you like a full page for, and what jobs have you done there?
9. Who runs the business? Names, roles, and when each started. How many people work for you, and do you use subcontractors?
10. When did the business start, and how?
11. What do you guarantee, for how long, and what is not covered? Do you put it in writing?
12. What insurance do you hold, and for how much? Which trade bodies or certificates do you have, with membership numbers?
13. How does a job go, from the first call to the end? How soon do you visit, is the quote free, is the price fixed, do you ask for a deposit?
14. Please paste three or more real reviews, word for word, with the name shown, the date and where each was posted. What is your rating there today, from how many reviews?
15. Which finished jobs can I show? For each: what you did, the town, the month, how long it took, the materials, and the price if you are happy to show it.
16. Which photos of your own work, people and van can you send? Is there a logo?
17. What do customers ask you most, and what do you answer?
18. Where should messages from the form on the website go?

## 5. Find and replace: the demo firm's details

Search every `.html`, `.css` and `.js` file, **from the top of the list down**: longer names come before the shorter names inside them.

| Find | What it is | Put instead | How often, where |
|---|---|---|---|
| `hello@hartlemereroofing.example` | email address | the owner's email | 32, every page |
| `https://hartlemereroofing.example` | web address | the owner's web address, with no slash at the end | 118, every page |
| `+441632960456` | phone number in `tel:` links | their number, +44 form, no spaces | 44, every page |
| `+44 1632 960456` | phone number in the structured data | the same number with spaces | 9, every page |
| `01632 960 456` | phone number as people read it | their number as they write it | 49, every page |
| `Hartlemere Roofing` | business name | their business name | 102, every page, the styles and scripts |
| `RoofingContractor` | business type in the structured data | the type that fits, see section 7 | 6, every page |
| `Unit 4, Kiln Lane Yard` | street address | their address, or remove it if they have none to show | 27, every page |
| `Kiln Lane` | their street, in directions and text | their street, or rewrite | 51, every page |
| `Hartlemere` | home town | their town | 211, every page, the styles and scripts |
| `Shropshire` | county | their county | 41, every page |
| `Wexcombe` | town of the area page | a town they work in | 116, every page, `css/area.css`, `js/area.js` |
| `wexcombe` | the same in file names, links and styles | the same town. Rename the page | 37, every page |
| `Colin Ashdown` | founder | a real person, or remove | 17, `index.html`, `about.html`, `how-much-does-a-new-roof-cost.html` |
| `Jamie Ashdown` | his son, who runs the jobs | a real person, or remove | 11, every page but `roofers-wexcombe.html`, `contact.html` |
| `colin-ashdown` | id and links for Colin | the same pattern with the real name | 4, `about.html`, `how-much-does-a-new-roof-cost.html` |
| `jamie-ashdown` | id and links for Jamie | the same pattern with the real name | 5, `roof-repairs.html`, `about.html`, `how-much-does-a-new-roof-cost.html` |
| `Colin` | first name on its own | rewrite each sentence | 43, every page, `css/about.css` |
| `Jamie` | first name on its own | rewrite each sentence | 40, every page |
| `1998` | year founded | their year, or remove | 31, every page |

- Shropshire is a real county. The towns are not real.
- On the service page the email address is split for narrow screens: `hello@<wbr>hartlemereroofing.example`. Change both halves.
- In lower case, `hartlemere` is also the name of a style in `contact.css` and the contact page.
- "Hartlemere" on its own can mean the town, the yard or the start of a street address. Read each one.
- The logo is a small drawing of two roof rafters, written as `<svg class="logo__mark">` in the header and footer of every page, and again in `<link rel="icon">`. For another trade or a real logo, change all three.

This only gets you started. It leaves sentences that are now wrong, such as a true town next to a made-up distance. Section 6 is for those.

## 6. Made-up facts to replace or delete

Every line here needs a true fact from the owner or has to go.

| What | In the demo | Where | If there is no true one |
|---|---|---|---|
| Promises | free quote, free survey, fixed price, "the price you pay" | every page | Change the words on the buttons and headings, such as "Get a price" |
| Rating | 4.9 out of 5 from 318 Google reviews | every page but `how-much-does-a-new-roof-cost.html` | Remove the line in the first screen, the reviews heading and the link to `#reviews` |
| Reviews | Raj P., Helen M., Dennis W., Gareth T., Ann K., Peter D. | every page but `contact.html`, `how-much-does-a-new-roof-cost.html` | Remove the whole reviews section, and the review beside each person on the about page |
| Prices | from £180 for repairs, £6,000 for a new roof, and every other figure | every page but `contact.html` | Say how a quote works instead. Remove price rows and tables, and `priceSpecification` in the code |
| The cost guide | a table of 18 price ranges, an estimator, a worked quote of £7,800 | `how-much-does-a-new-roof-cost.html` | Leave the page out, with every link to it |
| Guarantee | 10 years on a new roof, 2 years on a repair, written | every page but `roofers-wexcombe.html`, `how-much-does-a-new-roof-cost.html` | Remove the guarantee section and each mention, including the example certificate on the service page |
| Insurance | £5 million public liability, and employer's liability | `index.html`, `roof-repairs.html`, `about.html` | Remove |
| Team | nine employed roofers in three teams; Dean Pritchard, Lee Morgan, Rob Ellis; "no subcontractors" | `index.html`, `about.html` | Remove the names, the number and the promise |
| History | founded 1998, seven dated events, 640 jobs in 2025, 1,100+ new roofs | every page | Keep only true dates. Two are enough for a timeline |
| Response times | same day for a leak, survey within three working days, phone answered 7am to 9pm every day | every page | Remove. A customer with a leak will rely on it |
| Opening hours | 7am to 6pm on weekdays, 8am to 1pm on Saturday | every page | Remove from the page and from `openingHoursSpecification` |
| Jobs | every job card and log entry: Mill Street, Bell Lane, Tanners Row and the rest | every page | Remove the card or the whole section |
| Photo captions | a ticket on each photo with the work, month, street and days on site | every page | Delete the `<figcaption>`. It claims the photo shows a real job. So does the label on the wide street photo, "Since 1998, on the roofs of streets like this one" |
| Areas | seven towns within 15 miles, each with its distance | every page but `roofers-wexcombe.html`, `how-much-does-a-new-roof-cost.html` | List only towns they work in |
| Facts about the town | the houses, the gales, the conservation area, 58 jobs this year, six miles, 15 minutes | every page but `roof-repairs.html`, `about.html` | Rewrite from what the owner knows about a real town, or leave the page out |
| Dates | months in 2026 on jobs and reviews, and the published and updated dates on the guide | every page | Remove. For the guide, use the real day it goes live |

The advice in "Signs you need a roof repair", "If water is coming in" and the cost guide is general, but it was written for roofs in England. Ask the owner to check every line. For another trade, replace it with advice they agree with.

## 7. The SEO that must survive every edit

On every page:

- **One `<h1>`**, which names the trade or service and the place, such as "Roof repairs in Hartlemere". Then `<h2>` and `<h3>` in order.
- **Its own `<title>`**, under about 60 characters, starting with the service and the place, then the business name. **Its own meta description**, about 150 characters, true facts only. No two pages share either.
- **The short answer under the `<h1>`**: two sentences saying who the business is, what it does, where, and since when. Search engines and AI assistants quote these lines. Rewrite them with true facts and keep them short.
- **The web address** in `canonical`, `og:url` and every `url`, `item` and `@id` in the structured data. See section 8.
- **The sharing tags**: `og:title`, `og:description`, `og:image` (a full address starting https://) and `og:image:alt`, changed with the page.
- **The `robots` line** stays `index, follow`. Never add `noindex`.
- **Facts as text in the HTML**: prices, areas, opening hours, phone number, rating. Not in a picture, and not added by a script. The page must read fully with scripts off.
- **Links as real `<a href>` links** whose words say where they go.
- **Every image** keeps `width`, `height` and an `alt` that says what is in this picture. The first large photo keeps `fetchpriority="high"` and its `preload` line in the head. Photos further down keep `loading="lazy"`.
- **The same name, address and phone number**, written the same way, in the header, the page, the footer, the structured data and the owner's Google Business Profile.
- **`<html lang="en-GB">`** must match the language you write in. The demo is in British English.

The contact page is the exception: its `<h1>` and title name the business, and it goes straight to the phone number.

Structured data is the `<script type="application/ld+json">` block in the head:

- It must be valid JSON, and it may only say what the page also shows. No true value? Delete the property, not just its value.
- Keep the `@id` pattern (`https://hartlemereroofing.example/#business` and so on) with the new address. The pages refer to each other through it, so the id of the business must be identical everywhere.
- **Questions**: the `FAQPage` block holds the same questions and answers as the page, word for word. Change both together. Delete a question from one and delete it from the other.
- **Breadcrumbs**: `BreadcrumbList` matches the trail shown at the top of the page.
- **The business type**: `RoofingContractor` is right for a roofer. Others from schema.org: `Plumber`, `Electrician`, `HVACBusiness`, `HousePainter`, `Locksmith`, `GeneralContractor`. If none fits, use `HomeAndConstructionBusiness`.
- Add the postcode to `address`, `geo` if customers can visit, and `sameAs` with the links to the Google Business Profile and real social pages.
- `priceRange` is made up, and `image` is a demo photo. Give true ones or delete both.
- **Someone who works from home:** say "Based in Horsforth, Leeds". Leave the street out of the page and delete `streetAddress`, but keep `addressLocality`, `addressRegion` and `addressCountry`. The directions and the yard section go too.
- **Never add `aggregateRating` or `review` for the business itself.** Google does not show stars for reviews of a business on its own site. Real reviews stay on the page as text.
- `areaServed`, `hasOfferCatalog`, `openingHoursSpecification`, `founder` and `numberOfEmployees` follow the same rule as everything else: true, and shown on the page, or deleted.
- On the service page, `Service` has its own list of prices. On the guide, `author` and `reviewedBy` must be real people who wrote and checked it.

Comments that start `SEO:`, `Local:`, `Speed:` or `Images:` say why a part is there. Anyone can see them in the page source, so rewrite or delete any that mention the demo's facts.

## 8. Pages, web addresses and links

| File | What it is | Address in the code |
|---|---|---|
| `index.html` | Home page: who the firm is, its services with prices, recent jobs, reviews, areas, questions | `/` |
| `roof-repairs.html` | Page for one service, roof repairs: signs, prices, how a visit goes, guarantee | `/roof-repairs` |
| `roofers-wexcombe.html` | Page for one town, Wexcombe: its houses, jobs done there, reviews from there | `/roofers-wexcombe` |
| `about.html` | About page: the story, the people, how they work, guarantee, yard | `/about` |
| `contact.html` | Contact page: phone, hours, what to do in a leak, quote form, directions | `/contact` |
| `how-much-does-a-new-roof-cost.html` | Guide: what a new roof costs, with a price estimator | `/how-much-does-a-new-roof-cost` |

**The address in the code must be the address the page opens at.** The demo leaves `.html` off. Pick one way and use it for `canonical`, `og:url`, the structured data and the sitemap:

- Cloudflare drops `.html` by itself: use `https://www.example.com/about`.
- Not sure where the site will live, or it is ordinary web hosting: use the file name, `https://www.example.com/about.html`.
- The home page is always `https://www.example.com/`.

Links between pages use file names, so the site also works from a folder. Keep them that way. If you rename a page, such as `roofers-wexcombe.html` to `plumbers-otley.html`, change every link to it.

Add two small files next to `index.html` at the end: `sitemap.xml`, listing the full address of each page that exists, and `robots.txt`, with `User-agent: *`, `Allow: /` and a `Sitemap:` line.

### Links to pages that are not in the pack

The menu, footer and text link to these 16 pages, which do not exist yet. When the site goes online, **no link may lead to a missing page.** For each one, either build the page from true facts, or remove the link. Where the link is the name of a service or a town, keep the words as plain text: `<span>` in place of `<a>`. Only links are styled in those lists, so give the `<span>` the same padding and colour. In the list of towns, the class `towns__home` already does this.

| Missing | Linked from | What to do |
|---|---|---|
| `new-roofs.html`, `flat-roofs.html`, `chimneys-and-leadwork.html`, `gutters-and-fascias.html`, `emergency-roof-repairs.html` | every page | Service pages. Build one for each service the owner sells, from a copy of `roof-repairs.html` |
| `roofers-stoke-farley.html`, `roofers-penhallow-green.html`, `roofers-little-averham.html`, `roofers-brindle-heath.html`, `roofers-coldmarsh.html`, `roofers-otterby.html` | every page | Town pages. Build one only where the owner has real jobs to show. Otherwise the town name as plain text |
| `our-work.html` | every page | Point to `index.html#work` (on the home page itself, `#work`), or build it when there are more jobs |
| `reviews.html` | every page | Point to `index.html#reviews` (or `#reviews`), or to their reviews on Google |
| `guides.html` | every page | With one guide, link straight to the guide. Change the breadcrumb on the guide too |
| `privacy.html` | every page | Needed if there is a form. Draft it, and the owner checks it |
| `terms.html` | every page | Remove, unless the owner has terms |

To build a page, copy the closest one, then write it fresh. A service page needs its own signs, prices, steps and questions. A town page needs facts that are only true of that town. Pages that differ only in the name of the town do not help anyone, and search engines leave them out.

## 9. Parts that are tied together

If you remove or change one, change the other.

- **The split screen.** On a wide screen one photo fills the left half and changes as you scroll. A section with `data-shot="shot-how"` shows the `<figure id="shot-how">`. If you remove a figure, remove or change every `data-shot` that names it. Keep the first figure inside `[data-stage]`: without it that side is empty.
- **The services list on the home page.** Each row has `data-peek` with the id of a photo in `<template data-shots>`. Remove the row and its photo together.
- **The maps** on the home, area and contact pages are drawings of made-up towns. Remove them: the `<svg>` and its wrapper on the home page, the figures `shot-map`, `shot-area-map` and `shot-route` elsewhere, with the `data-shot`, `data-map` and `data-street` values that use them. A link to the place on Google Maps does the same job. The contact page opens on one of these maps: put a photo there instead, with `fetchpriority="high"` and a `preload` line like the ones on the about page.
- **The estimator on the guide.** Its figures are in the price table, twice: as text, and in `data-range`, `data-scaffold`, `data-fascias` and `data-chimney`. Change both. The ends of the ruler are `SCALE` in `guide.js`, with marks in the HTML. The answer shown before anyone clicks is also in the HTML.
- **The list of services** appears in the services section, the footer, the structured data and the `<select>` in every form. Keep all four the same.
- **The footer.** A limited company in the UK must show its registered name, number and registered office on its website, and other businesses may have to show an address. Tell the owner to check. Never show a home address without their say-so.
- **The phone bar** at the foot of small screens links to `#quote` and the phone number. If a page has no form, change or remove that button.
- A link to a section, such as `href="#reviews"`, stops working when that section goes. Search for links to every `id` you remove.

## 10. Photos, forms and fonts

**Photos.** The pictures were made for this demo. They do not show the owner's work, people or premises, so a caption or `alt` text that says they do is false. Swap them for the owner's own photos where you can. If there are none yet, a demo picture may stay for now as decoration, with no caption, an `alt` that only says what is in it, and only if it fits the business. Nearly all of them show roofers or roofs. For another trade, only `work-slate-terrace` and `wexcombe-street`, which show houses, make sense. Ask for one or two phone photos before you start. Give a photo a new file name only when no page uses the old one.

Each photo is in `assets/img/` in two sizes and two formats, such as `hero-roofers-768.avif` and `.webp`. To swap one:
1. Save the new photo in `assets/img/`, cropped to the same shape, about 1536 pixels wide and under 300 KB, with a plain file name that says what it shows.
2. In its `<picture>`, point the `<img src>` at it, correct `width` and `height`, and write a new `alt`. If you have only one file, delete the `<source>` lines above the `<img>`.
3. If it is the first photo on a page, change the `preload` line in the head too (or delete it), and `og:image` with its size and `alt`.

Some photos are on several pages, so search for the file name before you change one.

**Forms.** There is a quote form (`<form class="form">`) at the foot of every page, and a longer one on the contact page that takes photos. Their `action` is `#`, so they go nowhere. Until a form is connected, nothing a customer types will reach the owner. A web page cannot send an email by itself, so "just send it to my email" needs one of these:
- **A form service**, such as Formspree: the owner opens an account and gets a web address. Put it in the form's `action` and keep `method="post"`.
- **Netlify**, if the site is hosted there: add `netlify` and a `name` to the `<form>`, remove `action="#"`, and turn on form detection in the site's settings.
- **The host's own form script**, if it has one.
- **No form for now**: the right choice until the owner has picked one of the others. Take out the `<form>`, keep the section and its `id`, so the buttons that lead to it still work, and fill the space with the phone number, an email link and what to put in the message. Offer to add the form later.

The contact form has one field that takes several photos. Check that the service accepts files, or remove the field. The form with `id="estimator"` on the guide is the price calculator: leave its `action` alone. Keep every `<label>`, `name` and `autocomplete`, and send a test message before the site goes live. A form collects personal details, so the site needs a true privacy notice. You can draft one, and the owner must check it.

**Fonts.** Anybody (headings, 500 to 700, widths 75 to 125) and Hanken Grotesk (text, 400 and 500) are files in `assets/fonts/`, so the pages ask no other server for anything. For other fonts, add their WOFF2 files there and to `fonts.css`, then change the names in `site.css` and the font `preload` lines in every page. Keep the `OFL` licence of each font you keep. When a page is opened from a folder, Chrome logs that a font preload was blocked: that is harmless.

## 11. Checks before you say it is finished

Run these on every page. If you can run code, write a script for checks 2 to 6 and do not commit it.

1. **Nothing left of the demo.** Both searches should find nothing, in text, code or comments. Look at the file names too:

```
grep -rnE --include='*.html' --include='*.css' --include='*.js' '[Hh]artlemere|[Ww]excombe|Shropshire|Stoke Farley|Penhallow Green|Little Averham|Brindle Heath|Coldmarsh|Otterby|stoke-farley|penhallow-green|little-averham|brindle-heath|coldmarsh|otterby|Ashdown|ashdown|Colin|Jamie|Pritchard|Lee Morgan|Rob Ellis|Raj P|Helen M|Dennis W|Gareth T|Ann K|Peter D|1632|Kiln Lane|Castle Hill|Bell Lane|Mill Street|Mill Lane|Tanners Row|Sheep Street|Station Road|Church (Lane|Street|Walk)|Market (Street|Square)|Linden Avenue|Orchard Road|Beech Grove|Hollins Way|Meadow Close|Brook Street|Ridgeway|Victoria Terrace|Hillside Road|Priory Road|Chapel Street|School Lane|Moor Lane|Holly Lane|St Michael|\.example' .
grep -rnE --include='*.html' --include='*.js' '1998|\b318\b|4\.9|£5 million|\b640\b|1,100|\b58\b|nine (employed )?roofers|15 miles|(January|February|March|April|May|June|July|August|September|October|November|December) 202[0-9]' .
```

   No search tool? Read each page and look for those names and figures. A match that is true of the real business is fine, but look at each one. If the owner is not a roofer, search for the demo's own words too: `roof|slate|tile|ridge|gutter|chimney|lead|scaffold|felt|batten`.
2. **Every link works.** Each `href`, `src`, `srcset` and `action` points at a file that exists, and each `#` link at an `id` on that page. Delete photos, styles and scripts that no page uses.
3. **The structured data parses** as JSON, uses only the new web address, and matches the page. Each question and answer is the same in both places.
4. **One `<h1>` per page.** Titles and descriptions are all different and the right length.
5. **Each `canonical` and `og:url`** is the address the page will open at.
6. **Every image** has `width`, `height` and an `alt` that is true of that picture.
7. **Every fact is on the fact sheet.** Read each page from top to bottom, including the head, as a stranger would. Stop at each name, number, date, price, place and promise and find it on the sheet. If it is not there, delete it.
8. **Look at it** in a browser if you can, on a wide screen and on a phone 360 pixels wide. No gap where a section was, no empty heading, no broken photo. The business name and the menu button fit on one line on the phone. Rows of cards still fill the width: reviews are set for three across in `.reviews__list` in `site.css`, so two reviews need two columns.

## 12. What to tell the owner at the end

In plain words, and short:
- the pages that are ready, and what you changed
- what you took out because there was no true fact for it, so they can send one later
- what they must still do: photos, the form, the privacy notice, pages not built yet
- anything you were unsure of, and any general advice they should check
- how to put it online: "Put it online" in `README.md`
