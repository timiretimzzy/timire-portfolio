import type { Project } from './types'
import { img } from '../lib/asset'
import { places } from './places'

/**
 * Bill of materials: every project in the study.
 *
 * Voice: the site is written by a researcher studying Tawanda Timire through
 * his work. Third person throughout. Dry where it helps; plain where it is
 * a fact.
 *
 * Provenance:
 * - `s(...)` per subject: Tawanda's own account, not independently checked.
 * - `v(...)` observed on a live public page; the text gives the date.
 * - `f(...)` from the files: read in the project's own documentation, source
 *            tree or test reports, which Tawanda showed the researcher. Only
 *            design and capability are described. No source code,
 *            credentials, device identifiers, customer data or licensing
 *            internals are published, and these sheets must stay that way.
 *
 * Incomplete material stays out of published sheets until it can be checked.
 */

const s = (text: string) => ({ text, evidence: 'stated' as const })
const v = (text: string) => ({ text, evidence: 'verified' as const })
const f = (text: string) => ({ text, evidence: 'inspected' as const })


const allProjectRecords: Project[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: 'fiscalstack',
    item: 1,
    name: 'FiscalStack Solutions',
    kind: 'commercial',
    mechanisms: ['A', 'B', 'D'],
    status: 'operating',
    statusEvidence: 'stated',
    summary: 'The subject\u2019s company. Fiscal point-of-sale and business software designed for real tills, unreliable connectivity and the books that have to balance afterwards.',
    accent: 'ink',
    role: {
      body: 'Founder and Managing Director. The work spans product decisions, architecture, Windows and web development, fiscalisation and API integration, testing, deployment, customer onboarding and support.',
    },
    problem: {
      body: 'Businesses in Zimbabwe must issue tax-compliant fiscal receipts through ZIMRA\u2019s Fiscal Device Management System, keep stock and books straight, and often trade in more than one currency, on power and connectivity that nobody would call guaranteed. Most of them do not want an ERP. They want the till to work, the receipt to be valid, and the month-end numbers to agree.\n\nFiscalStack is his answer: a fiscal engine, point-of-sale systems built on it for shops and restaurants, a Lesotho edition for a different tax authority, and integrations that add fiscalisation to software a business already runs.',
    },
    constraints: {
      facts: [
        s('ZIMRA fiscalisation requirements for receipts, credit notes and the fiscal day.'),
        s('Multi-currency trading.'),
        s('Unreliable power and network, so a sale can never depend on being online.'),
        s('Customers who already have systems and will not replace all of them.'),
      ],
    },
    architecture: {
      body: 'The product line, as the files lay it out: one fiscal engine underneath; a retail POS, a restaurant POS and an Android edition on top of it; a Lesotho port against a different revenue authority; and integration work that places the same engine behind other people\u2019s software. ClubStack and EduStack sit alongside as separate products under the same company. Each has its own sheet.',
      facts: [
        f('Windows desktop applications in C# on .NET Framework 4.8 (WPF), with SQLite for local fiscal storage, BouncyCastle for certificates and signing, and Inno Setup installers.'),
        v(`The company website describes tax-compliant invoicing and point of sale: issuing fiscal receipts, managing inventory and working offline.`),
      ],
    },
    decisions: {
      body: 'The decisions that matter were taken at product level and are recorded on the product sheets. One rule recurs in every one of them: a sale is never blocked by the network. Receipts are fiscalised immediately when the authority can be reached and queued for batch submission when it cannot.',
    },
    challenges: {
      body: 'The difficult part of business software is rarely the screen. It is a sale made with no connection, a receipt fiscalised hours later, a transaction that must never be submitted twice, a counter that must never go backwards, and books that still have to reconcile. That problem space is drawn below.',
    },
    results: {
      body: 'FiscalStack operates a product line for fiscal point of sale, business workflows and integrations. The sheets that follow examine the engineering without publishing customer data or unsupported adoption figures.',
    },
    stack: [
      { name: 'C#', evidence: 'inspected' },
      { name: '.NET Framework 4.8 / WPF', evidence: 'inspected' },
      { name: 'SQLite', evidence: 'inspected' },
      { name: 'BouncyCastle', evidence: 'inspected' },
    ],
    links: [
      { label: 'fiscalstack.co.zw', href: places.fiscalstackZw, kind: 'company' },
      { label: 'fiscalstack.co.ls', href: places.fiscalstackLs, kind: 'company' },
    ],
    plates: [
      { src: img('fiscalstack/brand/01-site.webp'), alt: 'FiscalStack Zimbabwe home page with the headline Get Fiscalised and Keep Your Business Compliant.', caption: 'The company site for Zimbabwe.', nature: 'screenshot', width: 1440, height: 738 },
    ],
    related: ['fiscalstack-engine', 'fiscalstack-retail', 'fiscalstack-restaurant', 'fiscalstack-fieldpos', 'fiscalstack-web', 'fiscalstack-lesotho', 'fiscalstack-integrations', 'fiscalstack-online-store', 'butchery-pos', 'clubstack', 'edustack'],
    diagram: 'fiscal-problem-space',
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'fiscalstack-retail',
    item: 2,
    name: 'FiscalStack Retail POS',
    parent: 'fiscalstack',
    kind: 'commercial',
    mechanisms: ['A', 'B', 'D'],
    status: 'built',
    statusEvidence: 'inspected',
    summary: 'The Windows till: ring up, fiscalise, manage stock and keep trading offline. The queue is a ruthless load test.',
    accent: 'ink',
    role: {
      body: 'Product owner and developer. The recorded requirements focus on predictable environment switching, tax rates kept with product data, a clear day-close workflow and reliable receipt numbering.',
    },
    problem: {
      body: 'A retail till has to ring up a basket quickly, produce an accepted fiscal receipt, update stock and leave records the back office can reconcile. In a shop, the queue is the specification: a slow sale is visible to everyone waiting behind it.',
    },
    constraints: {
      facts: [
        f('Windows 10/11 desktop application (WPF, .NET Framework 4.8), shipped with an installer and in-app updates.'),
        f('For retail shops, supermarkets and any VAT-registered business in Zimbabwe that must issue ZIMRA-compliant receipts.'),
        f('Offline-first: sales complete without internet; receipts queue locally and are batch-submitted when the connection returns.'),
      ],
    },
    architecture: {
      body: 'Two components with a hard line between them. The POS application owns the screens, products, users, cart, receipt journal and printing. The fiscal engine owns everything the tax authority cares about: the protocol, certificates, signing, counters and the fiscal database. The application never speaks to ZIMRA except through the engine.',
      facts: [
        f('Fiscal day lifecycle handled end to end: register the device on first run, open the day, fiscalise each sale, close the day with signed counters, then submit any queued receipts.'),
        f('Each receipt is hashed and signed, and chained to the previous receipt of the day.'),
        f('Several tills can share one catalogue and stock: one till acts as host and owns products, stock, users and suppliers; the others send each sale to it over the shop\u2019s network and adopt the balance it reports back, checking for changes on a short polling cycle.'),
      ],
    },
    decisions: {
      facts: [
        f('Test and production configuration is explicit, and product tax data is maintained with the product catalogue.'),
        f('Day-close and credit-note workflows include operator checks intended to reduce avoidable errors.'),
      ],
    },
    challenges: {
      body: 'The core challenge is to keep a sale usable for the cashier while maintaining an accurate fiscal and stock record. The application separates the point-of-sale workflow from the shared fiscal component and keeps day-close operations explicit.',
    },
    results: {
      facts: [
        f('Features recorded in the product documentation: product catalogue with barcodes and per-product tax rates, holds (park and recall), till open and close with float, stock deduction and counts, X report and sales reports, user roles with PIN login, 48 mm and 58 mm thermal receipts.'),
        f('Interface in English and Simplified Chinese, switchable at runtime.'),
      ],
      awaiting: ['Publishable evidence of use: sectors or a customer you are allowed to name.'],
    },
    stack: [
      { name: 'C#', evidence: 'inspected' },
      { name: 'WPF, .NET Framework 4.8', evidence: 'inspected' },
      { name: 'SQLite', evidence: 'inspected' },
      { name: 'Inno Setup', evidence: 'inspected' },
    ],
    links: [{ label: 'fiscalstack.co.zw', href: places.fiscalstackZw, kind: 'company' }],
    plates: [
      { alt: 'Reserved plate: FiscalStack Retail POS sales screen.', caption: 'Sales screen at the till.', nature: 'awaiting' },
      { alt: 'Reserved plate: FiscalStack Retail POS onboarding or Close Day screen.', caption: 'Opening and closing the fiscal day.', nature: 'awaiting' },
      { alt: 'Reserved plate: a printed fiscal receipt from FiscalStack Retail POS.', caption: 'A fiscal receipt as printed.', nature: 'awaiting' },
    ],
    related: ['fiscalstack-engine', 'fiscalstack-restaurant', 'fiscalstack-lesotho'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'fiscalstack-restaurant',
    item: 3,
    name: 'FiscalStack Restaurant POS',
    parent: 'fiscalstack',
    kind: 'commercial',
    mechanisms: ['A', 'B', 'D'],
    status: 'built',
    statusEvidence: 'inspected',
    summary: 'A restaurant is not a shop with plates. Tables, open bills, the kitchen, split cheques, and a fiscal receipt only when somebody finally pays.',
    accent: 'ink',
    role: {
      body: 'Product owner and developer. The restaurant edition is a fork of the retail POS, and the files show it being measured, feature by feature, against a long-established restaurant POS used as the functional reference.',
    },
    problem: {
      body: 'In a shop the sale starts and ends at the till. In a restaurant it starts at a table and wanders: orders stay open, tables move, somebody wants the bill split three ways, the kitchen needs to know before anybody has paid, and the receipt the authority cares about arrives at the end of all that. Bolting that onto a retail till produces a system that annoys waiters, and waiters remember.',
    },
    constraints: {
      facts: [
        f('Fiscalisation happens only at settlement: everything before payment (orders, proformas, kitchen dockets) is deliberately non-fiscal.'),
        f('Built on the same engine and shared data location as the retail POS.'),
      ],
    },
    architecture: {
      facts: [
        f('Areas and tables with colour-coded states; open bills that persist before payment; take-away; proforma printing.'),
        f('Kitchen dockets with a line state machine: new, submitted, ready, served. Courses for starter, main and dessert.'),
        f('Portions and order tags priced into the VAT base; mandatory tags enforced.'),
        f('Bill operations: merge, transfer, split and void; discounts and service charges with VAT apportioned proportionally; split and multi-tender payment.'),
        f('Work periods, customer accounts with printed statements, a time clock, and inventory with recipes consumed at settlement.'),
        f('Reports by date range: by server, category, table, payment method and tax.'),
      ],
    },
    decisions: {
      body: 'The product is organized around open orders and tables rather than a single checkout queue. That distinction drives the order, kitchen and payment flows; it is not a retail till with restaurant labels pasted on.',
    },
    challenges: { awaiting: ['A real service-time problem from a site and how it was fixed.'] },
    results: {
      facts: [f('Clean release build and 148 of 148 automated tests passing (77 retained from the retail POS, 71 restaurant-specific), as recorded in the project\u2019s QA inventory.')],
      awaiting: ['Publishable evidence of use.'],
    },
    stack: [
      { name: 'C#', evidence: 'inspected' },
      { name: 'WPF, .NET Framework 4.8', evidence: 'inspected' },
    ],
    links: [{ label: 'fiscalstack.co.zw', href: places.fiscalstackZw, kind: 'company' }],
    plates: [
      { alt: 'Reserved plate: FiscalStack Restaurant POS table map.', caption: 'Tables and open bills.', nature: 'awaiting' },
      { alt: 'Reserved plate: FiscalStack Restaurant POS kitchen screen.', caption: 'Kitchen dockets and line states.', nature: 'awaiting' },
    ],
    related: ['fiscalstack-retail', 'fiscalstack-engine', 'clubstack'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'fiscalstack-integrations',
    item: 4,
    name: 'FiscalStack Integrations',
    parent: 'fiscalstack',
    kind: 'engineering',
    mechanisms: ['A', 'B', 'D'],
    status: 'built',
    statusEvidence: 'inspected',
    summary: 'For businesses that like their current software and still need valid fiscal receipts. He builds the bridge, not the replacement.',
    accent: 'cobalt',
    role: { body: 'Design, implementation and verification.' },
    problem: {
      body: 'Plenty of businesses already run software they like, or at least software they are not replacing this year. What they need is for that system to produce fiscal documents the authority accepts, and for the records on both sides to agree. Integration work lives in the gap between two systems that were never introduced to each other, and most of the job is making sure they cannot misunderstand each other quietly.',
    },
    constraints: {
      facts: [
        f('The host system is someone else\u2019s product and cannot be recompiled.'),
      ],
    },
    architecture: {
      body: 'Two integration patterns appear in the files.',
      facts: [
        f('A plug-in integration connects an existing Windows point-of-sale product to the FiscalStack fiscal engine without replacing its front end.'),
        f('A separate fiscal print-driver project is specified as a Windows application for receiving, fiscalising and printing invoices from billing software.'),
      ],
    },
    decisions: {
      facts: [
        f('Every integration runs through the same FiscalStack engine as the company\u2019s own tills, so counters, signing and offline queuing behave identically whoever owns the front end.'),
        s('The same approach extends to the widely known point-of-sale and business applications in use in the market; he integrates them as clients need.'),
      ],
    },
    challenges: { awaiting: ['One integration story that can be told without naming the client.'] },
    results: { awaiting: ['Print driver status: specified, in development or shipped.'] },
    stack: [
      { name: 'C#', evidence: 'inspected' },
      { name: '.NET Framework', evidence: 'inspected' },
      { name: 'PowerShell deployment', evidence: 'inspected' },
    ],
    links: [{ label: 'fiscalstack.co.zw', href: places.fiscalstackZw, kind: 'company' }],
    plates: [{ alt: 'Reserved plate: integration data-flow diagram.', caption: 'Integration data flow, client details removed.', nature: 'awaiting' }],
    related: ['fiscalstack-engine', 'fiscalstack-retail', 'fiscalstack-lesotho'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'fiscalstack-engine',
    item: 16,
    name: 'FiscalStack Engine',
    parent: 'fiscalstack',
    kind: 'engineering',
    mechanisms: ['B', 'D', 'A'],
    status: 'built',
    statusEvidence: 'inspected',
    summary: 'The shared .NET component behind FiscalStack\u2019s fiscal products: one place for device operations, document signing and offline submission.',
    accent: 'cobalt',
    role: { body: 'Designed and built by the subject as the shared core of the product line.' },
    problem: {
      body: 'Every fiscal product needs a consistent way to communicate with the authority and keep working when a connection drops. The engine centralizes that work so the POS applications and integrations do not each implement their own version of the rules.',
    },
    constraints: {
      facts: [
        f('Runs server-to-server against the authority\u2019s API; no separate fiscal hardware box is needed at the till.'),
        f('Must keep counting and signing correctly while offline, and reconcile cleanly when the connection returns.'),
      ],
    },
    architecture: {
      facts: [
        f('A .NET class library provides a shared interface for device setup, fiscal status, day operations, receipt submission and batch submission.'),
        f('SQLite stores local fiscal records and queued work for offline operation.'),
        f('Fiscal document signing and response handling sit behind the shared engine interface.'),
      ],
    },
    decisions: { body: 'One engine, many front ends. The retail POS, restaurant POS, Lesotho edition and integrations share the same fiscal component instead of maintaining separate implementations.' },
    challenges: { awaiting: ['A hard bug in counters, signing or day close, and how it was found.'] },
    results: { awaiting: ['Anything publishable about devices registered or receipts processed.'] },
    stack: [
      { name: 'C#', evidence: 'inspected' },
      { name: 'SQLite', evidence: 'inspected' },
      { name: 'BouncyCastle', evidence: 'inspected' },
      { name: 'Newtonsoft.Json', evidence: 'inspected' },
    ],
    links: [{ label: 'fiscalstack.co.zw', href: places.fiscalstackZw, kind: 'company' }],
    plates: [],
    related: ['fiscalstack-retail', 'fiscalstack-lesotho', 'fiscalstack-integrations'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'fiscalstack-lesotho',
    item: 17,
    name: 'FiscalStack Lesotho POS',
    parent: 'fiscalstack',
    kind: 'commercial',
    mechanisms: ['A', 'B'],
    status: 'built',
    statusEvidence: 'inspected',
    summary: 'The same till, taught a second country. Ported from Zimbabwe\u2019s ZIMRA rules to the Revenue Services Lesotho e-invoicing gateway.',
    accent: 'cobalt',
    role: { body: 'Porting, analysis and implementation. The files include his own written record of every difference between the two authorities and the decision taken for each.' },
    problem: {
      body: 'Two tax authorities, two ideas of what a fiscal receipt is. A port that only swaps the logo produces receipts the second authority rejects. This one starts from a side-by-side comparison of the two systems and changes the till wherever the rules genuinely differ, and nowhere else.',
    },
    constraints: {
      facts: [
        f('Lesotho trades in maloti only, so the dual-currency handling of the Zimbabwe edition is removed.'),
        f('The Lesotho gateway is offline-first by design: retryable failures queue receipts, which are then sent as batch files.'),
        f('The fiscal day is a local period reconciled at close, instead of a day number issued by a central server.'),
      ],
    },
    architecture: {
      facts: [
        f('Same POS application, re-pointed at a Lesotho edition of the engine through a thin, thread-safe wrapper.'),
        f('Submission service rewritten around the batch model: build the offline file, submit it, remove only the matching queued documents on success, archive what was sent, and never delete anything on a failure.'),
        f('Tax handling re-mapped to the Lesotho categories, including fixed and percentage levies configured per product.'),
      ],
    },
    decisions: {
      facts: [
        f('Any retryable result counts as accepted locally, so the till keeps selling whatever the gateway is doing.'),
        f('The environment can be switched between test and production at runtime without recreating the device.'),
        f('Points that need the authority\u2019s confirmation before production are listed as open decisions, not guessed.'),
      ],
    },
    challenges: { awaiting: ['What surprised you most about the Lesotho rules.'] },
    results: {
      facts: [f('Release build with zero warnings, as recorded in the port notes.')],
      awaiting: ['Status in Lesotho: pilot, live, or awaiting approval.'],
    },
    stack: [
      { name: 'C#', evidence: 'inspected' },
      { name: 'WPF', evidence: 'inspected' },
    ],
    links: [{ label: 'fiscalstack.co.ls', href: places.fiscalstackLs, kind: 'company' }],
    plates: [{ src: img('fiscalstack/lesotho/01-site.webp'), alt: 'FiscalStack Lesotho home page beside a sample fiscal receipt in maloti.', caption: 'The Lesotho site, with a sample receipt.', nature: 'screenshot', width: 1440, height: 729 }],
    related: ['fiscalstack-retail', 'fiscalstack-engine', 'fiscalstack'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'zivvvo',
    item: 5,
    name: 'Zivvvo',
    kind: 'commercial',
    mechanisms: ['A', 'E', 'C'],
    status: 'live',
    statusEvidence: 'verified',
    summary: 'Learner\u2019s licence preparation that still works at the bus stop. Over 1,200 questions, offline, and it remembers what you keep getting wrong.',
    accent: 'chartreuse',
    role: {
      body: 'Product and engineering.',
      awaiting: ['Confirm role and whether anyone else worked on it.'],
    },
    problem: {
      body: 'People preparing for the VID provisional licence theory test mostly study on a phone, on data that is expensive when it exists. A study tool that needs a connection for every question stops working exactly when there are twenty minutes to kill. Zivvvo keeps working. The practice loop runs on the device, explains answers and returns attention to topics that need more study.',
    },
    constraints: {
      facts: [
        v(`Built for the Zimbabwe VID Class 2 provisional licence test.`),
        v('Works without an internet connection, according to the product page.'),
        s('Mobile-first Progressive Web App; progress stored locally in IndexedDB through Dexie.'),
      ],
    },
    architecture: {
      facts: [
        s('React, Vite, Tailwind CSS and Zustand on the client.'),
        s('IndexedDB via Dexie for local persistence.'),
        s('Supabase-related authentication or synchronisation.'),
        s('AI features run through a server-side integration, not from the browser.'),
      ],
      awaiting: ['Which of these are live, in development or planned.'],
    },
    decisions: {
      facts: [
        v('The product page advertises more than 1,200 questions on road signs, rules and vehicle controls.'),
        v('Every question carries an explanation, presented as AI-powered.'),
        v('Adaptive study plans that focus on weak topics.'),
        s('Progress tracking and a review of mistakes.'),
      ],
      awaiting: ['How the adaptive logic decides what to show next.', 'Whether the AI tutor in the brief is the same feature as the explanations on the site.'],
    },
    challenges: { awaiting: ['A real problem with offline state or sync and how it was handled.'] },
    results: { body: 'Live at zivvvo.co.zw. The subject reports a small number of clients so far.' },
    stack: [
      { name: 'React', evidence: 'stated' },
      { name: 'Vite', evidence: 'stated' },
      { name: 'Tailwind CSS', evidence: 'stated' },
      { name: 'Zustand', evidence: 'stated' },
      { name: 'Dexie / IndexedDB', evidence: 'stated' },
      { name: 'Supabase', evidence: 'stated' },
    ],
    links: [{ label: 'zivvvo.co.zw', href: places.zivvvo, kind: 'product' }],
    plates: [
      { src: img('zivvvo/01-site.webp'), alt: 'Zivvvo welcome page listing 1,200 or more exam questions, explanations, offline use and study plans.', caption: 'The welcome page.', nature: 'screenshot', width: 1008, height: 864 },
      { src: img('illustrations/zivvvo-signs.png'), alt: 'Dithered illustration of three road signs: a give-way triangle, a no-entry disc and a stop octagon.', caption: 'Illustration, not a screenshot. Road signs, because that is what the test is about.', nature: 'illustration', width: 480, height: 300 },
      { alt: 'Reserved plate: Zivvvo practice question on a phone.', caption: 'A practice question on a phone.', nature: 'awaiting' },
      { alt: 'Reserved plate: Zivvvo mistake review screen.', caption: 'Reviewing mistakes.', nature: 'awaiting' },
    ],
    related: ['cricket-odi-prediction', 'edustack', 'brain-bunchy'],
    diagram: 'zivvvo-layers',
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'clubstack',
    item: 6,
    name: 'ClubStack',
    parent: 'fiscalstack',
    kind: 'commercial',
    mechanisms: ['A', 'B', 'D'],
    status: 'in-development',
    statusEvidence: 'inspected',
    summary: 'A whole club in one system: members, cards, accounts, the bar, the pro shop, the tee sheet and the books. It started at a golf club. It is not a golf product.',
    accent: 'ink',
    role: {
      body: 'Product owner, architect and developer. The repository records staged specifications, implementation work and QA plans for a modular club-management system.',
    },
    problem: {
      body: 'A club runs on connected workflows: membership, accounts, food and beverage, the pro shop, bookings and finance. ClubStack is designed to bring them into one system, rather than asking staff to reconcile several disconnected tools by hand.',
    },
    constraints: {
      facts: [
        f('Local-first: authentication, member lookup, card processing, POS, cashiering, inventory, bookings, tournaments, finance and printing must all work with the internet down.'),
        f('Financial integrity is non-negotiable: money is stored as decimals, never floating point; every transaction is traceable.'),
        f('Single-club installation on the club\u2019s own network; no cloud dependency for core operations.'),
      ],
    },
    architecture: {
      body: 'A modular monolith, chosen deliberately over microservices: members, accounts, POS, stock and finance are too tightly bound by transactions to split across a network on day one, and a club cannot be asked to run a distributed system. Each module is still kept as a separate bounded area inside.',
      facts: [
        f('ASP.NET Core on .NET 10, PostgreSQL through Entity Framework Core, a REST API, and a React and TypeScript front end delivered in a Windows WebView2 shell on terminals.'),
        f('Layered solution: domain, application, infrastructure, API, contracts, host, desktop shell and a hardware layer.'),
        f('Hardware behind adapters (receipt printers, cash drawers, barcode scanners, magnetic-stripe card readers), so no business module contains vendor-specific code.'),
        f('Idempotency on commands that move money, a durable outbox for domain events, audit logging, correlation IDs and health checks.'),
        f('ZIMRA fiscalisation built in, with its own verification stage against the authority\u2019s test environment.'),
      ],
    },
    decisions: {
      facts: [
        f('Modules in the source tree: membership, credentials and cards, member accounts, POS and cashiering, food and beverage, pro shop, golf and tournaments, inventory, procurement, finance, fiscalisation, identity and audit.'),
        f('The pro shop is not a separate shop system: it sells through the shared POS, product and stock model, with member pricing applied the same way in search and at sale.'),
        f('A food and beverage bill and a member-account charge both complete through the same shared sale, so stock is consumed in exactly one place and a retry cannot charge a member twice.'),
      ],
    },
    challenges: {
      body: 'The design has to keep member accounts, sales, inventory and finance consistent while allowing each module to evolve. The repository separates those concerns inside a modular application and records testing as a distinct stage before production readiness.',
    },
    results: {
      facts: [
        f('The repository records automated domain, application, API and PostgreSQL integration test suites, with browser testing using Playwright.'),
        f('The reviewed delivery stage is feature-complete with final QA still pending; no production deployment is claimed.'),
      ],
      awaiting: ['Delivery date or first site, if publishable.'],
    },
    stack: [
      { name: 'ASP.NET Core, .NET 10', evidence: 'inspected' },
      { name: 'Entity Framework Core', evidence: 'inspected' },
      { name: 'PostgreSQL', evidence: 'inspected' },
      { name: 'React + TypeScript', evidence: 'inspected' },
      { name: 'WebView2', evidence: 'inspected' },
      { name: 'xUnit, Playwright', evidence: 'inspected' },
    ],
    links: [{ label: 'fiscalstack.co.zw', href: places.fiscalstackZw, kind: 'company' }],
    plates: [
      { src: img('illustrations/clubstack-card.png'), alt: 'Dithered illustration of a blank membership card with a punched slot and a magnetic stripe.', caption: 'Illustration, not a screenshot. A member card, unissued.', nature: 'illustration', width: 480, height: 300 },
      { alt: 'Reserved plate: ClubStack member account or cashier screen.', caption: 'Member account or cashier screen.', nature: 'awaiting' },
    ],
    related: ['fiscalstack-restaurant', 'fiscalstack-engine', 'chaos-cup'],
    diagram: 'clubstack-architecture',
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'edustack',
    item: 7,
    name: 'EduStack',
    parent: 'fiscalstack',
    kind: 'commercial',
    mechanisms: ['A', 'B', 'F'],
    status: 'live',
    statusEvidence: 'verified',
    summary: 'A multi-tenant school platform with separate workspaces for school staff, teachers, students and parents. Each school gets its own colours, name and logo; the archive has checked the boundaries, not the adoption figures.',
    accent: 'ink',
    role: { body: 'Product and engineering, under FiscalStack Solutions.' },
    problem: {
      body: 'One school platform has to answer a different question for each person who enters it. Administrators need the school records; teachers need their assigned classes; students need their own attendance and published results; parents need a view of their child. EduStack puts those roles in separate workspaces and gives each school its own identity within a shared platform.',
    },
    constraints: {
      facts: [
        f('The project documentation and role-specific pages describe a platform administrator, school administrator, teacher, student and parent workspace.'),
        f('School branding uses tenant configuration for the school name, colours and logo.'),
      ],
    },
    architecture: {
      body: 'The reviewed checkout is a lightweight front end: vanilla JavaScript modules, HTML and CSS, without a bundler. Its docs describe Supabase Auth, PostgreSQL row-level security and Edge Functions; the current client also contains a custom API adapter, so this sheet does not claim the backend wiring is verified.',
      facts: [
        v('The public portal titled "EduStack | FiscalStack Solutions" was reachable at edustack.co.zw on 25 October 2026.'),
        f('School-admin pages cover academics, students, staff, announcements, report cards, timetable and finance.'),
        f('Teacher assignments are queried in the context of both the school and the teacher account.'),
        f('Student pages read the linked profile, enrolment, attendance, results and announcements; assessment results are filtered to those marked published.'),
        f('A platform-admin area includes tenant onboarding and platform metrics.'),
      ],
    },
    decisions: {
      body: 'The visible design separates school staff, teachers, students and parents by role, and carries the tenant identity into the interface. The documentation describes a database-backed tenancy model; the reviewed source snapshot does not contain its server implementation, so the data boundary remains a design claim rather than an independently validated guarantee.',
    },
    challenges: {
      body: 'The evidence file has two layers: working role-specific pages in the checkout, and documentation for backend services that are not present in the same snapshot. The sensible finding is to report the workflows that can be inspected and leave production behaviour unclaimed.',
    },
    results: {
      body: 'The subject reports a live sign-in portal. The checkout supports describing the front-end workflows, but does not establish school adoption or end-to-end production readiness.',
    },
    stack: [
      { name: 'HTML, CSS, vanilla JavaScript modules', evidence: 'inspected' },
      { name: 'Supabase Auth, PostgreSQL and RLS (documented)', evidence: 'stated' },
      { name: 'Supabase Edge Functions (documented)', evidence: 'stated' },
      { name: 'Static hosting', evidence: 'inspected' },
    ],
    links: [{ label: 'edustack.co.zw', href: places.edustack, kind: 'product' }],
    plates: [{ src: img('edustack/01-sign-in.webp'), alt: 'EduStack sign-in page with login ID and password fields.', caption: 'The sign-in portal. School records stay behind it.', nature: 'screenshot', width: 1008, height: 630 }],
    related: ['clubstack', 'zivvvo', 'brain-bunchy'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'supporta',
    item: 8,
    name: 'Supporta',
    kind: 'engineering',
    mechanisms: ['B'],
    status: 'prototype',
    statusEvidence: 'inspected',
    summary: 'An early-stage support platform, with the scaffold in place and the actual service still to be built. The file is open; the evidence is not yet a product.',
    accent: 'ink',
    role: { body: 'The subject identifies Supporta as an experimental project. The inspected repository is an application scaffold rather than a finished service.' },
    problem: {
      body: 'Supporta is presented as a way to support people creating work others value. The repository currently establishes the technical starting point, not the full product workflow or a functioning payment service.',
    },
    constraints: {
      facts: [s('The project is experimental and should not be mistaken for an operating financial service.')],
    },
    architecture: {
      body: 'The scaffold declares a web application with authentication, database, audit and settlement as planned areas. Those directory names are an outline, not proof that the flows have been implemented.',
    },
    decisions: {
      facts: [f('The package manifest declares Next.js 14, React 18, TypeScript, NextAuth, Drizzle ORM, PostgreSQL, Zod, Jest and Tailwind CSS.')],
    },
    challenges: {
      body: 'At the inspected revision, the app routes, components, data layer and tests are not present. There is not yet enough implementation to describe how a payment, settlement or support flow works.',
    },
    results: { body: 'The repository is a scaffold. The subject has supplied supporta.co.zw as the intended public address; a live product or completed deployment was not established from the checked files.' },
    stack: [
      { name: 'Next.js 14, React 18, TypeScript', evidence: 'inspected' },
      { name: 'NextAuth, Zod', evidence: 'inspected' },
      { name: 'Drizzle ORM, PostgreSQL', evidence: 'inspected' },
      { name: 'Tailwind CSS, Jest', evidence: 'inspected' },
    ],
    links: [{ label: 'supporta.co.zw', href: places.supporta, kind: 'product' }],
    plates: [],
    related: ['fiscalstack-web', 'clubstack'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'chaos-verify',
    item: 9,
    name: 'Chaos-Verify',
    parent: 'chaos-cup',
    kind: 'qa',
    mechanisms: ['D', 'B'],
    status: 'live',
    statusEvidence: 'stated',
    summary: 'A QR verification feature in the Chaos Cup event site, built for the check-in workflow. Event-day operation and validation rules are not claimed here.',
    accent: 'signal',
    role: { body: 'Built by the subject as part of the Chaos Cup software, which he wrote in full.' },
    problem: {
      body: 'The event site includes a /verify section for checking Chaos Cup entries. The feature is documented as part of the event software; the reviewed material does not establish its on-site operating process.',
      facts: [s('Chaos-Verify is the QR code checking system of the Chaos Cup, found at the /verify section of the event website.')],
      awaiting: ['What the QR codes are issued for (tickets, entries, results), and what a scan returns.'],
    },
    constraints: { awaiting: ['Event-day constraints: phones at the gate, venue connectivity.'] },
    architecture: { awaiting: ['How a code is checked and what it is checked against.'] },
    decisions: { awaiting: ['How duplicate or reused codes are handled.'] },
    challenges: { awaiting: ['What happened on the day.'] },
    results: { awaiting: ['Anything publishable: codes scanned, queues avoided.'] },
    stack: [],
    links: [{ label: 'chaoscup.co.zw', href: places.chaosCup, kind: 'product' }],
    plates: [],
    related: ['chaos-cup', 'clubstack'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'cricket-odi-prediction',
    item: 10,
    name: 'Real-time ODI outcome prediction',
    kind: 'research',
    mechanisms: ['C'],
    status: 'completed',
    statusEvidence: 'stated',
    summary: 'A dissertation project on estimating One Day International match outcomes as the match unfolds, using ball-by-ball data.',
    accent: 'cobalt',
    role: { body: 'Sole researcher, BSc Honours in Data Science and Systems, University of Zimbabwe.' },
    problem: {
      body: 'A pre-match prediction misses the changing state of a match. The research asks how an outcome estimate should update ball by ball as wickets fall, overs pass and the required rate changes.',
      awaiting: ['Confirm exact title against the submitted dissertation.'],
    },
    constraints: {
      facts: [
        s('Time-series, ball-by-ball match data.'),
        s('Predictions may use only information available at that point in the match.'),
      ],
    },
    architecture: {
      facts: [
        s('Feature engineering on match state.'),
        s('A hybrid of Bayesian methods and machine learning for probability estimation.'),
        s('Model evaluation as part of the study.'),
      ],
      awaiting: ['Data source, model names, evaluation metrics.'],
    },
    decisions: { awaiting: ['Why a hybrid approach rather than a single model.'] },
    challenges: { awaiting: ['Leakage, calibration, class balance: whichever actually bit.'] },
    results: {
      body: 'This is academic research, not a deployed product. Performance figures are omitted until they can be checked against the submitted dissertation.',
      awaiting: ['Findings and metrics from the final dissertation.', 'PDF or abstract to link.'],
    },
    stack: [
      { name: 'Python', evidence: 'stated' },
      { name: 'pandas', evidence: 'stated' },
      { name: 'scikit-learn', evidence: 'stated' },
    ],
    links: [],
    plates: [
      { src: img('illustrations/cricket-ball.png'), alt: 'Dithered, low-resolution rendering of a cricket ball with its seam, lit from the upper left.', caption: 'Illustration rendered for this study, in the manner of 1980s computer graphics. No data was harmed.', nature: 'illustration', width: 480, height: 300 },
    ],
    related: ['zivvvo', 'brain-bunchy'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'stacked',
    item: 11,
    name: 'STACKED',
    kind: 'game',
    mechanisms: ['E'],
    status: 'live',
    statusEvidence: 'verified',
    summary: 'Drop blocks. Chain perfects. Find out exactly how good your timing is, in front of a global leaderboard.',
    accent: 'signal',
    role: { awaiting: ['Role.'] },
    problem: {
      body: 'Every stacking game makes the same promise: one more go and you will beat it. STACKED keeps the promise small and the timing precise: the whole game is the gap between a perfect drop and an almost.',
      facts: [
        v(`A precision arcade stacking game: drop blocks, chain perfects and climb a global leaderboard.`),
        v('Built as a mobile web app, set up to run full-screen on phones.'),
      ],
      awaiting: ['Controls and scoring, in your words.'],
    },
    constraints: { awaiting: ['Platform and engine.'] },
    architecture: {
      body: 'The browser keeps play local and sends scores, daily challenges, wallet actions and events to a same-origin Node API. That service stores shared records in a dedicated PostgreSQL database; the game does not send database credentials to the browser. Payment initiation remains unavailable until merchant credentials are configured.',
      facts: [
        f('The deployed Node API runs as an isolated service on loopback and writes to its own PostgreSQL database and application role.'),
        f('Paynow credentials are not configured in the public service; payment initiation is intentionally disabled.'),
      ],
    },
    decisions: { awaiting: ['A design decision that changed how it plays.'] },
    challenges: { awaiting: ['Something that was hard to get right.'] },
    results: { awaiting: ['Anything publishable about players or the leaderboard.'] },
    stack: [],
    links: [{ label: 'Play STACKED', href: places.stacked, kind: 'product' }],
    plates: [
      { src: img('games/stacked/01-play.webp'), alt: 'STACKED in play: seven coloured slabs, each slightly narrower than the one below.', caption: 'In play. Already going wrong.', nature: 'screenshot', width: 768, height: 640 },
      { src: img('illustrations/stacked-cover.png'), alt: 'Dithered cover-style illustration of a leaning tower of slabs.', caption: 'Cover illustration made for this study. Not a game capture.', nature: 'illustration', width: 480, height: 300 },
    ],
    related: ['speed-roulette', 'typerace'],
    diagram: 'stacked-architecture',
    experiment: { playable: 'playable', tagline: 'How high can you go? Lower than you think, the first ten times.' },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'speed-roulette',
    item: 12,
    name: 'Reaction Speed Roulette',
    kind: 'game',
    mechanisms: ['E'],
    status: 'live',
    statusEvidence: 'verified',
    summary: 'Wait for green. Hit it. Five times. The average goes on a public leaderboard, which is either motivating or humbling.',
    accent: 'signal',
    role: { awaiting: ['Role.'] },
    problem: {
      body: 'Reaction tests are usually a single click and a number nobody remembers. This one is a round of five, averaged, so one lucky twitch cannot save you. Then it adds everything that brings people back: a leaderboard, levels, streaks, a daily challenge and a chatroom to complain in.',
      facts: [
        v(`A browser reaction-time game: tap or press space to arm, then hit green as fast as you can.`),
        v('Five games make a round; the round score is their average. Best average, rounds played and a form guide are kept.'),
        v('A leaderboard and a \u201chall of speed\u201d, levels, XP and streaks, and a daily challenge of three reactions under 300 ms.'),
        v('A chatroom, a players-online count, share cards and instant rematch; sound and light or dark themes; TypeRace linked from the menu.'),
      ],
      awaiting: ['How the timing is measured and how cheating is handled.'],
    },
    constraints: { awaiting: ['Platform and engine.'] },
    architecture: {
      body: 'The browser sends leaderboard, race, chat and room activity to a same-origin Node API. The service persists shared game records in a dedicated PostgreSQL database. The reaction test itself remains in the browser; the server handles shared records and room features.',
      facts: [
        f('The deployed Node API runs as an isolated service on loopback and uses its own PostgreSQL database and application role.'),
      ],
    },
    decisions: { awaiting: ['Why rounds of five, and why averages rather than a best single time.'] },
    challenges: { awaiting: ['Something hard, e.g. timing accuracy across devices.'] },
    results: { awaiting: ['Anything publishable about players or the leaderboard.'] },
    stack: [],
    links: [{ label: 'Play Reaction Speed Roulette', href: places.speedRoulette, kind: 'product' }],
    plates: [
      { src: img('games/speed-roulette/01-play.webp'), alt: 'Reaction Speed Roulette during a round: a red screen reading wait for it.', caption: 'Red means wait. This is where most people fail.', nature: 'screenshot', width: 1280, height: 800 },
      { src: img('illustrations/roulette-cover.png'), alt: 'Dithered cover-style illustration of a roulette wheel seen from above, with a ball near the rim.', caption: 'Cover illustration made for this study. Not a game capture.', nature: 'illustration', width: 480, height: 300 },
    ],
    related: ['stacked', 'typerace'],
    experiment: { playable: 'playable', tagline: 'Tap to arm, then hit green. Five times. The leaderboard accepts no excuses.' },
    diagram: 'speed-roulette-architecture',
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'typerace',
    item: 15,
    name: 'TypeRace',
    kind: 'game',
    mechanisms: ['E'],
    status: 'live',
    statusEvidence: 'verified',
    summary: 'A typing test that thinks it is a street race. Words per minute, nitro on Tab, and a grid position that has to be earned.',
    accent: 'signal',
    role: { awaiting: ['Role.'] },
    problem: {
      body: 'Typing tests are good for you in the way vegetables are. TypeRace wraps the same thing, a passage and a stopwatch, in a night-time grand prix: typing is speed, accuracy keeps the car on the road, and there is a nitro button for the moment the driver fancies their chances.',
      facts: [
        v(`A typing race subtitled \u201cNeon City GP\u201d, linked from the Reaction Speed Roulette menu.`),
        v('Live race position, time, words per minute, accuracy and a combo counter while typing; Tab fires one of three nitro boosts.'),
        v('Three difficulties: rookie, pro and demon. Solo practice, or a race room where the host gives everyone the same passage and starts the race for all.'),
        v('Results show time, top speed, average, accuracy, best combo and nitro used, with a rating change and personal-best tracking.'),
      ],
      awaiting: ['Who or what the other cars are in solo practice.', 'How multiplayer rooms are synchronised.'],
    },
    constraints: { awaiting: ['Platform and engine.'] },
    architecture: { awaiting: ['How race rooms stay in sync; how the rating is calculated.'] },
    decisions: { awaiting: ['Why a race instead of a plain typing test; how nitro is balanced.'] },
    challenges: { awaiting: ['Something hard, e.g. keeping several typists in sync.'] },
    results: { awaiting: ['Anything publishable about races run or players.'] },
    stack: [],
    links: [{ label: 'Play TypeRace', href: places.typeRace, kind: 'product' }],
    plates: [
      { src: img('illustrations/typerace-cover.png'), alt: 'Dithered cover-style illustration of a low race car crossing a row of keyboard keys.', caption: 'Cover illustration made for this study. Not a game capture.', nature: 'illustration', width: 480, height: 300 },
    ],
    related: ['speed-roulette', 'stacked'],
    experiment: { playable: 'playable', tagline: 'Neon City GP. The fingers are the engine; Tab is the nitro.' },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'brain-bunchy',
    item: 13,
    name: 'Brain Bunchy Consultancy',
    kind: 'education',
    mechanisms: ['F', 'A'],
    status: 'operating',
    statusEvidence: 'stated',
    summary: 'School quiz tournaments, debate programmes and adjudication, alongside training and educational events.',
    accent: 'chartreuse',
    role: {
      body: 'Part-time co-owner involved in operations, quizmastering, adjudication, training and event organisation. He also accompanied winning students to Botswana as their patron.',
    },
    problem: {
      body: 'School competitions depend on clear questions, consistent scoring and steady event facilitation. The work combines preparation, adjudication and coordination with schools and participants.',
    },
    constraints: {
      facts: [
        s('School quiz tournaments and educational events.'),
        s('Debate and drama programmes, training and adjudication.'),
      ],
    },
    architecture: { body: 'No software architecture here. The machinery is people, schedules and a quizmaster who cannot afford to mark a correct answer wrong.' },
    decisions: { awaiting: ['Optional: a format or process you changed.'] },
    challenges: { awaiting: ['Optional: a difficult adjudication or event.'] },
    results: { awaiting: ['Exact legal company name and dates.', 'Optional photographs from events, with permission of anyone identifiable (minors especially).'] },
    stack: [],
    links: [],
    plates: [{ alt: 'Reserved plate: photograph from a Brain Bunchy event, used with permission.', caption: 'Event photograph to follow.', nature: 'awaiting' }],
    related: ['cricket-odi-prediction', 'zivvvo', 'chaos-cup'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'chaos-cup',
    item: 14,
    name: 'Chaos Cup',
    kind: 'engineering',
    mechanisms: ['B', 'E', 'F'],
    status: 'live',
    statusEvidence: 'verified',
    summary: 'An adult field day in Harare, co-hosted by the subject and supported by event software for tickets, results, a Hall of Fame and QR verification.',
    accent: 'signal',
    role: {
      facts: [
        s('Co-host of the Chaos Cup.'),
        s('Wrote all of the event\u2019s software, including the /verify section (Chaos-Verify).'),
      ],
    },
    problem: {
      body: 'The event needs a clear path from ticket information to check-in, published results and a record of winners. As co-host and developer, the subject worked across both event operations and the supporting site.',
      facts: [
        v('Event site for the Chaos Cup Adult Field Day, 26 September 2026, at the Botanical Gardens, Harare.'),
        v('Sections for tickets and results and a Hall of Fame, with an admin area for organisers.'),
      ],
    },
    constraints: { awaiting: ['Event-day constraints: phones at the gate, connectivity at the venue, how results were entered.'] },
    architecture: { awaiting: ['Stack and hosting; how tickets and results are stored; what the admin area does.'] },
    decisions: { awaiting: ['A decision you made for event day.'] },
    challenges: { awaiting: ['What happened on the day.'] },
    results: { awaiting: ['Anything publishable: attendance, tickets issued, events run.'] },
    stack: [],
    links: [{ label: 'chaoscup.co.zw', href: places.chaosCup, kind: 'product' }],
    plates: [{ src: img('chaos-cup/01-site.webp'), alt: 'Chaos Cup event page with hand-drawn lettering, the date 26 September 2026 and coloured buttons.', caption: 'The event site.', nature: 'screenshot', width: 1440, height: 900 }],
    related: ['chaos-verify', 'brain-bunchy', 'clubstack'],
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'fiscalstack-fieldpos',
    item: 18,
    name: 'FiscalStack FieldPOS',
    parent: 'fiscalstack',
    kind: 'commercial',
    mechanisms: ['A', 'B'],
    status: 'in-development',
    statusEvidence: 'inspected',
    summary: 'FiscalStack away from the counter: a mobile POS with sales, inventory, reporting and ticketing screens, plus a separate desktop client. The source shows the surfaces; deployment is not assumed.',
    accent: 'ink',
    role: { body: 'Product development under FiscalStack Solutions, as reported by the subject.' },
    problem: {
      body: 'Not every sale happens at a counter. FieldPOS explores a mobile point of sale for work away from the fixed till, with code for sales and bus-ticketing workflows as well as inventory, customers, suppliers, expenses and reports.',
      facts: [
        f('The mobile package is an Expo and React Native application.'),
        f('The repository also contains a separate Electron desktop POS package with Windows and Linux build scripts.'),
      ],
    },
    constraints: {
      body: 'The mobile and desktop clients are separate packages. The reviewed source does not establish a production deployment or prove that every screen is connected to the same fiscal workflow as the Windows till.',
    },
    architecture: {
      facts: [
        f('The mobile app uses Expo and React Native; the web and API platform is a separate package in the repository.'),
        f('The desktop POS uses Electron and includes serial-port support.'),
        f('The mobile README describes shared sign-in/backend dependencies and local pause/resume state; transport-route integration is listed as future work.'),
      ],
    },
    decisions: {
      body: 'The codebase keeps the mobile client distinct from its Electron desktop counterpart. The product surface is being explored across devices rather than presented as one finished, interchangeable client.',
    },
    challenges: {
      body: 'The public record stops at what the checked files show: screens and packaging for multiple clients. Device support, fiscalisation behaviour, offline guarantees and operational use need separate evidence before they belong in the catalogue.',
    },
    results: { body: 'The FiscalStack site offers an Android build for download. This sheet does not claim customer figures.' },
    stack: [
      { name: 'Expo, React Native, TypeScript', evidence: 'inspected' },
      { name: 'Electron, React, TypeScript', evidence: 'inspected' },
      { name: 'Node.js, Express', evidence: 'inspected' },
      { name: 'PostgreSQL, Drizzle ORM', evidence: 'inspected' },
      { name: 'Supabase client libraries', evidence: 'inspected' },
    ],
    links: [{ label: 'fiscalstack.co.zw', href: places.fiscalstackZw, kind: 'company' }],
    plates: [
      { src: img('fiscalstack/fieldpos/01-mobile.webp'), alt: 'FieldPOS on a phone: a product list with quantity buttons and a cart total of 39 dollars.', caption: 'Selling from a phone. Demonstration data.', nature: 'screenshot', width: 816, height: 1600 },
      { src: img('fiscalstack/fieldpos/02-ticketing.webp'), alt: 'FieldPOS bus ticketing on a phone, with buttons to issue a ticket and end a trip.', caption: 'Bus ticketing for conductors. Demonstration data.', nature: 'screenshot', width: 739, height: 1600 },
    ],
    related: ['fiscalstack-retail', 'fiscalstack-engine', 'fiscalstack-web', 'fiscalstack'],
  },
  {
    slug: 'fiscalstack-web',
    item: 19,
    name: 'FiscalStack Web',
    parent: 'fiscalstack',
    kind: 'commercial',
    mechanisms: ['A', 'B', 'D'],
    status: 'live',
    statusEvidence: 'verified',
    summary: 'The whole back office in a browser: fiscal invoicing, stock, purchasing, manufacturing, accounting, payroll, reports, point of sale and bus ticketing. One menu; several industries.',
    accent: 'cobalt',
    role: { body: 'Product engineering under FiscalStack Solutions, as reported by the subject.' },
    problem: {
      body: 'A business platform is asked to be several things at once: write an invoice, keep stock, record a purchase, account for the money and answer the question the owner asks at month end. The web application brings those workflows into one product, with additional screens for point of sale and transport ticketing.',
    },
    constraints: {
      facts: [
        f('A shared permission catalog defines owner, administrator, cashier, accountant and manager roles, with navigation and action permissions.'),
        f('The codebase separates the browser client, server, shared data definitions and mobile/desktop packages.'),
      ],
    },
    architecture: {
      facts: [
        v('The public site at fiscalstack.co.zw offers sign-in, registration, pricing and a product demonstration.'),
        f('The web client uses React, TypeScript and Vite.'),
        f('Payroll covers currency rules, payslips, bank export and payment matching. Accounting covers the general ledger, receivables, payables and financial reports.'),
        f('Outside software can submit invoices and credit notes for fiscalisation through an API.'),
        f('The API is built with Node.js and Express; PostgreSQL persistence is accessed through Drizzle ORM.'),
        f('The repository includes separate Expo/React Native mobile and Electron desktop POS clients, described on the FieldPOS sheet.'),
      ],
    },
    decisions: {
      body: 'The application groups a wide set of business workflows behind shared roles and a common data layer. The permission catalog is the map; it is not, by itself, proof that every route or deployment has been independently security-reviewed.',
    },
    challenges: {
      body: 'The visible scope crosses accounts, stock, sales, manufacturing and transport. Keeping each workflow legible while reusing the same user and permission model is the engineering problem recorded in the source.',
    },
    results: {
      body: 'Live at fiscalstack.co.zw and under active development. Customer numbers are not published here.',
    },
    stack: [
      { name: 'React, TypeScript, Vite', evidence: 'inspected' },
      { name: 'Node.js, Express', evidence: 'inspected' },
      { name: 'PostgreSQL, Drizzle ORM', evidence: 'inspected' },
      { name: 'Supabase client libraries', evidence: 'inspected' },
    ],
    links: [{ label: 'FiscalStack Solutions', href: places.fiscalstackZw, kind: 'company' }],
    plates: [
      { src: img('fiscalstack/web/01-dashboard.webp'), alt: 'FiscalStack Web dashboard with sales totals, a sales trend, quick actions and recent invoices.', caption: 'The dashboard. All figures are demonstration data.', nature: 'screenshot', width: 1440, height: 900 },
      { src: img('fiscalstack/web/02-invoicing.webp'), alt: 'FiscalStack Web invoice list with fiscal and payment status for each invoice.', caption: 'Invoices, with their fiscal status.', nature: 'screenshot', width: 1440, height: 900 },
      { src: img('fiscalstack/web/03-ledger.webp'), alt: 'FiscalStack Web general ledger with equal total debits and credits.', caption: 'The general ledger, balanced.', nature: 'screenshot', width: 1440, height: 900 },
      { src: img('fiscalstack/web/04-stock.webp'), alt: 'FiscalStack Web stock ledger showing the quantity before and after each movement.', caption: 'Every stock movement, before and after.', nature: 'screenshot', width: 1440, height: 900 },
      { src: img('fiscalstack/web/05-pos.webp'), alt: 'FiscalStack Web point of sale with a product grid and the current order.', caption: 'Point of sale in the browser.', nature: 'screenshot', width: 1440, height: 900 },
    ],
    related: ['fiscalstack', 'fiscalstack-fieldpos', 'fiscalstack-engine', 'fiscalstack-retail'],
  },
  {
    slug: 'the-interrogation',
    item: 20,
    name: 'The Interrogation',
    kind: 'game',
    mechanisms: ['E', 'B'],
    status: 'prototype',
    statusEvidence: 'stated',
    summary: 'A browser mystery in which the evidence is in what people say, what they omit and which version of events survives a second reading.',
    accent: 'signal',
    role: { body: 'An experimental project the subject is still developing, as reported by the subject.' },
    problem: {
      body: 'The player chooses a case, interviews its characters, reads the transcripts and decides who to accuse. The mystery is deterministic: the case has a solution, and a hunch is not the same thing as evidence.',
    },
    constraints: {
      facts: [
        f('The project brief describes deterministic cases, clue collection, contradiction checking and an accusation flow.'),
        f('The current public build offers case selection, character panels, transcripts and a reveal.'),
      ],
    },
    architecture: {
      body: 'A static browser application, packaged as a progressive web app. It can be hosted as files; the current build labels itself as a test build.',
    },
    decisions: {
      body: 'The player has to build a theory from interviews instead of waiting for a narrator to underline the answer. The current cases are test material, not a daily mystery service.',
    },
    challenges: {
      body: 'A deterministic mystery must make its evidence readable without making the answer obvious. The experiment is still being tuned; this file records a prototype, not a polished release.',
    },
    results: {
      body: 'The public page is explicitly marked as a test build. It remains an experiment while the case design and investigative loop are being worked out.',
    },
    stack: [
      { name: 'Preact, TypeScript', evidence: 'inspected' },
      { name: 'Vite', evidence: 'inspected' },
      { name: 'Progressive Web App plugin', evidence: 'inspected' },
      { name: 'Static client-side deployment', evidence: 'inspected' },
    ],
    links: [{ label: 'Open The Interrogation test build', href: places.interrogation, kind: 'product' }],
    plates: [{ src: img('interrogation/01-case.webp'), alt: 'The Interrogation case briefing: a passenger has vanished from a night train.', caption: 'A case briefing. No spoilers.', nature: 'screenshot', width: 768, height: 448 }],
    related: ['crazy-eights', 'stacked'],
    experiment: { playable: 'prototype', tagline: 'Interview first. Accuse only after the stories stop agreeing.' },
  },
  {
    slug: 'tee-and-co',
    item: 21,
    name: 'Tee & Co.',
    kind: 'engineering',
    mechanisms: ['B', 'E'],
    status: 'live',
    statusEvidence: 'stated',
    summary: 'A static website for an accounting and advisory firm: service information, clear routes for different audiences and an address book that does not make a visitor work for it.',
    accent: 'chartreuse',
    role: { body: 'Designed and built the company website, as reported by the subject.' },
    problem: {
      body: 'Professional services are easier to consider when the offer is clear. Tee & Co. needed a public site to explain its accounting, tax and advisory services and give prospective clients a straightforward way to find the relevant information.',
    },
    constraints: {
      facts: [
        f('The site is delivered as static HTML, CSS and JavaScript.'),
        f('The page structure includes service descriptions, audience-specific pages, contact information and knowledge/insights sections.'),
      ],
    },
    architecture: {
      body: 'A lightweight static site, with no application server in the project architecture. The build is mostly markup, styles and browser-side JavaScript; the content does the heavier lifting.',
    },
    decisions: {
      body: 'The presentation is organized around services and the people looking for them rather than around the machinery used to build the site.',
    },
    challenges: {
      body: 'The work is chiefly editorial and structural: make a broad set of services easy to scan, give different audiences a useful starting point, and keep the site deliberately simple to serve.',
    },
    results: { body: 'A live-facing company website, with deployment reported by the subject.' },
    stack: [
      { name: 'HTML', evidence: 'inspected' },
      { name: 'CSS', evidence: 'inspected' },
      { name: 'JavaScript', evidence: 'inspected' },
      { name: 'Static-site deployment', evidence: 'stated' },
    ],
    links: [{ label: 'Visit Tee & Co.', href: places.teeCo, kind: 'product' }],
    plates: [{ src: img('tee-and-co/01-home.webp'), alt: 'Tee and Co. home page with the headline Running a business is hard enough.', caption: 'The home page.', nature: 'screenshot', width: 1440, height: 900 }],
    related: ['fiscalstack-web', 'the-interrogation'],
  },
  {
    slug: 'crazy-eights',
    item: 22,
    name: 'Crazy Eights Arcade',
    kind: 'game',
    mechanisms: ['E', 'B'],
    status: 'live',
    statusEvidence: 'verified',
    summary: 'A card table for one or more: play against local AI, or invite people to a private online game. Still experimental; the table is being dealt, not declared tournament-ready.',
    accent: 'signal',
    role: { body: 'An experimental game project the subject is preparing for publication, as reported by the subject.' },
    problem: {
      body: 'A familiar card game is a compact test of state, turn order and hidden information. Crazy Eights Arcade pairs solo play against AI opponents with an optional invite-based multiplayer table.',
    },
    constraints: {
      facts: [
        f('The project documentation describes mobile-first play, solo AI opponents and optional online private tables.'),
        f('Online games support invite links and mixed human/AI lobbies.'),
      ],
    },
    architecture: {
      body: 'The React, TypeScript and Vite client offers solo games against AI and private online tables. Both use a Node API, which owns sessions, game rules, turn validation and private-hand filtering before persisting shared state to a dedicated PostgreSQL database.',
      facts: [
        f('The deployed API runs as an isolated loopback service and uses a dedicated PostgreSQL database role.'),
        f('Online sessions use signed anonymous cookies and CSRF checks; game state is returned with opponents’ hands omitted.'),
      ],
    },
    decisions: {
      body: 'Solo and shared tables follow the same rules. The game rules and server-side actions keep the shared table from becoming a shared trust exercise.',
    },
    challenges: {
      body: 'Multiplayer means controlling who can see private hands and who can change the game state. The server validates player, host and turn permissions, and online sessions are protected by signed cookies and CSRF checks.',
    },
    results: {
      body: 'The game is live at timire.co.zw/crazy-eights. Solo AI play and the self-hosted online API have been smoke-tested; the project remains an experiment rather than a tournament-ready release.',
      facts: [
        v('The public Crazy Eights route, a solo AI game, and the online API session endpoint were checked on 27 October 2026.'),
      ],
    },
    stack: [
      { name: 'React, TypeScript, Vite', evidence: 'inspected' },
      { name: 'Node.js API, PostgreSQL', evidence: 'inspected' },
      { name: 'Signed sessions, CSRF protection', evidence: 'inspected' },
    ],
    links: [{ label: 'Play Crazy Eights', href: places.crazyEights, kind: 'product' }],
    plates: [{ src: img('games/crazy-eights/01-lobby.webp'), alt: 'Crazy Eights opening screen with buttons to play against AI or open a private table.', caption: 'The door to the card room.', nature: 'screenshot', width: 1008, height: 720 }],
    related: ['the-interrogation', 'stacked', 'speed-roulette'],
    experiment: { playable: 'playable', tagline: 'A private table, a local opponent and one more card to get rid of.' },
    diagram: 'crazy-eights-architecture',
  },
  /* ------------------------------------------------------------------ */
  {
    slug: 'kombi-empire',
    item: 23,
    name: 'Kombi Empire',
    kind: 'game',
    mechanisms: ['E', 'B', 'D'],
    status: 'live',
    statusEvidence: 'verified',
    summary: 'One ageing kombi, one rank, and a transport business to build out of them. A 3D management and driving game set on the real roads of Harare, played in the browser.',
    accent: 'signal',
    role: {
      body: 'Creator and developer: game design, simulation, 3D rendering, world data, accounts and saves, testing, and the server it runs on.',
    },
    problem: {
      body: 'Transport games are usually set in cities that nobody in Harare has ever driven through. Kombi Empire starts from the commuter omnibus: fares, fuel, conductors, rank marshals, roadblocks and potholes. The player runs the company from above, then climbs into the driver’s seat and works a route in person.',
      facts: [
        v('The public beta opens in a browser with no download, and offers both a management mode and a driving mode.'),
        v('The game page lists sixteen Harare districts, a twelve-chapter campaign, and chase, hood and right-hand-drive cockpit cameras.'),
      ],
    },
    constraints: {
      facts: [
        f('It has to run in an ordinary browser, on desktop and on a phone, without an install.'),
        f('The simulation must stay testable without a screen, so it may not depend on the 3D layer or the page.'),
        f('Management view is held under a budget of 120 draw calls.'),
      ],
    },
    architecture: {
      body: 'Three layers with a hard line between them. A pure TypeScript simulation owns the business: clock, demand, economy, employees, vehicles and routes. A Three.js layer draws whatever the simulation says is true. A Node.js service with PostgreSQL holds accounts and cloud saves.',
      facts: [
        f('Road geometry is built from OpenStreetMap data for Greater Harare, with elevated structures classified separately so flyovers are driven over and under correctly.'),
        f('Vehicles, buildings and props are modelled in Blender and exported as compressed glTF.'),
        f('Traffic keeps left, signals run in phases, and navigation follows the actual road network.'),
      ],
    },
    decisions: {
      facts: [
        f('Business rules never import the renderer. The same engine runs in the game and in headless tests.'),
        f('Saves are versioned, and older saves are migrated instead of discarded.'),
        f('Releases are deployed as versioned builds, so a bad one can be rolled back.'),
      ],
    },
    challenges: {
      body: 'Real map data is not a road surface. Bridges, ramps and junctions arrive as lines, and a kombi needs a deck to drive on. The flyovers took a release of their own: the vehicle and camera have to know which level they are on, so that passing under a bridge does not lift the kombi on to it.',
    },
    results: {
      body: 'In public beta. It is playable now, and still being changed.',
      facts: [
        f('The December 2026 changelog records 197 unit tests passing, alongside browser tests that measure frame rate and drive the reconstructed interchanges.'),
      ],
    },
    stack: [
      { name: 'TypeScript, Vite', evidence: 'inspected' },
      { name: 'Three.js / WebGL', evidence: 'inspected' },
      { name: 'Blender, glTF', evidence: 'inspected' },
      { name: 'OpenStreetMap data', evidence: 'inspected' },
      { name: 'Node.js, PostgreSQL', evidence: 'inspected' },
      { name: 'Vitest, Playwright', evidence: 'inspected' },
    ],
    links: [{ label: 'Play Kombi Empire', href: places.kombiEmpire, kind: 'product' }],
    plates: [
      { src: img('kombi-empire/01-driving.webp'), alt: 'Kombi Empire driving mode: a white kombi seen from behind on Nelson Mandela Avenue in central Harare, with a minimap and speed readout.', caption: 'Driving mode, Nelson Mandela Avenue.', nature: 'screenshot', width: 1280, height: 720 },
      { src: img('kombi-empire/02-rank.webp'), alt: 'Kombi Empire management mode: a green kombi loading passengers at a rank, beside a panel of its crew, fuel and earnings.', caption: 'Management mode. Loading at the rank.', nature: 'screenshot', width: 960, height: 540 },
      { src: img('kombi-empire/03-garage.webp'), alt: 'Kombi Empire garage: a kombi on a turntable beside a list of wheels to buy.', caption: 'The garage, where the profit goes.', nature: 'screenshot', width: 960, height: 540 },
      { src: img('kombi-empire/04-cockpit.webp'), alt: 'Kombi Empire cockpit view from the right-hand driving seat, looking along a Harare street.', caption: 'Right-hand-drive cockpit.', nature: 'screenshot', width: 960, height: 540 },
      { src: img('kombi-empire/05-interchange.webp'), alt: 'Kombi Empire seen from the air: the Mbudzi interchange with flyovers crossing above the lower roads.', caption: 'The Mbudzi interchange, rebuilt with its flyovers.', nature: 'screenshot', width: 1366, height: 820 },
    ],
    related: ['stacked', 'crazy-eights', 'server-operations'],
    experiment: { playable: 'playable', tagline: 'Start with one kombi. Mind the potholes.' },
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'cmd-security-checkout',
    item: 24,
    name: 'CMD Security Checkout',
    kind: 'commercial',
    mechanisms: ['A', 'B', 'D'],
    status: 'built',
    statusEvidence: 'inspected',
    summary: 'The last check before the shop door. Scan the receipt, confirm each item as it leaves, and keep a record of who confirmed what.',
    accent: 'cobalt',
    role: { body: 'Architecture, development, testing, installers and handover documents, built for a retail client.' },
    problem: {
      body: 'A till knows what was paid for. It does not know what is walking out of the door. CMD Security Checkout gives the person at the exit the sale itself: scan the receipt, see the items, confirm them one by one, and release the customer only when the two agree.',
    },
    constraints: {
      facts: [
        f('The shop keeps its existing point-of-sale system, which may be read but never written to.'),
        f('Security staff work on a touchscreen with a queue in front of them, so the main action has to be one large tap.'),
        f('It runs on the shop’s own network, with no internet connection required.'),
      ],
    },
    architecture: {
      body: 'Three parts. A read-only bridge fetches completed sales from the point of sale. An API owns the checks, the staff accounts and the audit record. A Windows desktop client at the exit shows the work and holds no business rules of its own.',
      facts: [
        f('The bridge supports both SQLite and SQL Server editions of the point-of-sale database behind one interface.'),
        f('Product photographs can be attached to catalogue items, so staff can compare the picture with what is in the bag.'),
        f('The client has light and dark themes and works with a USB barcode scanner.'),
      ],
    },
    decisions: {
      facts: [
        f('Corrections are added to the record. Nothing already confirmed is edited or deleted.'),
        f('A receipt that has already been checked out is recognised when it is presented again.'),
        f('A retried network request cannot count the same item twice.'),
      ],
    },
    challenges: {
      body: 'The first job was understanding a database nobody had documented. One early finding: products with two barcodes were counted twice by the obvious query, which would have asked customers for goods they never bought. The fix was made before the first screen was drawn.',
    },
    results: {
      facts: [
        f('December 2026 test record: 162 automated tests passed, plus 52 of 52 checks in runs that drive the real desktop application against a real API.'),
        f('Packaged as an offline Windows installer. Results from use in the shop are not claimed here.'),
      ],
    },
    stack: [
      { name: 'C#, .NET 10', evidence: 'inspected' },
      { name: 'ASP.NET Core', evidence: 'inspected' },
      { name: 'Windows Forms', evidence: 'inspected' },
      { name: 'Entity Framework Core, SQLite', evidence: 'inspected' },
      { name: 'SQL Server (read-only integration)', evidence: 'inspected' },
      { name: 'MSTest, Inno Setup', evidence: 'inspected' },
    ],
    links: [],
    plates: [
      { src: img('cmd-security/01-verification.webp'), alt: 'CMD Security Checkout verification screen: a list of purchased items, one marked done and the others waiting for a tap.', caption: 'Confirming items against the sale. Demonstration data.', nature: 'screenshot', width: 1266, height: 617 },
      { src: img('cmd-security/02-authorised.webp'), alt: 'CMD Security Checkout completion screen: a green exit authorised banner above the item list and confirmation log.', caption: 'All items confirmed, with the log beside them.', nature: 'screenshot', width: 1266, height: 617 },
      { src: img('cmd-security/03-duplicate.webp'), alt: 'CMD Security Checkout receipt screen with a red message saying the receipt has already been checked.', caption: 'The same receipt, presented a second time.', nature: 'screenshot', width: 912, height: 463 },
    ],
    related: ['fiscalstack-integrations', 'butchery-pos', 'clubstack'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'butchery-pos',
    item: 25,
    name: 'Bar and Butchery POS',
    parent: 'fiscalstack',
    kind: 'commercial',
    mechanisms: ['A', 'B', 'D'],
    status: 'built',
    statusEvidence: 'inspected',
    summary: 'One till for meat sold by the gram and whisky sold by the tot. Built on ClubStack for a venue that does both.',
    accent: 'signal',
    role: { body: 'Product and engineering under FiscalStack Solutions, configured for a client.' },
    problem: {
      body: 'A butchery sells by weight and a bar sells by the glass, the bottle and the table. Put both under one roof and an ordinary till gets the stock wrong twice. This system treats weight, portions and open tables as normal, not as exceptions.',
    },
    constraints: {
      facts: [
        f('Labels from the butchery scale carry the weight inside the barcode, so the till has to decode it.'),
        f('An opened bottle is still stock, measured in millilitres.'),
      ],
    },
    architecture: {
      facts: [
        f('An ASP.NET Core API on .NET 10 with PostgreSQL, and a React and TypeScript till.'),
        f('Bar tables with open orders, transfers and merges, settled through the same checkout as counter sales.'),
        f('Cocktail recipes deduct each ingredient. Member cards apply member prices, including on weighed cuts.'),
      ],
    },
    decisions: {
      body: 'It reuses the ClubStack domain and database layers instead of starting a new product. The client-specific work stays in its own project beside them.',
    },
    challenges: {
      body: 'Two tills can sell from the same bottle at the same moment. Stock is reserved while a sale is in progress, so that neither can sell what the other has already poured.',
    },
    results: { facts: [f('The project documentation lists 36 automated tests, including end-to-end acceptance scenarios and concurrency checks. No customer figures are claimed.')] },
    stack: [
      { name: 'ASP.NET Core, .NET 10', evidence: 'inspected' },
      { name: 'PostgreSQL, Entity Framework Core', evidence: 'inspected' },
      { name: 'React 19, TypeScript, Vite', evidence: 'inspected' },
      { name: 'Playwright', evidence: 'inspected' },
    ],
    links: [{ label: 'fiscalstack.co.zw', href: places.fiscalstackZw, kind: 'company' }],
    plates: [
      { src: img('butchery-pos/01-weighed.webp'), alt: 'Butchery screen decoding a scale barcode into a T-bone steak weighing 1.250 kilograms and its price, above a stock list.', caption: 'A scale label, decoded into a cut, a weight and a price. Test data.', nature: 'screenshot', width: 1440, height: 765 },
      { src: img('butchery-pos/02-table.webp'), alt: 'Bar table order screen with products on the left and the open tab for table B1 on the right.', caption: 'An open table, waiting to be settled. Test data.', nature: 'screenshot', width: 1440, height: 774 },
    ],
    related: ['clubstack', 'fiscalstack-restaurant', 'cmd-security-checkout'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'fiscalstack-online-store',
    item: 26,
    name: 'FiscalStack Online Store',
    parent: 'fiscalstack',
    kind: 'commercial',
    mechanisms: ['A', 'B'],
    status: 'in-development',
    statusEvidence: 'inspected',
    summary: 'Online shops for Zimbabwean sellers, including the ones who buy the goods only after you have ordered them.',
    accent: 'ink',
    role: { body: 'Product and engineering under FiscalStack Solutions.' },
    problem: {
      body: 'Most shop software assumes the goods are on a shelf. A large part of local trade is done by runners, who take the order first and source the item afterwards. The platform supports both, and pre-orders as well.',
    },
    constraints: {
      facts: [
        f('Each merchant’s catalogue, orders and payments must stay separate from every other merchant’s.'),
        f('Payment has to go through Paynow, the local gateway. Fiscalisation is optional for each store.'),
      ],
    },
    architecture: {
      facts: [
        f('A multi-tenant Node.js and Express service, with a public storefront, a merchant dashboard and a platform administration area.'),
        f('Three availability models: in stock, source on demand with a quotation step, and pre-order.'),
        f('Product variants, and catalogue import from a spreadsheet with a preview.'),
      ],
    },
    decisions: {
      body: 'Orders move through a defined set of states, and unpaid orders are stopped before they can reach the fiscal step.',
    },
    challenges: {
      body: 'A payment message can be forged, repeated or lost. The service checks its signature and amount, then confirms the status with the gateway.',
    },
    results: { facts: [f('A working foundation with 23 automated tests listed in its documentation. It is not presented as a launched service.')] },
    stack: [
      { name: 'Node.js, Express, TypeScript', evidence: 'inspected' },
      { name: 'SQLite', evidence: 'inspected' },
      { name: 'Paynow', evidence: 'inspected' },
      { name: 'Vitest', evidence: 'inspected' },
    ],
    links: [{ label: 'fiscalstack.co.zw', href: places.fiscalstackZw, kind: 'company' }],
    plates: [
      { src: img('fiscalstack/store/01-storefront.webp'), alt: 'Demonstration grocery storefront with a search box, availability filters and product cards.', caption: 'A demonstration shop selling from stock.', nature: 'screenshot', width: 1280, height: 800 },
      { src: img('fiscalstack/store/02-runner.webp'), alt: 'Demonstration runner storefront with products marked source on demand, pre-order and in stock.', caption: 'A demonstration runner, selling what is not here yet.', nature: 'screenshot', width: 1280, height: 800 },
    ],
    related: ['paynow-storefronts', 'fiscalstack-web', 'fiscalstack-engine'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'paynow-storefronts',
    item: 27,
    name: 'Twin Storefronts',
    kind: 'commercial',
    mechanisms: ['A', 'B', 'D'],
    status: 'in-development',
    statusEvidence: 'inspected',
    summary: 'Two hardware shops for one owner, deliberately unlike each other, with the same careful payment rules underneath.',
    accent: 'chartreuse',
    role: { body: 'Design, development and payment integration for a client.' },
    problem: {
      body: 'One owner, two shops, each with its own look and its own customers. The difficult part is invisible: taking a payment by mobile money or card, and being certain about what happened to it.',
    },
    constraints: {
      facts: [
        f('Customers can pay by EcoCash, OneMoney, Visa or Mastercard.'),
        f('Coming back from the payment page is never accepted as proof of payment.'),
      ],
    },
    architecture: {
      body: 'One shop is server-rendered, page by page. The other is a single-screen application over an API. Each has its own database and administration, and both carry the same order, stock and payment rules.',
    },
    decisions: {
      facts: [
        f('Each payment result is checked by several independent routes, so a closed browser does not lose an order.'),
        f('Repeated messages mark an order paid once and reduce stock once.'),
        f('A payment that does not match the order is held for staff to examine.'),
      ],
    },
    challenges: {
      body: 'Payment gateways time out. When that happens the shop does not guess: it looks the payment up, because the customer may already have been charged.',
    },
    results: { body: 'In development against simulated and test payments. Neither shop is presented here as open for business.' },
    stack: [
      { name: 'Node.js', evidence: 'inspected' },
      { name: 'SQLite', evidence: 'inspected' },
      { name: 'Paynow, Pesepay', evidence: 'inspected' },
    ],
    links: [],
    plates: [],
    related: ['fiscalstack-online-store', 'tee-and-co'],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: 'server-operations',
    item: 28,
    name: 'Server Operations',
    kind: 'engineering',
    mechanisms: ['B', 'D'],
    status: 'operating',
    statusEvidence: 'stated',
    summary: 'The part nobody photographs. He runs the Linux server behind this site and its games: releases, databases, certificates, backups and the logs.',
    accent: 'ink',
    role: { body: 'He administers the server himself: setup, releases, databases, monitoring and repairs.' },
    problem: {
      body: 'Software that only runs on the developer’s laptop is a rumour. Putting it online means a web server, a database, certificates, backups, and somebody who notices when one of them stops. For these projects that somebody is the subject.',
    },
    constraints: {
      facts: [
        f('Several applications share one machine, so a release of one must leave the others alone.'),
        f('A failed release has to be reversible.'),
      ],
    },
    architecture: {
      facts: [
        v('This site, STACKED, Reaction Speed Roulette, Crazy Eights and Kombi Empire are all served over HTTPS from timire.co.zw.'),
        f('Nginx sits in front, serving static sites and passing requests to Node.js services.'),
        f('Services run under systemd with restricted accounts, and start again if they fail.'),
        f('Applications have their own PostgreSQL databases and roles.'),
      ],
    },
    decisions: {
      facts: [
        f('Releases go into versioned folders, and the live pointer moves only when the new one is ready.'),
        f('Configuration is backed up before it is changed, and tested before it is loaded.'),
        f('Database backups are scheduled, and the restore procedure is written down as well.'),
      ],
    },
    challenges: {
      body: 'Most of the work is preventing one change from becoming two problems: checking health after a release, reading logs before restarting anything, and keeping a way back.',
    },
    results: { body: 'The evidence is the address bar. The games on this site are running on it.' },
    stack: [
      { name: 'Linux (Ubuntu)', evidence: 'inspected' },
      { name: 'Nginx, HTTPS certificates', evidence: 'inspected' },
      { name: 'systemd, PM2, cron', evidence: 'inspected' },
      { name: 'PostgreSQL administration', evidence: 'inspected' },
      { name: 'SSH, Bash, PowerShell', evidence: 'inspected' },
    ],
    links: [{ label: 'timire.co.zw', href: places.portfolio, kind: 'other' }],
    plates: [],
    related: ['kombi-empire', 'crazy-eights', 'fiscalstack-web'],
  },
]

/** Every record, including sheets held back from publication. */
export let allProjects = allProjectRecords

/** What the published site shows. A sheet is held back with `hidden: true`. */
export let projects: Project[] = allProjectRecords.filter((p) => !p.hidden)

export function replaceProjectContent(content: Project[]) {
  allProjects = content
  projects = content.filter((project) => !project.hidden)
}

export function projectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug)
}

export function projectsForMechanism(id: string) {
  return projects.filter((p) => p.mechanisms.includes(id as Project['mechanisms'][number]))
}

export const kindLabels: Record<Project['kind'], string> = {
  commercial: 'Commercial product',
  engineering: 'Software engineering',
  research: 'Data science and research',
  qa: 'QA and verification',
  game: 'Games and experiments',
  education: 'Education and business',
}

export const statusLabels: Record<Project['status'], string> = {
  operating: 'Operating',
  built: 'Built',
  'in-development': 'In development',
  live: 'Live online',
  prototype: 'Prototype',
  completed: 'Completed',
  unconfirmed: 'Status to be confirmed',
}
