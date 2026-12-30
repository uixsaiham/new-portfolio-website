/* ==========================================================================
   Project content — the single source for every detail page in /work.
   Edit this file, then run `npm run build`.

   Rules:
   - Only verified facts go in fact()/prototype()/brief() blocks.
   - Concept thinking that is not validated goes in assumption()/proposal()/expected().
   - Anything missing stays as pending(...) — never invent research, metrics or quotes.

   Chapter keys (any can be omitted → a standard [NEEDS INPUT] prompt is shown):
   overview · context · users · problem · strategy · architecture · exploration ·
   interface · system · outcomes
   ========================================================================== */
import {
  fact, prototype, brief, assumption, proposal, expected, pending, slot, figure,
  phone, phoneSlot, devices, scene, scenes, pipeline, flow, ia, personas, stat, solve, list, stack, NI,
} from '../scripts/components.mjs';

/* ---------- Shared image records ---------------------------------------- */
const IMG = {
  crmDashboard: { src: 'assets/images/bhe-crm-dashboard.webp', src1200: 'assets/images/bhe-crm-dashboard-1200.webp', w: 2400, h: 1650, alt: 'BHE UNI CRM admin dashboard with summary figures and priority lists for leads, deadlines and blocked applications (sample data).' },
  crmLaptop: { src: 'assets/images/bhe-crm-dashboard-laptop-4x.webp', src1200: 'assets/images/bhe-crm-dashboard-laptop-4x-1200.webp', w: 2400, h: 1500, alt: 'BHE UNI CRM dashboard with applications trend, lead conversion funnel, intake pipeline and branch performance.' },
  cosDashboard: { src: 'assets/images/concepts/commerceos-dashboard.webp', src1200: 'assets/images/concepts/commerceos-dashboard-1200.webp', w: 2400, h: 1500, alt: 'CommerceOS dashboard with sales KPIs, a sales overview chart and a “Needs attention” queue sorted by urgency (fictional data).' },
  riskExec: { src: 'assets/images/concepts/riskos-exec.webp', src1200: 'assets/images/concepts/riskos-exec-1200.webp', w: 2400, h: 1500, alt: 'RiskOS executive dashboard: a written risk summary, six key figures and a severity bar (fictional data).' },
  invDash: { src: 'assets/images/concepts/inventoryos-dashboard.webp', src1200: 'assets/images/concepts/inventoryos-dashboard-1200.webp', w: 2400, h: 1500, alt: 'InventoryOS dashboard: inventory value, stock in and out by month, and units in each warehouse (sample data).' },
  dvRisk: { src: 'assets/images/devices/riskos-hero.webp', src1200: 'assets/images/devices/riskos-hero-1200.webp', w: 2400, h: 1500, alt: 'RiskOS executive dashboard on a laptop, with the phone version in front (sample data).' },
  dvRiskMap: { src: 'assets/images/devices/riskos-map.webp', src1200: 'assets/images/devices/riskos-map-1200.webp', w: 2400, h: 1500, alt: 'RiskOS 5×5 risk map on a laptop: likelihood against impact, coloured from low to critical (sample data).' },
  dvRiskRegister: { src: 'assets/images/devices/riskos-register.webp', src1200: 'assets/images/devices/riskos-register-1200.webp', w: 1800, h: 1200, alt: 'RiskOS risk register on a laptop (sample data).' },
  dvRiskScore: { src: 'assets/images/devices/riskos-score.webp', src1200: 'assets/images/devices/riskos-score-1200.webp', w: 1800, h: 1200, alt: 'RiskOS risk assessment, step 4 of 5, on a laptop (sample data).' },
  dvRiskPhones: { src: 'assets/images/devices/riskos-phones.webp', src1200: 'assets/images/devices/riskos-phones-1200.webp', w: 2000, h: 1200, alt: 'Three RiskOS phone screens: operational risk, executive dashboard and personal actions (sample data).' },
  dvInv: { src: 'assets/images/devices/inventoryos-hero.webp', src1200: 'assets/images/devices/inventoryos-hero-1200.webp', w: 2400, h: 1400, alt: 'InventoryOS dashboard on a desktop monitor, beside a tablet with sales orders and a phone with stock levels (sample data).' },
  dvInvStock: { src: 'assets/images/devices/inventoryos-stock.webp', src1200: 'assets/images/devices/inventoryos-stock-1200.webp', w: 2400, h: 1500, alt: 'InventoryOS stock overview on a monitor and warehouses on a tablet (sample data).' },
  dvInvBuy: { src: 'assets/images/devices/inventoryos-buying.webp', src1200: 'assets/images/devices/inventoryos-buying-1200.webp', w: 1800, h: 1300, alt: 'InventoryOS purchase orders on a monitor (sample data).' },
  dvInvCodes: { src: 'assets/images/devices/inventoryos-barcodes.webp', src1200: 'assets/images/devices/inventoryos-barcodes-1200.webp', w: 1800, h: 1300, alt: 'InventoryOS barcode screen on a monitor (sample data).' },
  dvInvPhones: { src: 'assets/images/devices/inventoryos-phones.webp', src1200: 'assets/images/devices/inventoryos-phones-1200.webp', w: 2400, h: 1060, alt: 'Four InventoryOS phone screens: dashboard, products, warehouses and sales orders (sample data).' },
  dvCrm: { src: 'assets/images/devices/bhe-crm-hero.webp', src1200: 'assets/images/devices/bhe-crm-hero-1200.webp', w: 2400, h: 1500, alt: 'BHE UNI CRM dashboard on a laptop (sample data).' },
  dvAmb: { src: 'assets/images/devices/bhe-ambassador-hero.webp', src1200: 'assets/images/devices/bhe-ambassador-hero-1200.webp', w: 2400, h: 1500, alt: 'BHE UNI Ambassador Portal homepage on a laptop, with the dashboard on a phone (sample data).' },
  dvExz: { src: 'assets/images/devices/exzell-it-hero.webp', src1200: 'assets/images/devices/exzell-it-hero-1200.webp', w: 2400, h: 1500, alt: 'Exzell IT homepage on a desktop monitor and a phone.' },
  dvCos: { src: 'assets/images/devices/commerceos-hero.webp', src1200: 'assets/images/devices/commerceos-hero-1200.webp', w: 2400, h: 1000, alt: 'Three monitors side by side showing CommerceOS orders, dashboard and finance (fictional data).' },
  dvCosWarehouse: { src: 'assets/images/devices/commerceos-warehouse.webp', src1200: 'assets/images/devices/commerceos-warehouse-1200.webp', w: 2400, h: 1500, alt: 'CommerceOS picking and packing screens on two tablets (fictional data).' },
  dvCosStock: { src: 'assets/images/devices/commerceos-stock.webp', src1200: 'assets/images/devices/commerceos-stock-1200.webp', w: 1800, h: 1200, alt: 'CommerceOS inventory overview on a laptop (fictional data).' },
  dvCosBuying: { src: 'assets/images/devices/commerceos-buying.webp', src1200: 'assets/images/devices/commerceos-buying-1200.webp', w: 1800, h: 1200, alt: 'CommerceOS purchase orders on a laptop (fictional data).' },
  dvCosPhones: { src: 'assets/images/devices/commerceos-phones.webp', src1200: 'assets/images/devices/commerceos-phones-1200.webp', w: 2400, h: 1160, alt: 'Five phones in a row showing CommerceOS finance, customers, inventory, orders and picking (fictional data).' },
  ssScreens: { src: 'assets/images/concepts/studysprint-screens.webp', src1200: 'assets/images/concepts/studysprint-screens-1200.webp', w: 2400, h: 1500, alt: 'Three StudySprint screens: the week plan, today and a focus session (sample data).' },
  dvSs: { src: 'assets/images/devices/studysprint-hero.webp', src1200: 'assets/images/devices/studysprint-hero-1200.webp', w: 2400, h: 1060, alt: 'Five phones showing StudySprint: exams, the week plan, today, a focus session and progress (sample data).' },
  dvSsSetup: { src: 'assets/images/devices/studysprint-setup.webp', src1200: 'assets/images/devices/studysprint-setup-1200.webp', w: 2000, h: 1200, alt: 'Three StudySprint setup screens: exam dates, free hours and the finished plan (sample data).' },
  dvSsMove: { src: 'assets/images/devices/studysprint-move.webp', src1200: 'assets/images/devices/studysprint-move-1200.webp', w: 1800, h: 1200, alt: 'StudySprint week plan with a missed session, and the sheet that suggests new times for it (sample data).' },
  dvSsFocus: { src: 'assets/images/devices/studysprint-focus.webp', src1200: 'assets/images/devices/studysprint-focus-1200.webp', w: 1800, h: 1200, alt: 'StudySprint focus timer on a dark screen, and the summary after the session (sample data).' },
  dvSsRecall: { src: 'assets/images/devices/studysprint-recall.webp', src1200: 'assets/images/devices/studysprint-recall-1200.webp', w: 1800, h: 1200, alt: 'StudySprint recall: a question to answer from memory, then the student’s own note to compare (sample data).' },
  dvSsReady: { src: 'assets/images/devices/studysprint-readiness.webp', src1200: 'assets/images/devices/studysprint-readiness-1200.webp', w: 1800, h: 1200, alt: 'StudySprint exam list and weekly progress, both showing readiness for each exam (sample data).' },
  dvSsCatchup: { src: 'assets/images/devices/studysprint-catchup.webp', src1200: 'assets/images/devices/studysprint-catchup-1200.webp', w: 2400, h: 1060, alt: 'Four StudySprint screens: ways to catch up, the updated week, exam morning and the rebalanced plan (sample data).' },
  hcScreens: { src: 'assets/images/concepts/homecue-screens.webp', src1200: 'assets/images/concepts/homecue-screens-1200.webp', w: 2400, h: 1500, alt: 'Three HomeCue screens: the home by room, today’s job and the emergency card (sample data).' },
  dvHc: { src: 'assets/images/devices/homecue-hero.webp', src1200: 'assets/images/devices/homecue-hero-1200.webp', w: 2400, h: 1060, alt: 'Five phones showing HomeCue: calendar, home, today, the emergency card and bills (sample data).' },
  dvHcSetup: { src: 'assets/images/devices/homecue-setup.webp', src1200: 'assets/images/devices/homecue-setup-1200.webp', w: 2000, h: 1200, alt: 'Three HomeCue setup screens: type of home, what needs care and the finished yearly schedule (sample data).' },
  dvHcHow: { src: 'assets/images/devices/homecue-howto.webp', src1200: 'assets/images/devices/homecue-howto-1200.webp', w: 1800, h: 1200, alt: 'HomeCue step-by-step guide for replacing an air filter, and the confirmation with the next date (sample data).' },
  dvHcHome: { src: 'assets/images/devices/homecue-home.webp', src1200: 'assets/images/devices/homecue-home-1200.webp', w: 1800, h: 1200, alt: 'HomeCue floor plan with jobs marked in each room, and the service history of a water heater (sample data).' },
  dvHcAdd: { src: 'assets/images/devices/homecue-add.webp', src1200: 'assets/images/devices/homecue-add-1200.webp', w: 2400, h: 1060, alt: 'Four HomeCue screens: scanning a receipt, warranty and care, a pasted dentist booking and a medicine reminder (sample data).' },
  dvHcCard: { src: 'assets/images/devices/homecue-emergency.webp', src1200: 'assets/images/devices/homecue-emergency-1200.webp', w: 2400, h: 1060, alt: 'Four HomeCue screens: photographing the water stopcock, the emergency card, water leak steps and the view shared with a sitter (sample data).' },
  shScreens: { src: 'assets/images/concepts/sheba-screens.webp', src1200: 'assets/images/concepts/sheba-screens-1200.webp', w: 2400, h: 1500, alt: 'Three Sheba.xyz home screens: Services, Shebapay and Shop (sample data).' },
  dvSh: { src: 'assets/images/devices/sheba-hero.webp', src1200: 'assets/images/devices/sheba-hero-1200.webp', w: 2400, h: 1060, alt: 'Five phones showing the Sheba.xyz app: savings, Services, Shebapay, Shop and the virtual debit card (sample data).' },
  dvShSend: { src: 'assets/images/devices/sheba-send.webp', src1200: 'assets/images/devices/sheba-send-1200.webp', w: 2000, h: 1200, alt: 'Three Shebapay screens: the home, a transfer receipt and splitting a payment between three people (sample data).' },
  dvShSave: { src: 'assets/images/devices/sheba-save.webp', src1200: 'assets/images/devices/sheba-save-1200.webp', w: 1800, h: 1200, alt: 'Shebapay savings with goals and activity, and an automatic savings goal with its progress and history (sample data).' },
  dvShSpend: { src: 'assets/images/devices/sheba-spend.webp', src1200: 'assets/images/devices/sheba-spend-1200.webp', w: 1800, h: 1200, alt: 'Shebapay virtual debit card with its controls, and the buy now, pay later calculator (sample data).' },
  dvShBook: { src: 'assets/images/devices/sheba-book.webp', src1200: 'assets/images/devices/sheba-book-1200.webp', w: 2400, h: 1060, alt: 'Four Sheba.xyz booking screens: AC servicing in the cart, confirming the address, choosing a time slot and checkout (sample data).' },
  dvShPaid: { src: 'assets/images/devices/sheba-paid.webp', src1200: 'assets/images/devices/sheba-paid-1200.webp', w: 2000, h: 1200, alt: 'Three Sheba.xyz screens after ordering: payment options, the order confirmation and the order status with a requested schedule change (sample data).' },
  dvShVerify: { src: 'assets/images/devices/sheba-verify.webp', src1200: 'assets/images/devices/sheba-verify-1200.webp', w: 2000, h: 1200, alt: 'Three Shebapay sign-up screens: choosing an ID type, selfie instructions and identity verified (sample data).' },
  dvShDaily: { src: 'assets/images/devices/sheba-daily.webp', src1200: 'assets/images/devices/sheba-daily-1200.webp', w: 2400, h: 1060, alt: 'Four Shebapay screens: the QR scanner, an electricity bill, a gift message and a monthly spending limit (sample data).' },
  dvShMoving: { src: 'assets/images/devices/sheba-moving.webp', src1200: 'assets/images/devices/sheba-moving-1200.webp', w: 1800, h: 1200, alt: 'Sheba.xyz options for a home shifting order, and a car rental booking inside the city (sample data).' },
  dvShRewards: { src: 'assets/images/devices/sheba-rewards.webp', src1200: 'assets/images/devices/sheba-rewards-1200.webp', w: 1800, h: 1200, alt: 'Sheba Life list of active rewards, and the details of one deal (sample data).' },
  dvShShop: { src: 'assets/images/devices/sheba-shop.webp', src1200: 'assets/images/devices/sheba-shop-1200.webp', w: 2400, h: 1060, alt: 'Four Sheba.xyz screens: the shop home, product details, an auction bid and referrals (sample data).' },
  dvOrbyt: { src: 'assets/images/devices/orbyt-hero.webp', src1200: 'assets/images/devices/orbyt-hero-1200.webp', w: 2400, h: 1500, alt: 'ORBYT storefront on a laptop.' },
  dvAlf: { src: 'assets/images/devices/alafrah-hero.webp', src1200: 'assets/images/devices/alafrah-hero-1200.webp', w: 2400, h: 1400, alt: 'Al Afrah website on a laptop, a tablet and a phone (sample content).' },
  dvAlfBuild: { src: 'assets/images/devices/alafrah-building.webp', src1200: 'assets/images/devices/alafrah-building-1200.webp', w: 2400, h: 1500, alt: 'Al Afrah property search on one tablet and a building page on another (sample content).' },
  dvAlfCost: { src: 'assets/images/devices/alafrah-cost.webp', src1200: 'assets/images/devices/alafrah-cost-1200.webp', w: 1800, h: 1300, alt: 'Al Afrah monthly payment calculator on a monitor (sample content).' },
  dvAlfVisit: { src: 'assets/images/devices/alafrah-visit.webp', src1200: 'assets/images/devices/alafrah-visit-1200.webp', w: 1800, h: 1300, alt: 'Al Afrah “Book a visit” form on a monitor.' },
  dvAlfPhones: { src: 'assets/images/devices/alafrah-phones.webp', src1200: 'assets/images/devices/alafrah-phones-1200.webp', w: 2400, h: 1060, alt: 'Four Al Afrah phone screens: homepage, property list, building page and payment calculator (sample content).' },
  alfHome: { src: 'assets/images/alafrah-home.webp', src1200: 'assets/images/alafrah-home-1200.webp', w: 2400, h: 1500, alt: 'Al Afrah homepage: “Spaces built for commerce to thrive.” over a curved glass office tower.' },
  dvDiti: { src: 'assets/images/devices/diti-hero.webp', src1200: 'assets/images/devices/diti-hero-1200.webp', w: 2400, h: 1400, alt: 'DITI website on a monitor, a tablet and a phone: “UK Bachelor’s Degree in just 3 years”.' },
  dvDitiPath: { src: 'assets/images/devices/diti-pathway.webp', src1200: 'assets/images/devices/diti-pathway-1200.webp', w: 2400, h: 1500, alt: 'DITI three-year pathway on a laptop, moving sideways from Year 2 in Dhaka to the final UK top-up year.' },
  dvDitiFinder: { src: 'assets/images/devices/diti-finder.webp', src1200: 'assets/images/devices/diti-finder-1200.webp', w: 2400, h: 1500, alt: 'DITI programme finder on a monitor and a tablet: two interests chosen, with Cyber Security as the best match.' },
  dvDitiFees: { src: 'assets/images/devices/diti-fees.webp', src1200: 'assets/images/devices/diti-fees-1200.webp', w: 2400, h: 1500, alt: 'DITI fee slider on a laptop and a phone: £6,000 paid of £10,950, with half of the graduation photo uncovered.' },
  dvDitiPhones: { src: 'assets/images/devices/diti-phones.webp', src1200: 'assets/images/devices/diti-phones-1200.webp', w: 2400, h: 1160, alt: 'Four DITI phone screens lying on a table: homepage, pathway, programme finder and the five steps to apply.' },
  ditiHome: { src: 'assets/images/diti-home.webp', src1200: 'assets/images/diti-home-1200.webp', w: 2400, h: 1500, alt: 'DITI homepage: “UK Bachelor’s Degree in just 3 years” over a photo of Dhaka broken into pixel squares.' },
  dvWs: { src: 'assets/images/devices/websocify-hero.webp', src1200: 'assets/images/devices/websocify-hero-1200.webp', w: 2400, h: 1500, alt: 'One post joined by threads to four channel versions on a laptop, with the approval screen on a phone (sample data).' },
  dvWsTune: { src: 'assets/images/devices/websocify-tune.webp', src1200: 'assets/images/devices/websocify-tune-1200.webp', w: 1800, h: 1200, alt: 'The X version trimmed and detached from the main post, on a laptop (sample data).' },
  dvWsWeek: { src: 'assets/images/devices/websocify-week.webp', src1200: 'assets/images/devices/websocify-week-1200.webp', w: 1800, h: 1200, alt: 'A post dropped on Thursday in a week view with suggested times, on a laptop (sample data).' },
  wsFlow: { src: 'assets/images/concepts/ws-flow.webp', src1200: 'assets/images/concepts/ws-flow-1200.webp', w: 2400, h: 1850, alt: 'Flow in six screens: write, fan out, tune, place, approve, scheduled.' },
  dvAs: { src: 'assets/images/devices/portal-hero.webp', src1200: 'assets/images/devices/portal-hero-1200.webp', w: 2400, h: 1500, alt: 'The agent’s map of 39 students across eight stages on a monitor, and a student’s own route on a phone (sample data).' },
  dvAsFill: { src: 'assets/images/devices/portal-fill.webp', src1200: 'assets/images/devices/portal-fill-1200.webp', w: 1800, h: 1200, alt: 'An application filled in from four documents, with one grade to check, on a laptop (sample data).' },
  dvAsFit: { src: 'assets/images/devices/portal-fit.webp', src1200: 'assets/images/devices/portal-fit-1200.webp', w: 1800, h: 1200, alt: 'Three courses compared with one student’s grades, English and budget, on a laptop (sample data).' },
  dvAsStudent: { src: 'assets/images/devices/portal-student.webp', src1200: 'assets/images/devices/portal-student-1200.webp', w: 2400, h: 1734, alt: 'One student’s file on a monitor: eight stages, the 28-day money count and what the student sees (sample data).' },
  dvAsPhones: { src: 'assets/images/devices/portal-phones.webp', src1200: 'assets/images/devices/portal-phones-1200.webp', w: 2400, h: 1060, alt: 'Five phones: the offer, the route, the money count, interview practice and a count that has to restart (sample data).' },
  dvAsMoney: { src: 'assets/images/devices/portal-money.webp', src1200: 'assets/images/devices/portal-money-1200.webp', w: 1800, h: 1300, alt: 'Commission ready to withdraw and commission on its way, on a monitor (sample data).' },
  dvAsHome: { src: 'assets/images/devices/portal-home.webp', src1200: 'assets/images/devices/portal-home-1200.webp', w: 2400, h: 1500, alt: 'A student’s home on a laptop: two applications on two lines, one task, the next meeting and the money count (sample data).' },
  dvAsMeet: { src: 'assets/images/devices/portal-meet.webp', src1200: 'assets/images/devices/portal-meet-1200.webp', w: 1800, h: 1200, alt: 'Booking a meeting with the counsellor on a laptop, with free times for five days (sample data).' },
  dvAsTeam: { src: 'assets/images/devices/portal-team.webp', src1200: 'assets/images/devices/portal-team-1200.webp', w: 1800, h: 1300, alt: 'Three counsellors and their 39 students by stage on a monitor, with late students marked (sample data).' },
  dvAsPair: { src: 'assets/images/devices/portal-pair.webp', src1200: 'assets/images/devices/portal-pair-1200.webp', w: 2400, h: 1500, alt: 'Two phones: withdrawing commission, and inviting a friend (sample data).' },
  asFlow: { src: 'assets/images/concepts/ap-flow.webp', src1200: 'assets/images/concepts/ap-flow-1200.webp', w: 2400, h: 1770, alt: 'Flow in five screens: start, choose, offer, fund, get paid. Plus what happens if the money drops.' },
  asProcess: { src: 'assets/images/concepts/ap-process.webp', src1200: 'assets/images/concepts/ap-process-1200.webp', w: 2400, h: 1500, alt: 'The eight stages from pre-assessment to enrolled, with what the agent does, what the student does and what happens if it goes wrong.' },
  dvFl: { src: 'assets/images/devices/flagship-hero.webp', src1200: 'assets/images/devices/flagship-hero-1200.webp', w: 2400, h: 1400, alt: 'A train booking page with very large text on a laptop, a seat map on a tablet and a ticket on a phone (sample data).' },
  dvFlStd: { src: 'assets/images/devices/flagship-standard.webp', src1200: 'assets/images/devices/flagship-standard-1200.webp', w: 1800, h: 1200, alt: 'The same train list with the comfort dial at Standard, on a laptop (sample data).' },
  dvFlPhones: { src: 'assets/images/devices/flagship-phones.webp', src1200: 'assets/images/devices/flagship-phones-1200.webp', w: 1800, h: 1200, alt: 'Two phones: choosing what would make the trip easier, and a ticket with step-free directions (sample data).' },
  flFlow: { src: 'assets/images/concepts/fl-flow.webp', src1200: 'assets/images/concepts/fl-flow-1200.webp', w: 2400, h: 1770, alt: 'Flow in five screens: standard, comfort, needs, seat, ticket. Plus the case where no seat fits.' },
  dvB2: { src: 'assets/images/devices/supply-hero.webp', src1200: 'assets/images/devices/supply-hero-1200.webp', w: 2400, h: 1500, alt: 'Two phones: rice being filled up to twenty packs, and a shop’s shelves with low stock (sample data).' },
  dvB2Van: { src: 'assets/images/devices/supply-van.webp', src1200: 'assets/images/devices/supply-van-1200.webp', w: 1800, h: 1300, alt: 'A delivery van with three shop orders loaded, on a monitor (sample data).' },
  dvB2Phones: { src: 'assets/images/devices/supply-phones.webp', src1200: 'assets/images/devices/supply-phones-1200.webp', w: 2400, h: 1160, alt: 'Three phones on a table: filling a shelf, counting a delivery and the corrected bill (sample data).' },
  b2Flow: { src: 'assets/images/concepts/b2-flow.webp', src1200: 'assets/images/concepts/b2-flow-1200.webp', w: 2400, h: 1770, alt: 'Flow in five screens: shelf, fill, load, count, pay. Plus the case with no signal.' },
  dvFf: { src: 'assets/images/devices/finflow-hero.webp', src1200: 'assets/images/devices/finflow-hero-1200.webp', w: 2400, h: 1500, alt: 'A six-week cash line on a laptop with an invoice being moved, and a cash warning on a phone (sample data).' },
  dvFfDip: { src: 'assets/images/devices/finflow-dip.webp', src1200: 'assets/images/devices/finflow-dip-1200.webp', w: 1800, h: 1200, alt: 'Cash dipping below the safety line in week 3 with the causes listed, on a laptop (sample data).' },
  dvFfSafe: { src: 'assets/images/devices/finflow-safe.webp', src1200: 'assets/images/devices/finflow-safe-1200.webp', w: 1800, h: 1200, alt: 'The cash line above safety for all six weeks, on a laptop (sample data).' },
  dvFfSend: { src: 'assets/images/devices/finflow-send.webp', src1200: 'assets/images/devices/finflow-send-1200.webp', w: 2400, h: 1734, alt: 'Two draft messages to a customer and a supplier, on a monitor (sample data).' },
  ffFlow: { src: 'assets/images/concepts/ff-flow.webp', src1200: 'assets/images/concepts/ff-flow-1200.webp', w: 2400, h: 1770, alt: 'Flow in five screens: alert, dip, try, safe, send. Plus a move that makes it worse.' },
  dvSk: { src: 'assets/images/devices/skraggle-hero.webp', src1200: 'assets/images/devices/skraggle-hero-1200.webp', w: 2400, h: 1500, alt: 'Three phones: paying for three desks, choosing tiles in a picture, and the tiles filled in (sample data).' },
  dvSkBuild: { src: 'assets/images/devices/skraggle-build.webp', src1200: 'assets/images/devices/skraggle-build-1200.webp', w: 1800, h: 1200, alt: 'A fundraising goal split into items beside a picture made of tiles, on a laptop (sample data).' },
  dvSkWall: { src: 'assets/images/devices/skraggle-wall.webp', src1200: 'assets/images/devices/skraggle-wall-1200.webp', w: 2400, h: 1734, alt: 'A live wall with 174 of 240 tiles filled and the latest gifts, on a monitor (sample data).' },
  skFlow: { src: 'assets/images/concepts/sk-flow.webp', src1200: 'assets/images/concepts/sk-flow-1200.webp', w: 2400, h: 1770, alt: 'Flow in five screens: build, choose, pay, reveal, live wall. Plus the finished picture.' },
  scrWs: { src: 'assets/images/concepts/ws-fan.webp', src1200: 'assets/images/concepts/ws-fan-1200.webp', w: 2400, h: 1500, alt: '' },
  scrAs: { src: 'assets/images/concepts/ap-map.webp', src1200: 'assets/images/concepts/ap-map-1200.webp', w: 2400, h: 1500, alt: '' },
  scrFl: { src: 'assets/images/concepts/fl-largest.webp', src1200: 'assets/images/concepts/fl-largest-1200.webp', w: 2400, h: 1500, alt: '' },
  scrFf: { src: 'assets/images/concepts/ff-try.webp', src1200: 'assets/images/concepts/ff-try-1200.webp', w: 2400, h: 1500, alt: '' },
  scrB2: { src: 'assets/images/concepts/b2-van.webp', src1200: 'assets/images/concepts/b2-van-1200.webp', w: 2400, h: 1500, alt: '' },
  scrUk: { src: 'assets/images/concepts/uk-home.webp', src1200: 'assets/images/concepts/uk-home-1200.webp', w: 2400, h: 1500, alt: '' },
  scrDp: { src: 'assets/images/concepts/dp-walk.webp', src1200: 'assets/images/concepts/dp-walk-1200.webp', w: 2400, h: 1500, alt: '' },
  scrJb: { src: 'assets/images/devices/jobify-hero.webp', src1200: 'assets/images/devices/jobify-hero-1200.webp', w: 2400, h: 1160, alt: '' },
  scrSt: { src: 'assets/images/devices/stylii-hero.webp', src1200: 'assets/images/devices/stylii-hero-1200.webp', w: 2400, h: 1500, alt: '' },
  scrSk: { src: 'assets/images/concepts/sk-wall.webp', src1200: 'assets/images/concepts/sk-wall-1200.webp', w: 2400, h: 1500, alt: '' },
  dvExzProblem: { src: 'assets/images/devices/exzell-it-problem.webp', src1200: 'assets/images/devices/exzell-it-problem-1200.webp', w: 2400, h: 1400, alt: 'Exzell IT website: four customer problems on a laptop and the services on a tablet.' },
  dvExzJourney: { src: 'assets/images/devices/exzell-it-journey.webp', src1200: 'assets/images/devices/exzell-it-journey-1200.webp', w: 1800, h: 1200, alt: 'Exzell IT growth journey in four steps on a laptop: get set up, go live, stay connected, scale smart.' },
  dvExzSystem: { src: 'assets/images/devices/exzell-it-system.webp', src1200: 'assets/images/devices/exzell-it-system-1200.webp', w: 1800, h: 1200, alt: 'Exzell IT design system page on a laptop, showing the colour palette.' },
  dvExzPhones: { src: 'assets/images/devices/exzell-it-phones.webp', src1200: 'assets/images/devices/exzell-it-phones-1200.webp', w: 2400, h: 1160, alt: 'Five Exzell IT phone screens lying on a table: menu, homepage, customer problems, growth journey and contact.' },
  dvAmbDash: { src: 'assets/images/devices/bhe-ambassador-dashboard.webp', src1200: 'assets/images/devices/bhe-ambassador-dashboard-1200.webp', w: 2400, h: 1500, alt: 'Ambassador dashboard on a monitor and the referrals page on a tablet (sample data).' },
  dvAmbWallet: { src: 'assets/images/devices/bhe-ambassador-wallet.webp', src1200: 'assets/images/devices/bhe-ambassador-wallet-1200.webp', w: 1800, h: 1200, alt: 'Ambassador wallet and payout request on a laptop (sample data).' },
  dvAmbLevels: { src: 'assets/images/devices/bhe-ambassador-levels.webp', src1200: 'assets/images/devices/bhe-ambassador-levels-1200.webp', w: 1800, h: 1200, alt: 'Ambassador achievements on a laptop: Bronze, Silver, Gold and Platinum (sample data).' },
  dvAmbPhones: { src: 'assets/images/devices/bhe-ambassador-phones.webp', src1200: 'assets/images/devices/bhe-ambassador-phones-1200.webp', w: 2400, h: 1060, alt: 'Five Ambassador Portal phone screens: homepage, referrals, dashboard, wallet and achievements (sample data).' },
  crmApplications: { src: 'assets/images/bhe-crm-applications.webp', src1200: 'assets/images/bhe-crm-applications-1200.webp', w: 2400, h: 1500, alt: 'BHE UNI CRM Applications list with tabs for direct, agent and affiliate applications, filters and application status (sample data).' },
  crmAgents: { src: 'assets/images/bhe-crm-agents.webp', src1200: 'assets/images/bhe-crm-agents-1200.webp', w: 2400, h: 1500, alt: 'BHE UNI CRM Agents screen with partner agents, commission tiers, applications sent, agreement renewals and status (sample data).' },
  ambHome: { src: 'assets/images/bhe-ambassador-home.webp', src1200: 'assets/images/bhe-ambassador-home-1200.webp', w: 2400, h: 1500, alt: 'BHE UNI Ambassador Portal homepage: “Help someone take their next step”, with the £500 reward and Become an Ambassador call to action.' },
  ambMobile: { src: 'assets/images/bhe-ambassador-mobile.webp', w: 780, h: 1688, alt: 'BHE UNI Ambassador Portal homepage on a phone.' },
  exzHome: { src: 'assets/images/exzell-home.webp', src1200: 'assets/images/exzell-home-1200.webp', w: 2400, h: 1500, alt: 'Exzell IT homepage redesign: “From your first laptop to a live dashboard”, with a service carousel and the Exzell IT wordmark.' },
  exzMobile: { src: 'assets/images/exzell-mobile.webp', w: 780, h: 1688, alt: 'Exzell IT homepage redesign on a phone.' },
  exzSystem: { src: 'assets/images/exzell-design-system.webp', src1200: 'assets/images/exzell-design-system-1200.webp', w: 2400, h: 1500, alt: 'Exzell IT design system page showing the colour palette: accent, paper, brand, brand strong and brand soft.' },
  dvBt: { src: 'assets/images/devices/beyond-hero.webp', src1200: 'assets/images/devices/beyond-hero-1200.webp', w: 2400, h: 1500, alt: 'Three phones fanned out on a table: scanning a QR code, a payment with the option to save the person, and the Priyo list (sample data).' },
  dvBtHistory: { src: 'assets/images/devices/beyond-history.webp', src1200: 'assets/images/devices/beyond-history-1200.webp', w: 2400, h: 1160, alt: 'Four phones in a row: Priyo agents, Priyo numbers, actions for one person, and the payment history (sample data).' },
  dvBtPay: { src: 'assets/images/devices/beyond-pay.webp', src1200: 'assets/images/devices/beyond-pay-1200.webp', w: 2400, h: 1060, alt: 'Four phones showing a QR payment: scan, send money, saved to Priyo in one tap, and success (sample data).' },
  dvBtCheck: { src: 'assets/images/devices/beyond-check.webp', src1200: 'assets/images/devices/beyond-check-1200.webp', w: 1300, h: 1250, alt: 'Send Money screen on a phone, warning that this is the first payment to this number (sample data).' },
  dvBtFull: { src: 'assets/images/devices/beyond-full.webp', src1200: 'assets/images/devices/beyond-full-1200.webp', w: 1300, h: 1250, alt: 'Phone screen explaining that all five Priyo slots are in use, with a choice of who to replace (sample data).' },
  dvGh: { src: 'assets/images/devices/gohome-hero.webp', src1200: 'assets/images/devices/gohome-hero-1200.webp', w: 2400, h: 1500, alt: 'Two phones: choosing a destination, and a ride that earns 320 taka and adds 8 minutes to the way home (sample data).' },
  dvGhSteps: { src: 'assets/images/devices/gohome-steps.webp', src1200: 'assets/images/devices/gohome-steps-1200.webp', w: 2400, h: 1160, alt: 'Three phones lying on a table: set the destination, see a matching ride, and read why it was recommended (sample data).' },
  orbytHome: { src: 'assets/images/concepts/orbyt-home.webp', src1200: 'assets/images/concepts/orbyt-home-1200.webp', w: 2400, h: 1500, alt: 'ORBYT electronics store homepage with the Halo One headphones hero, local pricing and key specs.' },
  dvSc: { src: 'assets/images/devices/scholarship-hero.webp', src1200: 'assets/images/devices/scholarship-hero-1200.webp', w: 2400, h: 1500, alt: 'A half-written scholarship answer picked up on a laptop, and the three steps left on a phone (sample data).' },
  dvScMatch: { src: 'assets/images/devices/scholarship-match.webp', src1200: 'assets/images/devices/scholarship-match-1200.webp', w: 1300, h: 1250, alt: 'A phone showing one £3,000 award that fits the student, with the reasons (sample data).' },
  dvScPhoto: { src: 'assets/images/devices/scholarship-photo.webp', src1200: 'assets/images/devices/scholarship-photo-1200.webp', w: 1300, h: 1250, alt: 'A phone explaining that a passport photo is too dark, with three ways to fix it (sample data).' },
  dvScPhones: { src: 'assets/images/devices/scholarship-phones.webp', src1200: 'assets/images/devices/scholarship-phones-1200.webp', w: 2400, h: 1160, alt: 'Three phones: steps left, a short question, and the application sent (sample data).' },
  scFlow: { src: 'assets/images/concepts/sc-flow.webp', src1200: 'assets/images/concepts/sc-flow-1200.webp', w: 2400, h: 1770, alt: 'Flow in five screens: match, steps, write, come back, send. Plus a photo that can’t be read.' },
  dvUk: { src: 'assets/images/devices/ukmc-hero.webp', src1200: 'assets/images/devices/ukmc-hero-1200.webp', w: 2400, h: 1500, alt: 'A college website asking which evenings you can study, on a monitor, and a room change on a phone (sample data).' },
  dvUkClash: { src: 'assets/images/devices/ukmc-clash.webp', src1200: 'assets/images/devices/ukmc-clash-1200.webp', w: 1800, h: 1200, alt: 'A room timetable on a laptop with two classes booked in one room (sample data).' },
  dvUkMove: { src: 'assets/images/devices/ukmc-move.webp', src1200: 'assets/images/devices/ukmc-move-1200.webp', w: 1800, h: 1200, alt: 'The same timetable with the class moved to a free room and the people to tell (sample data).' },
  dvUkPhones: { src: 'assets/images/devices/ukmc-phones.webp', src1200: 'assets/images/devices/ukmc-phones-1200.webp', w: 2400, h: 1500, alt: 'Two phones: directions to the new room, and a confirmed arrival (sample data).' },
  ukFlow: { src: 'assets/images/concepts/uk-flow.webp', src1200: 'assets/images/concepts/uk-flow-1200.webp', w: 2400, h: 1770, alt: 'Flow in five screens: choose, clash, move, told, arrive. Plus the case with no free room.' },
  dvDp: { src: 'assets/images/devices/dependopolis-hero.webp', src1200: 'assets/images/devices/dependopolis-hero-1200.webp', w: 2400, h: 1400, alt: 'A usability test shown as five lines on a laptop, a fix to approve on a tablet and the test task on a phone (sample data).' },
  dvDpPoint: { src: 'assets/images/devices/dependopolis-point.webp', src1200: 'assets/images/devices/dependopolis-point-1200.webp', w: 2400, h: 1500, alt: 'A laptop showing where testers tapped on a date field, and what it means (sample data).' },
  dvDpAgain: { src: 'assets/images/devices/dependopolis-again.webp', src1200: 'assets/images/devices/dependopolis-again-1200.webp', w: 1800, h: 1300, alt: 'A second test on a monitor where all five people finish (sample data).' },
  dvDpSplit: { src: 'assets/images/devices/dependopolis-split.webp', src1200: 'assets/images/devices/dependopolis-split-1200.webp', w: 1800, h: 1300, alt: 'A test on a monitor where two people stopped in different places (sample data).' },
  dpFlow: { src: 'assets/images/concepts/dp-flow.webp', src1200: 'assets/images/concepts/dp-flow-1200.webp', w: 2400, h: 1770, alt: 'Flow in five screens: test, spot, understand, decide, test again. Plus mixed results.' },
  dvJb: { src: 'assets/images/devices/jobify-hero.webp', src1200: 'assets/images/devices/jobify-hero-1200.webp', w: 2400, h: 1160, alt: 'Five Jobify phone screens: limits, matching jobs, job fit, a spoken answer and tracking (sample data).' },
  dvJbSearch: { src: 'assets/images/devices/jobify-search.webp', src1200: 'assets/images/devices/jobify-search-1200.webp', w: 1800, h: 1200, alt: 'Two phones: three limits for pay, travel and evenings, and the jobs that pass them (sample data).' },
  dvJbApply: { src: 'assets/images/devices/jobify-apply.webp', src1200: 'assets/images/devices/jobify-apply-1200.webp', w: 1800, h: 1200, alt: 'Two phones: how a job fits, and answering one question by voice (sample data).' },
  dvJbAnswer: { src: 'assets/images/devices/jobify-answer.webp', src1200: 'assets/images/devices/jobify-answer-1200.webp', w: 2400, h: 1500, alt: 'Two phones: an application with a reply date, and one that is overdue (sample data).' },
  jbFlow: { src: 'assets/images/concepts/jb-flow.webp', src1200: 'assets/images/concepts/jb-flow-1200.webp', w: 2400, h: 1770, alt: 'Flow in five screens: set limits, see jobs, check the fit, apply, follow it. Plus no answer.' },
  dvSt: { src: 'assets/images/devices/stylii-hero.webp', src1200: 'assets/images/devices/stylii-hero-1200.webp', w: 2400, h: 1500, alt: 'Three phones fanned out: visit length and price, four haircuts to choose from, and free times (sample data).' },
  dvStBuild: { src: 'assets/images/devices/stylii-build.webp', src1200: 'assets/images/devices/stylii-build-1200.webp', w: 2400, h: 1500, alt: 'Two phones: a visit built from wash, cut and colour, and two gaps that fit it (sample data).' },
  dvStDay: { src: 'assets/images/devices/stylii-day.webp', src1200: 'assets/images/devices/stylii-day-1200.webp', w: 2400, h: 1160, alt: 'Three phones: the booking, when to leave home, and a late stylist (sample data).' },
  stFlow: { src: 'assets/images/concepts/st-flow.webp', src1200: 'assets/images/concepts/st-flow-1200.webp', w: 2400, h: 1770, alt: 'Flow in five screens: look, visit, time, book, the day. Plus a stylist running late.' },
  dvObCompare: { src: 'assets/images/devices/orbyt-compare.webp', src1200: 'assets/images/devices/orbyt-compare-1200.webp', w: 1800, h: 1200, alt: 'ORBYT comparison of three headphones on a laptop (fictional products).' },
  dvObProduct: { src: 'assets/images/devices/orbyt-product.webp', src1200: 'assets/images/devices/orbyt-product-1200.webp', w: 1800, h: 1200, alt: 'ORBYT product page for the Halo One headphones on a laptop (fictional products).' },
  dvObCheckout: { src: 'assets/images/devices/orbyt-checkout.webp', src1200: 'assets/images/devices/orbyt-checkout-1200.webp', w: 2400, h: 1000, alt: 'ORBYT bag, shipping and payment pages on three monitors, each showing the same total (fictional order).' },
  dvObTrack: { src: 'assets/images/devices/orbyt-track.webp', src1200: 'assets/images/devices/orbyt-track-1200.webp', w: 2400, h: 1500, alt: 'ORBYT order tracking on a laptop with a delivery map (fictional order).' },
};
export { IMG };

/* ---------- Collections ------------------------------------------------- */
export const COLLECTIONS = {
  professional: 'Professional Product Work',
  concept: 'Product Concepts & Business Solutions',
  mobile: 'Mobile & Digital Experiences',
};

/* ---------- Projects ---------------------------------------------------- */
export const PROJECTS = [
  /* ===================== A · PROFESSIONAL ===================== */
  {
    slug: 'bhe-scholarship', collection: 'professional', layout: 'index',
    title: 'BHE UNI', subtitle: 'Scholarship & Application Platform', status: 'Live Project',
    summary: 'Redesigning the experience of a scholarship application platform used by students applying to study abroad. The screens here are my new self-initiated concept, not the live platform.',
    facts: [['Role', 'UI/UX Designer · Product Designer'], ['Company', 'BHE UNI (in-house)'], ['Timeline', 'Sep 2023 — Present'], ['Platform', NI], ['Result', '30% less user drop-off']],
    screensFirst: true,
    titles: { interface: 'My new concept', strategy: 'Problems and solutions' },
    cover: { type: 'slot', label: 'Scholarship platform', size: 'Cover · 2400×1200' },
    chapters: {
      interface: stack(proposal(`<p>An application you can finish in small pieces. It always says how much is left, and picks up mid-sentence on any device. A self-initiated concept with a made-up student, not the live platform. The 30% result belongs to the live redesign, not to these screens.</p>`), scene(IMG.dvSc, ['Stop anywhere, carry on anywhere.', 'Nadia starts on a phone and comes back on a laptop, at the exact word where she stopped.']), scenes(scene(IMG.dvScMatch, ['Know you fit before you start.', 'Awards are checked first, with the reasons in plain words.']), scene(IMG.dvScPhoto, ['Fix a problem right away.', 'A bad photo is caught now, not weeks later, and the other steps stay open.'])), scene(IMG.dvScPhones, ['See the end from the start.', 'Three steps and twelve minutes left.'], ['One question at a time.', 'The long essay becomes three short answers.'], ['Leave with a date.', 'The student knows when to expect an answer.']), figure(IMG.scFlow, 'The short flow, from first look to sent.')),
      strategy: stack(assumption(`<p>The live redesign set out to reduce drop-off. These are likely reasons people stop, not measured ones:</p>`), solve([['The form looks endless, so people put it off.', 'Show the steps left and the minutes they take.'], ['A blank essay box stops people cold.', 'Ask three small questions, with a hint for anyone stuck.'], ['Life interrupts, and coming back means starting again.', 'Save every word and reopen at the same sentence.'], ['People find out late that they never qualified.', 'Check grades, subject and country before the first step.']])),

      overview: fact(`<p>I led the UX redesign of BHE UNI’s scholarship application platform. The redesign reduced user drop-off by 30%.</p>`),
      context: fact(`<p>BHE UNI supports students applying to universities abroad, both directly and through a network of agent partners, with an agent portal, application tracking and adviser support.</p>`),
      users: stack(fact(`<p>The platform is used by students applying for scholarships.</p>`), pending('Applicant profile and workflow.', ['Who applies and on what device.', 'The steps in the application.'])),
      problem: stack(fact(`<p>Users were dropping off before completing their application. Reducing that drop-off was the goal of the redesign.</p>`), pending('Where and why drop-off happened.', ['Which steps lost the most applicants.', 'Evidence you used to find the causes.'])),
      outcomes: stack(stat('30%', 'reduction in user drop-off after the scholarship platform redesign.'), pending('Context for this result.', ['How drop-off was measured and over what period.', 'Lessons from the project.'])),
    },
  },
  {
    slug: 'bhe-crm', collection: 'professional', layout: 'dark',
    title: 'BHE UNI', subtitle: 'CRM Application Management System', status: 'Live Project',
    summary: 'A CRM that moves every student lead from first contact to enrolment, for admissions teams, counsellors and agent partners.',
    facts: [['Role', 'UI/UX Designer · Product Designer'], ['Company', 'BHE UNI (in-house)'], ['Timeline', 'Sep 2023 — Present'], ['Platform', 'Web · CRM'], ['Type', 'Live Project']],
    cover: { type: 'device', image: IMG.dvCrm, screen: IMG.crmLaptop },
    live: { url: 'https://edu-consult-crm-system.vercel.app/', label: 'View live prototype' },
    chapters: {
      overview: fact(`<p>I created the CRM dashboard interfaces for student applications and agent workflows at BHE UNI.</p>`),
      context: fact(`<p>BHE UNI recruits students for universities abroad directly and through agent partners. The CRM is where that work is managed: leads, applications, communications, institutions, offices and agents.</p>`),
      users: stack(prototype(`<p>The interface is organised around the people who run admissions: administrators, counsellors (with their own performance views) and agent partners (managed through Agent Management).</p>`), pending('Research with CRM users.', ['How you learned what each role needed.'])),
      strategy: prototype(`<p>The admin dashboard leads with four summary figures, then a “Where to focus next” area that groups unassigned leads, upcoming deadlines and blocked applications. The next action is visible without opening a report.</p>`),
      architecture: stack(
        prototype(`<p>Every lead moves through the same enrolment pipeline. The dashboard’s conversion funnel is built on these stages:</p>`),
        pipeline(['New lead', 'Contacted', 'Qualified', 'Application started', 'Submitted', 'Offer received', 'Visa filed', 'Enrolled']),
        prototype(`<p>Navigation is grouped into four areas, separating daily work from reference data, reporting and administration.</p>`),
        ia([['Main', ['Admin Dashboard', 'Leads', 'Applications', 'Communications']], ['Directory', ['Countries', 'Institutions', 'Courses', 'Office', 'People', 'Agent Management']], ['Insights', ['Target Setup', 'Finance', 'BHE Training']], ['System', ['Archived', 'Settings']]]),
      ),
      interface: stack(
        figure(IMG.crmDashboard, 'Admin dashboard · sample data'),
        figure(IMG.crmLaptop, 'Dashboard · trends, funnel and branch performance'),
        prototype(`<p>Applications are split by source (direct, agent and affiliate) so each team sees its own pipeline, with filters for status, intake, university, branch, counsellor and funding.</p>`),
        figure(IMG.crmApplications, 'Applications · every source in one list · sample data'),
        prototype(`<p>Agent Management shows each recruitment partner’s commission tier, applications sent, enrolment rate and agreement renewal date, with KYC reviews surfaced at the top.</p>`),
        figure(IMG.crmAgents, 'Agent management · partner tiers and renewals · sample data'),
      ),
    },
  },
  {
    slug: 'bhe-dashboards', collection: 'professional', layout: 'centered',
    title: 'BHE UNI', subtitle: 'Agent & Student Application Dashboard', status: 'Live Project',
    summary: 'Dashboard interfaces for agent partners and students to follow applications. The screens here are my new self-initiated concept, not the live product.',
    facts: [['Role', 'UI/UX Designer · Product Designer'], ['Company', 'BHE UNI (in-house)'], ['Timeline', NI], ['Platform', NI], ['Type', 'Live Project']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvAs, screen: IMG.scrAs },
    titles: { interface: 'My new concept', strategy: 'Problems and solutions' },
    chapters: {
      strategy: stack(assumption(`<p>The concept keeps the eight stages an application goes through and redesigns the work inside them. These problems are my starting point, not research findings:</p>`), solve([['A dashboard of totals doesn’t say who needs help today.', 'Put every student on one map. Anyone waiting too long rises above the line.'], ['Seven pages of form are typed from papers the agent already has.', 'Fill the answers from the documents and check only the unsure ones.'], ['A status line doesn’t tell the student what to do next.', 'Show each application as a route, with one thing to do today.'], ['One dip in the bank balance can undo weeks of waiting for a visa.', 'Count the 28 days together, and give a new date if it has to restart.']])),

      interface: stack(proposal(`<p>One route from first documents to commission, seen from both sides. A self-initiated concept with made-up people and universities, not the live BHE UNI product.</p>`), scenes(scene(IMG.dvAsFill, ['Drop in the documents.', 'The application fills itself in. The agent checks three answers, not 45.']), scene(IMG.dvAsFit, ['Choose a course that fits.', 'Grades, English and budget are compared with what each course needs.'])), scene(IMG.dvAsHome, ['The student’s home.', 'Two applications on two lines, and one thing to do today.']), scene(IMG.dvAsPhones, ['The same route on a phone.', 'An offer, a route, a money count and interview practice, one task at a time.']), scene(IMG.dvAsMeet, ['Meet someone who knows your file.', 'Pick a free time. The counsellor already has what they need.']), scene(IMG.dvAsStudent, ['See what the student sees.', 'The agent’s file and the student’s phone show the same day of the same count.']), scenes(scene(IMG.dvAsTeam, ['Share the work fairly.', 'Late students stand out by counsellor, with one suggested move.']), scene(IMG.dvAsMoney, ['Know when you’ll be paid.', 'Each block is one student. It turns solid when they enrol.'])), scene(IMG.dvAsPair, ['Withdraw commission.', 'The amount, the account and the arrival date on one screen.'], ['Invite a friend.', 'Friends choose what to share.']), figure(IMG.asProcess, 'The same eight stages, with less to do at each one.'), figure(IMG.asFlow, 'The flow from first documents to commission.')),

      overview: stack(fact(`<p>Dashboard UI for agents and students following student applications at BHE UNI, part of my work creating interfaces for student applications and agent workflows.</p>`), pending('What the dashboards let agents and students do.')),
    },
  },
  {
    slug: 'bhe-ambassador', collection: 'professional', layout: 'centered',
    title: 'BHE UNI', subtitle: 'Ambassador Portal', status: 'Live Project',
    summary: 'A website and portal where people introduce friends to free UK study advice, follow their progress and get rewarded.',
    facts: [['Role', 'UI/UX Designer · Product Designer'], ['Company', 'BHE UNI (in-house)'], ['Platform', 'Responsive web'], ['Type', 'Live Project']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvAmb, screen: IMG.ambHome },
    live: { url: 'https://affiliate-frontend-main.vercel.app/', label: 'View the portal' },
    chapters: {
      overview: fact(`<p>The Ambassador Portal is BHE UNI’s referral programme. Ambassadors introduce friends to free, impartial UK study guidance and earn £500 for each eligible enrolment, paid in two £250 instalments.</p><h3>What I did</h3>${list([
        '<strong>Designed the website.</strong> It explains the programme in three steps and puts consent before the reward.',
        '<strong>Designed the portal.</strong> Five areas: overview, referrals, wallet, achievements and profile.',
        '<strong>Designed for motivation.</strong> Four levels, from Bronze to Platinum, show how far each ambassador has come.',
        '<strong>Designed for every screen.</strong> The same tasks work on desktop, tablet and phone, in light and dark mode.',
      ])}`),
      users: fact(`<p>Two audiences share one page: the ambassador, who wants to know what they earn and when, and the friend they introduce, who needs to trust that the guidance is free and pressure-free.</p>`),
      strategy: fact(`<p>Trust is designed in before the reward. “Free to join”, “GDPR compliant” and “Consent first” sit directly under the hero, friends are only added “with their permission, always on their terms”, and the reward terms spell out when each instalment is paid and what it depends on.</p>`),
      architecture: stack(
        fact(`<p>The programme is explained in three steps:</p>`),
        flow(['Introduce a friend', 'An advisor guides them', 'Get rewarded']),
        fact(`<p>Recognition grows with introductions, across four levels:</p>`),
        ia([['Bronze · 10', ['Digital certificate', 'Bronze badge', 'Training access']], ['Silver · 25', ['Silver certificate', 'Branded hoodie', 'Priority support']], ['Gold · 50', ['Gold certificate', 'Social media feature', 'VIP event invites']], ['Platinum · 100', ['Excellence award', 'Hall of Fame', 'Annual awards evening']]]),
        fact(`<p>Referrals continue inside the BHE UNI CRM, which has dedicated Affiliate Leads, Affiliate Applications and My Ambassadors views.</p>`),
      ),
      interface: stack(
        scene(IMG.dvAmbDash,
          ['See everything at a glance.', 'Friends introduced, enrolments, money earned and a personal link to share, all on the first page.'],
          ['Introduce a friend.', 'A short form, sent only after confirming the friend has agreed. The list below shows how far each friend has got.']),
        scenes(
          scene(IMG.dvAmbWallet, ['Know what you’ve earned.', 'The balance comes first. Ask for a payout by bank transfer or gift card.']),
          scene(IMG.dvAmbLevels, ['Reach the next level.', 'Each level shows its rewards and how many introductions are left.']),
        ),
        scene(IMG.dvAmbPhones, ['The whole portal on a phone.', 'Share a link, add a friend or check the balance from anywhere.']),
      ),
    },
  },
  {
    slug: 'websocify', collection: 'professional', layout: 'split',
    title: 'Websocify', subtitle: 'Social Management Software', status: 'Live Project',
    summary: 'Social media management software designed for Emblaze. The screens here are my new self-initiated concept, not the live product.',
    facts: [['Role', NI], ['Client', 'Emblaze'], ['Timeline', NI], ['Platform', NI], ['Type', 'Live Project']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvWs, screen: IMG.scrWs },
    titles: { interface: 'My new concept', strategy: 'Problems and solutions' },
    chapters: {
      strategy: stack(assumption(`<p>The concept is for social media managers rewriting one post for four channels. These problems are my starting point, not research findings:</p>`), solve([['Rewriting the same post for each channel takes too long.', 'Write it once, then fan it out into four versions.'], ['It’s easy to lose track of which version changed.', 'An edited version visibly detaches, and the others stay linked.'], ['Approvals get lost in chat.', 'A teammate approves the whole set on their phone.']])),

      interface: stack(proposal(`<p>Write one post and watch it become four, each ready for its channel. A self-initiated concept with sample data, not the shipped Websocify product.</p>`), scenes(scene(IMG.dvWsTune, ['Change one, keep the rest.', 'A version you edit detaches, and the others stay linked.']), scene(IMG.dvWsWeek, ['Drop it on the week.', 'The ribbon shows suggested times, and a teammate approves by phone.'])), figure(IMG.wsFlow, 'The short flow, from idea to scheduled.')),
      overview: stack(fact(`<p>Websocify is social media management software, designed for Emblaze.</p>`), pending('Project overview.', ['What Websocify does and who uses it.', 'Your role and contribution.'])) },
  },
  {
    slug: 'ukmc', collection: 'professional', layout: 'centered',
    title: 'UK Management College', subtitle: 'Website & Digital System', status: 'Live Project',
    summary: 'The public website and full management system for UK Management College (UKMC). The screens here are my new self-initiated concept, not the live website or system.',
    facts: [['Role', NI], ['Client', 'UK Management College'], ['Timeline', NI], ['Platform', 'Website · Management system'], ['Type', 'Live Project']],
    screensFirst: true,
    titles: { interface: 'My new concept', strategy: 'Problems and solutions' },
    cover: { type: 'device', image: IMG.dvUk, screen: IMG.scrUk },
    chapters: {
      interface: stack(proposal(`<p>One small change in the timetable, and everyone it affects knows. The website, the staff system and the student’s phone share the same rooms and hours. A self-initiated concept with made-up classes, not the live UKMC website or system.</p>`), scenes(scene(IMG.dvUkClash, ['Catch the clash.', 'Two classes in one room stand out before anyone arrives.']), scene(IMG.dvUkMove, ['Move it and tell people.', 'The system finds a room with enough seats and writes the message.'])), scene(IMG.dvUkPhones, ['Find the new room.', 'The room number comes first, then the way there.'], ['Walk in.', 'Arriving takes the register, so class can start on time.']), figure(IMG.ukFlow, 'The short flow, from a room clash to a full class.')),
      strategy: stack(assumption(`<p>What the concept is built around. Not checked with UKMC staff or students:</p>`), solve([['People with jobs can’t tell which course fits their week.', 'Start the website with their free evenings, not a course list.'], ['Double bookings are noticed at the classroom door.', 'Mark the clash in the timetable, with the number of people and seats.'], ['Finding another room means checking seats, times and teachers by hand.', 'Suggest the room that fits, and say why the others don’t.'], ['News of a change reaches some students and misses others.', 'Moving the class and telling people is one step.']])),
      overview: stack(fact(`<p>The public website and full management system for UK Management College (UKMC).</p>`), pending('Project overview.', ['What the management system covers.', 'Your role and contribution.'])) },
  },
  {
    slug: 'exzell-it', collection: 'professional', layout: 'dark',
    title: 'Exzell IT', subtitle: 'Website Redesign & Design System', status: 'Client Project',
    summary: 'A new website for Exzell IT, a German company that helps businesses with websites, IT, data and AI.',
    facts: [['Client', 'Exzell IT · Germany'], ['Platform', 'Responsive website'], ['Built with', 'Next.js, TypeScript, Tailwind CSS'], ['Scope', 'Website + design system'], ['Type', 'Client Project']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvExz, screen: IMG.exzHome },
    live: { url: 'https://uixsaiham.github.io/exzell-it-website-redesign/', label: 'View the redesign' },
    chapters: {
      overview: fact(`<p>Exzell IT offers six services, from websites and office networks to dashboards and AI. The new website presents them as one partner: “From your first laptop to a live dashboard. One partner, the whole way.”</p><h3>What I did</h3>${list([
        '<strong>Changed the story.</strong> The page starts with problems customers know, then shows the service that solves each one.',
        '<strong>Designed the new look.</strong> Bold green and navy, large type and a moving hero, built around the existing brand.',
        '<strong>Made a design system.</strong> Colours, type, buttons, cards and forms, documented on one page.',
        '<strong>Built it.</strong> A working website for desktop, tablet and phone. German visitors can switch to the original German site.',
      ])}`),
      strategy: fact(`<p>The page leads with the customer’s problems before the services: an outdated website, network outages, slow IT support and competitors who look more professional, each linked to the service that solves it. A four-step growth journey (get set up, go live, stay connected, scale smart) then shows which service fits at which stage.</p>`),
      architecture: stack(
        fact(`<p>Homepage structure, in order:</p>`),
        ia([['Lead', ['Hero & discovery call', 'Problems we solve']], ['Offer', ['Six services', 'About · rooted in Germany', 'Growth journey']], ['Proof', ['The Exzell difference', 'Client testimonials']], ['Engage', ['Insights & AI news', 'Contact form']]]),
      ),
      interface: stack(
        scene(IMG.dvExzProblem,
          ['Start with the problem.', 'An old website, network failures, slow support. Each problem links to the service that fixes it.'],
          ['Then show the answer.', 'All six services use the same simple card: what it is, what you get and how to ask.']),
        scenes(
          scene(IMG.dvExzJourney, ['Meet people where they are.', 'Four steps show which service fits a new, growing or established business.']),
          scene(IMG.dvExzSystem, ['Keep it consistent.', 'One design system page holds the colours, type, buttons and form styles used on the site.']),
        ),
        scene(IMG.dvExzPhones, ['Comfortable on a phone.', 'The menu, services and contact form are rearranged for one hand and a small screen.']),
      ),
      system: stack(
        fact(`<p>The redesign ships with a documented design system (“Foundation v1”) covering colour, typography, buttons, surfaces and forms. The same components are used on the homepage. Green carries emphasis and navy carries structure, with a strong green reserved for accessible text and button labels.</p>`),
        figure(IMG.exzSystem, 'Design system · colour foundations'),
      ),
    },
  },
  {
    slug: 'al-afrah', collection: 'professional', layout: 'dark',
    title: 'Al Afrah', subtitle: 'Real Estate Website', status: 'Website Design & Build',
    summary: 'A website for a shopping mall and office developer, where people can find a space, see what it costs and ask for a visit.',
    facts: [['For', 'Al Afrah Limited · Dhaka'], ['Platform', 'Responsive website'], ['Built with', 'Next.js, TypeScript, Tailwind CSS'], ['Content', 'Sample listings and photos'], ['Type', 'Website design and build']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvAlf, screen: IMG.alfHome },
    live: { url: 'https://github.com/uixsaiham/alafrah-real-estate-website', label: 'See the code on GitHub' },
    chapters: {
      overview: prototype(`<p>Al Afrah develops shopping malls, shops and office towers. The website shows every building in one place and helps a buyer or tenant go from looking to booking a visit.</p><h3>What I did</h3>${list([
        '<strong>Planned the site.</strong> Home, about, services, projects, blog and contact, plus a page for every building and article.',
        '<strong>Designed the look.</strong> Dark navy and gold from the company logo, with large building photos.',
        '<strong>Designed the search.</strong> Buy, rent or sell, then narrow by status, type, name or location.',
        '<strong>Built it.</strong> A working website for desktop, tablet and phone.',
      ])}`),
      architecture: stack(prototype(`<p>Every path leads to the same next step, booking a visit:</p>`), ia([['Discover', ['Homepage', 'Services', 'About & team']], ['Choose', ['Projects · buy, rent, sell', 'Search & filters', 'Building page']], ['Decide', ['Photos & amenities', 'Size, status & price', 'Monthly payment calculator']], ['Act', ['Book a visit', 'Contact form', 'Common questions']]])),
      interface: stack(
        scene(IMG.dvAlfBuild,
          ['Find the right space.', 'Choose buy, rent or sell, then filter by status and type. The list updates straight away.'],
          ['See the whole building.', 'Photos, amenities, size, status and starting price sit on one page.']),
        scenes(
          scene(IMG.dvAlfCost, ['Know the monthly cost.', 'Move the sliders for price, down payment, years and interest to see an estimated payment.']),
          scene(IMG.dvAlfVisit, ['Ask for a visit.', 'A phone number and a project are all the form needs.']),
        ),
        scene(IMG.dvAlfPhones, ['Browse from a phone.', 'The same search, building pages and calculator, arranged for a small screen.']),
      ),
      outcomes: prototype(`<p>The website works from first search to visit form, using sample listings, figures and photos. The forms show a confirmation but do not send messages yet, and there are no measured results.</p>`),
    },
  },
  {
    slug: 'diti', collection: 'professional', layout: 'dark',
    title: 'DITI', subtitle: 'Technology Institute Website', status: 'Website Design & Build',
    summary: 'A website for a new technology institute in Dhaka, where students can see how a UK degree works, find a course and know what they pay and when.',
    facts: [['For', 'Dhaka Institute of Technology & Innovation'], ['Platform', 'Responsive website'], ['Built with', 'Next.js, React, TypeScript, Tailwind CSS'], ['Content', 'Stock photos and placeholder contact details'], ['Type', 'Website design and build']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvDiti, screen: IMG.ditiHome },
    chapters: {
      overview: prototype(`<p>DITI plans to teach the first two years of a UK degree in Dhaka, followed by a final top-up year with a UK university. The website explains that route on one page and leads to a free consultation.</p><h3>What I did</h3>${list([
        '<strong>Planned the page.</strong> The pathway, courses, fees, campus, admissions and common questions, in the order a family would ask.',
        '<strong>Designed the brand system.</strong> A logo built from pixel squares, with one set of colours, type and spacing rules.',
        '<strong>Designed the interactive parts.</strong> A course finder, a fee slider and a pathway that moves as you scroll.',
        '<strong>Built it.</strong> A working website for desktop, tablet and phone.',
      ])}`),
      architecture: stack(prototype(`<p>Each part of the page answers one question, then leads to an enquiry:</p>`), ia([['How does it work?', ['Three-year pathway', 'Three routes to finish', 'Quality framework']], ['What can I study?', ['Course finder', '8 programmes', 'Search']], ['What will it cost?', ['Fee slider', 'Instalment plan', 'Common questions']], ['How do I start?', ['Five steps', 'Free consultation form']]])),
      interface: stack(
        scene(IMG.dvDitiPath,
          ['Travel the three years.', 'As you scroll, the page moves sideways from Dhaka to the UK, with the fee shown for each year.']),
        scene(IMG.dvDitiFinder,
          ['Start with what you enjoy.', 'Tap the photos you like and the best course appears beside them.'],
          ['See the next best options.', 'Other matching courses are ranked underneath, so nobody hits a dead end.']),
        scene(IMG.dvDitiFees,
          ['See what you pay and when.', 'Drag the slider and each £50 uncovers one more square of the graduation photo.']),
        scene(IMG.dvDitiPhones, ['Made for phones too.', 'The pathway stacks into simple cards, and the finder and steps to apply fit one hand.']),
      ),
      system: prototype(`<p>One idea runs through everything: the pixel square from the logo.</p>${list([
        '<strong>Shape.</strong> Squares break up the edges of photos, the menu bar and the fee picture.',
        '<strong>Colour.</strong> Crimson for actions and key figures, charcoal for dark sections, soft pink for quiet ones.',
        '<strong>Type.</strong> A serif for headings, with key words in crimson italics, and a clean sans serif for everything else.',
        '<strong>Motion.</strong> Movement explains something, and it stops for visitors who prefer less of it.',
      ])}`),
      outcomes: prototype(`<p>The website works from first visit to enquiry form. It has not launched yet: photos are stock, contact details are placeholders and the form does not send messages. The UK top-up year depends on partner university approval. There are no measured results.</p>`),
    },
  },
  {
    slug: 'skraggle', collection: 'professional', layout: 'dark',
    title: 'Skraggle', subtitle: 'Fundraising Platform', status: 'Live Project',
    summary: 'Fundraising software for nonprofits, designed at Big Gorilla Apps. The screens here are my new self-initiated concept, not the shipped product.',
    facts: [['Role', 'Junior UI/UX Designer'], ['Company', 'Big Gorilla Apps'], ['Timeline', NI], ['Platform', NI], ['Type', 'Live Project']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvSk, screen: IMG.scrSk },
    titles: { interface: 'My new concept', strategy: 'Problems and solutions' },
    chapters: {
      strategy: stack(assumption(`<p>The concept is for donors who can’t see what their gift does. These problems are my starting point, not research findings:</p>`), solve([['A progress bar shows money, not what a gift does.', 'Split the goal into real things, such as books and desks.'], ['Donors rarely see their part of the result.', 'Their tiles turn over in the shared picture.'], ['Thank-yous go out late.', 'A thank-you is ready as soon as the gift lands.']])),

      interface: stack(proposal(`<p>A fundraising page where every gift fills in part of the picture. A self-initiated concept for a fictional charity, not the shipped Skraggle product.</p>`), scene(IMG.dvSkBuild, ['Build the goal.', '£12,000 becomes books, desks and lamps.']), scene(IMG.dvSkWall, ['See it land.', 'The donor’s tiles turn over on the nonprofit’s wall, with a thank-you ready to send.']), figure(IMG.skFlow, 'The short flow, from goal to filled tile.')),
      overview: stack(fact(`<p>Skraggle is fundraising software for nonprofits. I worked on it as a Junior UI/UX Designer at Big Gorilla Apps (London, UK · remote). In that role I delivered wireframes, prototypes and pixel-ready UI using reusable design systems.</p>`), pending('Which parts of Skraggle you designed.')) },
  },
  {
    slug: 'smanager', collection: 'professional', layout: 'centered',
    title: 'sManager', subtitle: 'Business & Customer Apps for Sheba.xyz', status: 'Live Project',
    summary: 'Work for Sheba.xyz, shown through its customer app, where people pay, book home services and shop.',
    facts: [['Role', 'Product Designer'], ['Client', 'Sheba.xyz'], ['Responsibilities', 'User flows and final UI screens'], ['Timeline', NI], ['Platform', 'Mobile app'], ['Screens shown', 'Sheba.xyz customer app'], ['Design system', 'Sheba.xyz Design System 4.0'], ['Data', 'Sample content']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvSh, screen: IMG.shScreens },
    chapters: {
      overview: stack(
        fact(`<p>Sheba.xyz has two sides: sManager, the app shop owners use to run their business, and the app its customers use to pay, book and shop. I worked as a Product Designer. The screens on this page are from the customer app.</p><h3>My role and responsibilities</h3>${list([
          '<strong>User flows.</strong> The steps from start to finish, such as booking a home service or sending money.',
          '<strong>Final UI screens.</strong> High-fidelity app screens for payments, services, shopping and rewards.',
          '<strong>Working within the system.</strong> The screens use Sheba.xyz’s own Design System 4.0, which I did not create.',
        ])}`),
        pending('Your contribution.', ['Who else worked on it, and when.', 'Which screens were released.']),
      ),
      context: fact(`<p>sManager launched in 2019 for micro, small and medium businesses in Bangladesh (<a href="https://www.thedailystar.net/business/news/sheba-launches-smanager-bangladesh-msmes-1837978" target="_blank" rel="noopener">The Daily Star, 2019</a>). It helps owners track sales and dues, take payments and sell online (<a href="https://futurestartup.com/2022/03/06/the-making-and-ambition-of-sheba-adnan-imtiaz-halim/" target="_blank" rel="noopener">Future Startup interview, 2022</a>).</p><p>The customer app covers four areas, each with its own home screen:</p>${list([
        '<strong>Shebapay.</strong> Sending money, bills, savings goals, a virtual card and paying in instalments.',
        '<strong>Services.</strong> Home services such as AC repair, painting, beauty and house shifting.',
        '<strong>Shop.</strong> Products at fixed prices, and auctions.',
        '<strong>Sheba Life.</strong> Rewards, deals and referrals.',
      ])}`),
      users: assumption(`<p>The booking flow is for someone at home who needs a job done, wants to know the price and time before committing, and wants to see what happens after they order.</p>`),
      problem: assumption(`<p>Booking a home service involves many decisions: which service, where, when and how to pay. Asked all at once, they become a long form. After ordering, the person also needs to know whether anyone is coming.</p>`),
      strategy: fact(`<p>Four decisions you can see in the booking flow:</p>${list([
        '<strong>One question per screen.</strong> Address and time each get their own step, with one main button.',
        '<strong>Check before ordering.</strong> Checkout shows the schedule, address and price together. The schedule and contact details can be edited there.',
        '<strong>Order first, then choose how to pay.</strong> Shebapay, bKash and cash on delivery sit in one list, with the best price marked.',
        '<strong>Changes need a yes.</strong> If the expert asks for a new time, the customer sees both schedules and can accept or decline.',
      ])}`),
      architecture: stack(
        fact(`<h3>Main flow: book a home service</h3><p>From choosing AC servicing to following the job:</p>`),
        pipeline(['Choose a service', 'Add to cart', 'Confirm address', 'Pick a time', 'Review and order', 'Choose payment', 'Get confirmation', 'Follow the job']),
        fact(`<h3>Where it sits in the app</h3><p>The four areas share one row at the top of each home screen. The tab bar below stays the same, with Scan in the centre.</p>`),
        ia([['Shebapay', ['Send & transfer', 'QR payments', 'Bills', 'Savings', 'Virtual card', 'Pay in instalments', 'Shared wallets']], ['Services', ['Categories', 'Experts', 'Booking', 'Order status']], ['Shop', ['Categories & brands', 'Product details', 'Auctions']], ['Sheba Life', ['Rewards', 'Deals', 'Referrals']]]),
      ),
      interface: stack(
        scene(IMG.dvShBook,
          ['Book a home service.', 'This is the main flow. Add a service, confirm the address and pick a time.'],
          ['Check it all once.', 'Checkout brings the schedule, address and price together before the order is placed.']),
        scene(IMG.dvShPaid,
          ['Pay your way.', 'Wallet, mobile money and cash on delivery are in one list. The confirmation shows the total and points earned.'],
          ['Follow the job.', 'Five steps show where the order is. If the expert asks for a new time, the old and new schedules appear together.']),
        scenes(
          scene(IMG.dvShMoving, ['Ask only what the job needs.', 'Moving home asks about bedrooms, a truck and floors. Renting a car asks where to and for how long.']),
          scene(IMG.dvShRewards, ['Use your points.', 'Rewards are listed with an expiry date and a Use Now button. Each deal explains how to use it.']),
        ),
        scene(IMG.dvShVerify,
          ['Open a wallet.', 'Shebapay checks an ID and a selfie. Each step explains why it is needed, and success leads straight to the wallet.']),
        scene(IMG.dvShDaily,
          ['Pay for everyday things.', 'Scan a QR code or pay an electricity bill, with the balance shown before confirming.'],
          ['Share money with care.', 'Send a gift with a message, or set a monthly limit for someone who shares the wallet.']),
        scene(IMG.dvShSend,
          ['Send money, then split it.', 'The receipt shows the amount, method and points earned. From there, the cost can be split equally or by custom amounts.']),
        scenes(
          scene(IMG.dvShSave, ['Save towards something.', 'Each goal has its own progress, and automatic savings can add to it every month.']),
          scene(IMG.dvShSpend, ['Know before you spend.', 'Card controls are one tap away. The calculator shows each instalment and its date before anything is activated.']),
        ),
        scene(IMG.dvShShop,
          ['Buy it or bid for it.', 'Shop has fixed prices and auctions. The bid screen says how much more is needed.'],
          ['Invite a friend.', 'Referrals show each step completed and the points earned.']),
      ),
      outcomes: pending('Results.', ['Release status, feedback or numbers you can share.']),
    },
  },
  {
    slug: 'flagship', collection: 'professional', layout: 'split',
    title: 'Flagship', subtitle: 'Accessible, responsive product experiences', status: 'Professional Work',
    summary: 'Remote UI/UX work for a California-based team, focused on accessibility and responsive design. The screens here are my new self-initiated concept, not a Flagship product.',
    facts: [['Role', 'UI/UX Designer'], ['Company', 'Flagship · California, US'], ['Timeline', 'Oct 2023 — Jan 2024'], ['Setup', 'Remote'], ['Type', 'Professional Work']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvFl, screen: IMG.scrFl },
    titles: { interface: 'My new concept', strategy: 'Problems and solutions' },
    chapters: {
      strategy: stack(assumption(`<p>The concept is for people who need larger text, less movement or a step-free seat. These problems are my starting point, not research findings:</p>`), solve([['Access settings are buried in a menu, away from the task.', 'Put one comfort dial on the booking page.'], ['Changing a setting makes people lose their place.', 'The page reshapes, and they stay on the same step.'], ['People book, then find out the seat doesn’t suit them.', 'Ask what they need and mark the seats that fit.']])),

      interface: stack(proposal(`<p>A booking page that reshapes itself around the person using it. A self-initiated concept for a fictional train company, not a Flagship product. It has not been through an accessibility check yet.</p>`), scenes(scene(IMG.dvFlStd, ['Turn the dial.', 'Text, spacing and layout change, and you keep your place.']), scene(IMG.dvFlPhones, ['Say what you need.', 'The map shows the seats that fit, and the ticket gives the step-free way.'])), figure(IMG.flFlow, 'The short flow: booking a seat that suits you.')),

      overview: fact(`<p>As a UI/UX Designer at Flagship I improved product experiences through accessibility-focused, responsive design, and conducted usability assessments on advanced prototypes.</p>`),
      system: pending('Accessibility decisions.', ['Standards you worked to (e.g. WCAG level).', 'Before and after examples.']),
    },
  },
  {
    slug: 'dependopolis', collection: 'professional', layout: 'centered',
    title: 'Dependopolis', subtitle: 'Websites, mobile apps & digital platforms', status: 'Professional Work',
    summary: 'Remote UI/UX work for a London consultancy across websites, mobile apps and digital platforms. The screens here are my new self-initiated concept, not client work.',
    facts: [['Role', 'UI/UX Designer'], ['Company', 'Dependopolis Consulting Ltd · London'], ['Timeline', 'Nov 2022 — Aug 2023'], ['Setup', 'Remote'], ['Type', 'Professional Work']],
    screensFirst: true,
    titles: { interface: 'My new concept', strategy: 'Problems and solutions' },
    cover: { type: 'device', image: IMG.dvDp, screen: IMG.scrDp },
    chapters: {
      interface: stack(proposal(`<p>A usability test drawn as five lines. Where a line stops, a person got stuck, and that is what to fix first. A self-initiated concept with made-up testers and a fictional library app, not work for a Dependopolis client.</p>`), scene(IMG.dvDpPoint, ['See what they tried to do.', 'The taps show people looking for a calendar. The screen asked them to type a date.']), scenes(scene(IMG.dvDpAgain, ['Test the fix.', 'New people, same task, before anything goes live.']), scene(IMG.dvDpSplit, ['Don’t fix a coincidence.', 'When people stop in different places, the next step is more testing.'])), figure(IMG.dpFlow, 'The short flow, from a stuck tester to a fixed screen.')),
      strategy: stack(assumption(`<p>Common problems with test results that this concept works on:</p>`), solve([['Test results end up in a long report that few people read.', 'One picture shows who finished and where the others stopped.'], ['Teams argue about which problem comes first.', 'The step that stops the most people is marked first.'], ['Clients are asked to judge a design they have no background on.', 'Show now and the fix side by side, with one decision to make.'], ['A redesign is assumed to work.', 'The same task is tested again with new people.']])),

      overview: fact(`<p>At Dependopolis Consulting I designed user-friendly interfaces for websites, mobile apps and digital platforms, and conducted user research and usability testing on high-fidelity prototypes.</p>`),
      users: pending('Research and testing.', ['Methods, participants and what changed as a result.']),
    },
  },

  /* ===================== B · CONCEPTS ===================== */
  {
    slug: 'commerceos', collection: 'concept', layout: 'index',
    title: 'CommerceOS', subtitle: 'E-commerce ERP — Commerce Operations System', status: 'Self-initiated prototype',
    summary: 'One place to run an online shop: orders, stock, suppliers, customers and money.',
    facts: [['Type', 'Self-initiated prototype'], ['Scope', '11 modules · 74 screens'], ['Platform', 'Web · desktop, tablet, mobile'], ['Data', 'Fictional'], ['Status', 'Not a shipped product']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvCos, screen: IMG.cosDashboard },
    live: { url: 'https://uixsaiham.github.io/ecommerceOS-ERP-system/dashboard-preview/Main.dc.html', label: 'View live prototype' },
    chapters: {
      overview: prototype(`<p>CommerceOS is a concept for a business that sells through several online stores and to wholesale customers, and ships from more than one warehouse. Every team works in the same system, so everyone sees the same numbers.</p><h3>What I did</h3>${list([
        '<strong>Planned the system.</strong> 11 areas, from orders and stock to customers and finance.',
        '<strong>Designed 74 screens.</strong> Including the less tidy moments: empty, loading, error and cancelled orders.',
        '<strong>Designed around the next step.</strong> Dashboards open with what needs attention, and a button to deal with it.',
        '<strong>Made a design system.</strong> Shared spacing, colours, tables and buttons keep every screen consistent.',
      ])}`),
      context: assumption(`<p>Growing multi-channel sellers often run orders, stock, purchasing and finance in separate tools, and reconcile them by hand. Each tool is fine alone. The cost is in the gaps between them.</p>`),
      users: stack(prototype(`<p>The prototype is designed around an Operations Manager, who needs to see what requires action across every store today.</p>`), assumption(`<p>Warehouse, purchasing and finance staff each work inside one module but depend on the others’ data.</p>`)),
      problem: assumption(`<p>When stock, orders and money live in different places, problems surface late: orders breach processing targets, products fall below reorder level and supplier invoices go unmatched, and nobody sees it until a customer or an accountant does.</p>`),
      strategy: prototype(`<p>Three decisions shape the product:</p>${list(['<strong>Action before analysis.</strong> The dashboard’s “Needs attention” queue lists what to act on now, sorted by urgency, with a direct action on each item (Review, Start picking, Create POs).', '<strong>Four stock buckets.</strong> On hand, Allocated, Available and In transit are tracked separately across warehouses, so “in stock” is never ambiguous.', '<strong>Decision panels per module.</strong> Inventory has a “Needs a decision” panel for low stock, overstock, adjustments and delayed transfers; Finance has its own task list.'])}`),
      architecture: stack(
        prototype(`<p>The order-to-delivery workflow the fulfilment modules support:</p>`),
        flow(['Order received', 'Stock allocated', 'Batch picked', 'Packed', 'Manifested & shipped', 'Returns handled']),
        prototype(`<p>Navigation follows the business’s operating areas, with administration separated below.</p>`),
        ia([['Operate', ['Dashboard', 'Sales', 'Products', 'Inventory', 'Warehouses']], ['Supply', ['Procurement', 'Fulfillment']], ['Grow', ['Customers', 'Marketing', 'Finance', 'Analytics']], ['Management', ['Users & Roles', 'Integrations', 'Settings']]]),
      ),
      interface: stack(
        scene(IMG.dvCosWarehouse,
          ['Pick the right order first.', 'The warehouse team sees what is late or due today, then starts a pick list with one button.'],
          ['Pack and send.', 'Each packing station shows who is working and which order comes next.']),
        scenes(
          scene(IMG.dvCosStock, ['Know your stock.', 'What it is worth, how long it will last, and what needs a decision today.']),
          scene(IMG.dvCosBuying, ['Buy before you run out.', 'Orders to suppliers are tracked from draft to delivery, with a warning when one is late to confirm.']),
        ),
        scene(IMG.dvCosPhones, ['Designed for small screens too.', 'Tables become simple cards, so orders, stock and money are readable on a phone.']),
      ),
      system: prototype(`<p>The prototype has its own design system: a 20px grid rhythm aligning headers, toolbars and tables; tabular numerals for financial figures and stock levels; a high-contrast semantic palette for success, warning, danger and info states; and three responsive tiers (desktop, a 768–1279px tablet workstation with an icon rail, and a mobile off-canvas drawer).</p>`),
      outcomes: stack(expected(`<p>If validated, the intended benefits are fewer late or missed actions, a single trusted stock figure across channels, and less manual reconciliation between operations and finance.</p>`), pending('Validation.', ['Any usability testing or feedback on the prototype.', 'What you would change next.'])),
    },
  },
  {
    slug: 'riskos', collection: 'concept', layout: 'dark',
    title: 'RiskOS', subtitle: 'Enterprise Risk Management Platform', status: 'Self-initiated prototype',
    summary: 'One place for a company to see its risks, decide which matter most and track the work to reduce them.',
    facts: [['Type', 'Self-initiated prototype'], ['Users', 'Risk, compliance & audit'], ['Platform', 'Web · SaaS'], ['Data', 'Fictional'], ['Status', 'Not a shipped product']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvRisk, screen: IMG.riskExec },
    live: { url: 'https://uixsaiham.github.io/RiskOS-ERM-system-Design/', label: 'View live prototype' },
    chapters: {
      overview: prototype(`<p>RiskOS is a web app for risk managers, compliance teams and company leaders. It turns a long list of possible problems into a clear picture: what could go wrong, how serious it is, who owns it and what is being done.</p><h3>What I did</h3>${list([
          '<strong>Planned the product.</strong> Eight core modules, from the daily risk list to the board report.',
          '<strong>Designed the key tasks.</strong> Find a risk, score it in five steps and follow up on the actions.',
          '<strong>Made the design system.</strong> 27 interface components and one colour scale for risk, from green to red.',
          '<strong>Made it work.</strong> A clickable prototype for desktop and phone.',
        ])}`),
      context: assumption(`<p>In many organisations risk lives across spreadsheets, audit tools and slide decks. Leaders get a quarterly picture, while the people who own risks and controls work from separate lists.</p>`),
      users: stack(brief(`<p>The concept brief defines five personas across the three lines of defence:</p>`), personas([['Chief Risk Officer', 'Portfolio exposure, appetite breaches and board reporting.'], ['Head of Operational Risk', 'Incidents, resilience testing and key risk indicators.'], ['Risk Owner', 'Documents risks, runs action plans and periodic reviews.'], ['Control Owner', 'Designs and tests controls, manages deficiencies.'], ['Head of Internal Audit', 'Audit plans, sampling, findings and evidence.']])),
      problem: assumption(`<p>Executives need to know whether exposure is getting better or worse and where to act, but the evidence (assessments, control tests, incidents) is spread across teams and tools.</p>`),
      strategy: prototype(`<p>The executive dashboard opens with a written assessment (“Overall risk exposure is moderately elevated”) before any chart, so the conclusion comes first. It then shows inherent versus residual exposure side by side to make the effect of controls visible, and a severity distribution with direct links into the register.</p>`),
      architecture: stack(
        brief(`<p>The risk assessment is a five-step flow ending in reviewer approval:</p>`),
        flow(['Scope & period', 'Likelihood & impact', 'Control effectiveness', 'Residual risk', 'Review & submit']),
        prototype(`<p>Navigation follows the risk lifecycle:</p>`),
        ia([['Overview', ['Dashboard', 'My work']], ['Risk management', ['Risk register', 'Assessments', 'Scenarios & KRIs']], ['Control environment', ['Controls', 'Frameworks', 'Policies & standards']], ['Response & assurance', ['Action plans', 'Incidents', 'Issues & findings', 'Audits & reviews']]]),
      ),
      interface: stack(
        scene(IMG.dvRiskMap, ['See where the danger is.', 'The risk map places all 248 sample risks by how likely and how serious they are. Clicking a square lists the risks inside it.']),
        scenes(
          scene(IMG.dvRiskRegister, ['Find any risk quickly.', 'The register shows owner, score, trend and status in one table, with saved views and filters.']),
          scene(IMG.dvRiskScore, ['Score it step by step.', 'Five short steps compare the risk before and after controls, so the final score can be explained.']),
        ),
        scene(IMG.dvRiskPhones, ['Check it on the go.', 'On a phone, leaders can read the summary and each person can see and update their own actions.']),
      ),
      system: prototype(`<p>Built with React, TypeScript and Tailwind CSS using custom enterprise design tokens, with shared components for badges, breadcrumbs, buttons and status states.</p>`),
      outcomes: stack(expected(`<p>If validated: faster executive reviews, clearer ownership of actions, and a visible link between control work and reduced exposure.</p>`), pending('Validation and next steps.')),
    },
  },
  {
    slug: 'inventoryos', collection: 'concept', layout: 'split',
    title: 'InventoryOS', subtitle: 'Inventory Management Platform', status: 'Self-initiated prototype',
    summary: 'One place for a business to know what it has in stock, where it is and what to buy next.',
    facts: [['Type', 'Self-initiated prototype'], ['Model', 'B2B SaaS'], ['Platform', 'Responsive web app'], ['Users', '6 personas'], ['Status', 'Not a shipped product']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvInv, screen: IMG.invDash },
    live: { url: 'https://inventoryos-saas-system.vercel.app/', label: 'Open the app (sign-in)' },
    chapters: {
      overview: prototype(`<p>InventoryOS is a web app for businesses that buy, store and sell products. It connects products, warehouses, purchases and sales, so when goods arrive or leave, the stock numbers change everywhere.</p><h3>What I did</h3>${list([
        '<strong>Planned the product.</strong> The problems, six types of user and the main tasks, written up in a product blueprint.',
        '<strong>Designed the structure.</strong> 11 areas and 53 pages, from the product list to stock reports.',
        '<strong>Designed the daily work.</strong> Receive goods, move stock, pick and pack orders, and reorder in time.',
        '<strong>Made it work.</strong> A working prototype for desktop, tablet and phone, with accounts and roles.',
      ])}`),
      problem: brief(`<p>The concept brief starts from problems businesses commonly face:</p>${list(['Inaccurate inventory records, overstocking and unexpected shortages.', 'Difficulty tracking products across warehouses.', 'Manual stock adjustments and reporting.', 'Disconnected purchasing and sales workflows.', 'Poor traceability of inventory movements.'])}`),
      users: stack(brief(`<p>Six personas, each with a different need from the same data:</p>`), personas([['Business Owner', 'Visibility, profitability and approvals.'], ['Inventory Manager', 'Accurate records, adjustments and transfers.'], ['Warehouse Manager', 'Receiving, picking, packing and counts.'], ['Purchasing Manager', 'Purchase orders, suppliers and reorders.'], ['Sales Executive', 'Availability, reservations and order status.'], ['Accountant', 'Valuation and auditable transactions.']])),
      architecture: stack(prototype(`<p>The working prototype covers these workflows:</p>`), ia([['Stock', ['Products & variants', 'On hand · available · reserved · incoming', 'Adjustments & approvals', 'Transfers & counts']], ['Orders', ['Purchases & receiving', 'Sales & reservations', 'Picking, packing & dispatch', 'Returns']], ['Places & people', ['Warehouses & bins', 'Suppliers & customers']], ['Control', ['Reports & exports', 'Roles & approvals', 'Audit trail']]])),
      interface: stack(
        scene(IMG.dvInvStock,
          ['Know what you can really sell.', 'Each product shows what is on the shelf, what is reserved for orders and what is still on the way.'],
          ['See every warehouse.', 'Three sample locations, each with its own products, units and manager.']),
        scenes(
          scene(IMG.dvInvBuy, ['Buy and receive.', 'When a delivery arrives, one button records it, even if only part of the order came.']),
          scene(IMG.dvInvCodes, ['Scan and label.', 'Find a product with a barcode scanner, or print its label.']),
        ),
        scene(IMG.dvInvPhones, ['Take it to the warehouse floor.', 'The same dashboard, products, warehouses and orders on a phone.']),
      ),
      outcomes: stack(expected(`<p>If validated: fewer stock discrepancies and stockouts, and purchasing decisions based on reorder suggestions rather than guesswork.</p>`), pending('Validation and next steps.')),
    },
  },
  {
    slug: 'studysprint', collection: 'concept', layout: 'centered',
    title: 'StudySprint', subtitle: 'iOS Study Planner', status: 'Self-initiated concept',
    summary: 'A study planner for students with several exams close together. It builds the plan from exam dates and real free hours, then moves it when life gets in the way.',
    facts: [['Type', 'Self-initiated concept'], ['Platform', 'iOS'], ['Scope', '27 screens · 7 flows'], ['Data', 'Fictional'], ['Status', 'Not a shipped product']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvSs, screen: IMG.ssScreens },
    chapters: {
      overview: prototype(`<p>StudySprint answers one question: what should I study right now? The student adds their exams and free hours, and the app plans every session. When a session is missed, it suggests a new time instead of marking a failure.</p><h3>What I did</h3>${list([
        '<strong>Researched the problem.</strong> Desk research, app review mining and a competitive audit, guided by four research questions.',
        '<strong>Planned the structure.</strong> A one-time setup, then four tabs: Today, Plan, Exams and Progress.',
        '<strong>Designed the full journey.</strong> 27 screens, from first launch to the morning of the exam and the plan after it.',
        '<strong>Set the visual direction.</strong> Paper, ink and one signal colour, so it feels like a good notebook and not a dashboard.',
      ])}`),
      users: stack(
        assumption(`<p>The design follows Maya, a proto-persona built from desk research and app reviews. She is 20, studies chemistry, has four exams close together and works part-time in a café. She wants to pass all four without cramming. Student interviews are planned to test her.</p>`),
        brief(`<p>Her exam season today, before StudySprint:</p>`),
        flow(['Exam dates announced', 'Makes a plan by hand', 'Juggles three apps', 'Misses a session', 'Crams the last week']),
      ),
      problem: brief(`<p>Calendars and to-do apps store tasks, but leave the hardest decision to the student: what to study today, and for how long. Four themes came out of the research:</p>${list([
        '<strong>Planning feels like work.</strong> So the app asks only for exams and free time.',
        '<strong>Everything feels urgent.</strong> So each session is weighted by exam date and workload.',
        '<strong>Plans break on day two.</strong> So moving a session is quick and never shown as failure.',
        '<strong>Progress is invisible.</strong> So it shows chapters covered and readiness, not just hours.',
      ])}`),
      strategy: prototype(`<p>Four decisions shape the app:</p>${list([
        '<strong>Lead with the next action.</strong> An early version opened on the full list of sessions. Now one session and one button come first.',
        '<strong>Readiness, not hours.</strong> Progress shows chapters covered and projects the pace to exam day.',
        '<strong>Move it, don’t mark it missed.</strong> A missed session gets a dashed outline and a suggested time.',
        '<strong>Value before the account.</strong> Sign-up can be skipped. The account only saves the plan.',
      ])}`),
      architecture: stack(
        prototype(`<p>Setup runs once. After that everything lives in four tabs, and the focus session opens on top so the student never loses their place.</p>`),
        ia([['Today', ['Next session', 'Day progress', 'Schedule', 'Focus session']], ['Plan', ['Week grid', 'Missed sessions', 'Reschedule']], ['Exams', ['Exam list', 'Exam detail', 'Catch up']], ['Progress', ['Hours this week', 'Readiness by exam']]]),
      ),
      interface: stack(
        scene(IMG.dvSsSetup, ['Three questions build the plan.', 'Add the exams, mark the hours that are really free, and the whole term is planned.']),
        scenes(
          scene(IMG.dvSsMove, ['Move it, don’t mark it missed.', 'The app suggests the best new time, explains why, and says what else changes.']),
          scene(IMG.dvSsFocus, ['One big number, nothing else.', 'The focus timer goes dark and quiet. Afterwards, the student logs what they covered.']),
        ),
        scenes(
          scene(IMG.dvSsReady, ['Am I ready?', 'Every exam shows how ready the student is, and Progress is honest about any gap.']),
          scene(IMG.dvSsRecall, ['Try first, then check.', 'Answer from memory, compare with your own notes, and the next review is scheduled.']),
        ),
        scene(IMG.dvSsCatchup,
          ['Fall behind, catch up.', 'Pick a way to make up lost time and see the new week before accepting it.'],
          ['Ready for exam day.', 'A short checklist and a last look in the morning. After the exam, its hours go to the ones still ahead.']),
      ),
      system: prototype(`<p>Thin lines replace cards, and type does most of the work. Newsreader sets headlines, times and numbers, and Geist sets the interface. Each subject has its own colour. The signal red is kept for what is next, or what needs the student now.</p>`),
      outcomes: stack(
        proposal(`<p>The next step is remote usability testing of the Figma prototype with 5–6 students in exam season. These are targets, not results:</p>${list(['Set up a plan for three exams in under 3 minutes, without help.', 'Start the next session within 10 seconds of opening the app.', 'At least 90% task success and a System Usability Scale score of 75 or more.'])}`),
        assumption(`<p>The riskiest assumption is that students will follow a plan they didn’t build. If they wouldn’t use it the next day, the concept fails.</p>`),
      ),
    },
  },
  {
    slug: 'homecue', collection: 'concept', layout: 'centered',
    title: 'HomeCue', subtitle: 'iOS Home Care App', status: 'Self-initiated concept',
    summary: 'A care manual for your home that remembers for you: what needs doing, when it is due and how to do it.',
    facts: [['Type', 'Self-initiated concept'], ['Platform', 'iPhone, with a web link for guests'], ['Scope', '38 screens · 17 component sets'], ['Data', 'Fictional'], ['Status', 'Not a shipped product']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvHc, screen: IMG.hcScreens },
    chapters: {
      overview: prototype(`<p>HomeCue keeps track of everything a home needs, from filters and boiler services to alarm tests and bills. It builds the schedule from what is in the home, so nobody has to know that a filter lasts 90 days.</p><h3>What I did</h3>${list([
        '<strong>Framed the problem.</strong> Separated the evidence from the assumptions, and planned the research to test them.',
        '<strong>Designed the full journey.</strong> 38 screens, from setting up a home to handling a water leak.',
        '<strong>Built the design system.</strong> 17 component sets in Figma, with rules for colour, type and spacing.',
        '<strong>Checked accessibility.</strong> Calculated colour contrast, found pairs that failed and adjusted the colours.',
      ])}`),
      problem: stack(
        brief(`<p>People forget recurring home upkeep until something breaks or a late fee arrives. Calendars and reminder apps don’t solve this, because they only schedule what someone already knows to add.</p>`),
        assumption(`<p>No households have been interviewed yet. Four ideas still need testing:</p>${list([
          'People will scan a receipt or label instead of typing product details.',
          'Households want to share by role, such as bills to one person and safety to everyone.',
          'The emergency card will be opened in a crisis.',
          'Bills give people a weekly reason to open the app.',
        ])}`),
      ),
      strategy: prototype(`<p>Four rules guide every screen:</p>${list([
        '<strong>Know before you’re asked.</strong> The schedule comes from what is in the home, not from the user’s memory.',
        '<strong>Count from when it’s done.</strong> Each repeat restarts on the day the job happened, so a late job never breaks the schedule.',
        '<strong>Show the how, not just the when.</strong> Each task carries its steps, part sizes and photos.',
        '<strong>Calm until it matters.</strong> Red is saved for what is due or overdue.',
      ])}`),
      architecture: stack(
        prototype(`<p>Routine jobs live in four tabs. Adding things and the emergency card open on top of any tab.</p>`),
        ia([['Today', ['Week strip', 'Next job', 'Overdue', 'This week']], ['Calendar', ['Month', 'Agenda', 'Day detail']], ['Home', ['Floor plan', 'Items by room', 'Service history']], ['Bills', ['Monthly total', '6-month trend', 'Coming up']], ['On top', ['Add by scan or paste', 'Emergency card', 'Settings & roles']]]),
      ),
      exploration: prototype(`<p>The first version was a flat list of dates, honest but hard to scan. The redesign changed two things:</p>${list([
        '<strong>Today</strong> became one clear job at a time, with a coloured card and two choices: do it or move it.',
        '<strong>Home</strong> became a floor plan, because the design assumes people think about their home by room and not by category.',
      ])}`),
      interface: stack(
        scene(IMG.dvHcSetup, ['Set up the home, not the tasks.', 'Choose the type of home, tick what is in it, and a year of jobs is planned.']),
        scenes(
          scene(IMG.dvHcHow, ['Show me how.', 'A short guide walks through each job. Once it is done, the next date is set from that day.']),
          scene(IMG.dvHcHome, ['See the house by room.', 'Pins show where jobs are waiting. Each appliance keeps its photo, costs and service history.']),
        ),
        scene(IMG.dvHcAdd,
          ['Scan it or paste it.', 'A receipt sets the warranty and care dates. A booking text becomes an appointment.'],
          ['More than the boiler.', 'The same rhythm works for dentist visits and medicine doses.']),
        scene(IMG.dvHcCard,
          ['For the night something breaks.', 'Photograph the stopcock, fuse box, gas valve and boiler once. In a crisis, the steps are ready.'],
          ['Share it with a sitter.', 'A guest opens a web link, with no app needed. The link ends on a set date.']),
      ),
      system: prototype(`<p>A warm paper background keeps the app calm. Newsreader brings warmth to titles and big numbers, and Geist handles everything read quickly. Each kind of job has its own colour, but status is always written in words too. Tap targets are at least 44 points.</p>`),
      outcomes: stack(
        prototype(`<p>HomeCue is a complete concept with four clickable prototype flows. Nothing has been measured with real households yet.</p>`),
        proposal(`<p>Next steps are interviews with six households, both owners and renters, and a four-week diary study. After that come guides for gas leaks and power cuts.</p>`),
      ),
    },
  },
  {
    slug: 'finflow', collection: 'concept', layout: 'centered',
    title: 'FinFlow', subtitle: 'Cash Planning for Small Businesses', status: 'Self-initiated Concept',
    summary: 'See a cash problem three weeks early, then drag it away.',
    facts: [['Type', 'Self-initiated concept'], ['Focus', 'Financial visibility'], ['Platform', 'Desktop, with phone alerts'], ['Status', 'Designed screens, not shipped']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvFf, screen: IMG.scrFf },
    chapters: {
      overview: brief(`<p>FinFlow shows the next six weeks of cash as one line. Move an invoice or a bill to another week, and the line bends to show what happens.</p>`),
      problem: assumption(`<p>Owners of small businesses often learn about cash problems late, because the numbers sit in several tools and are reviewed monthly.</p>`),
      users: assumption(`<p>Primary user: the owner of a small business with no finance team.</p>`),
      strategy: brief(list(['<strong>One number at a time.</strong> The headline is always the lowest point ahead.', '<strong>Keep the old line.</strong> A dashed line shows what changed with each move.', '<strong>End with an action.</strong> The plan becomes two messages, not a report.'])),
      interface: stack(
        scenes(scene(IMG.dvFfDip, ['Spot the dip.', 'One line shows the next six weeks and where cash falls short.']), scene(IMG.dvFfSafe, ['Bend the line.', 'Move an invoice or a bill and see the result at once.'])),
        scene(IMG.dvFfSend, ['Turn it into action.', 'The plan becomes two messages, ready to check and send.']),
        figure(IMG.ffFlow, 'The short flow, from a warning to a plan.'),
      ),
      outcomes: expected(`<p>Intended benefit: earlier warning of cash problems. Sample data for a fictional studio. Not tested with business owners and no measured results.</p>`),
    },
  },
  {
    slug: 'b2b-supply', collection: 'concept', layout: 'dark',
    title: 'B2B Supply', subtitle: 'Ordering for Small Shops', status: 'Self-initiated Concept',
    summary: 'The shelf is the order form: pull a product up to full and the order writes itself.',
    facts: [['Type', 'Self-initiated concept'], ['Focus', 'Ordering and delivery'], ['Platform', 'Phone for shops, desktop for distributors'], ['Status', 'Designed screens, not shipped']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvB2, screen: IMG.scrB2 },
    chapters: {
      overview: brief(`<p>A shop owner sees their own shelf on the phone and fills up what is low. The distributor sees the order take up space in the van, and the shop pays for what arrived.</p>`),
      problem: assumption(`<p>Many shops still order by phone calls, messages and paper, so orders are hard to track and payments are hard to match.</p>`),
      users: assumption(`<p>A small shop owner who reorders weekly, and the distributor who packs the van.</p>`),
      strategy: brief(list(['<strong>Start from the shelf.</strong> Low products look empty, so there is no list to search.', '<strong>Keep the total in view.</strong> The price follows every pack.', '<strong>Offer buttons too.</strong> Plus and minus do the same job as pulling.'])),
      interface: stack(
        scene(IMG.dvB2Van, ['Load the van.', 'The distributor sees each order take up real space.']),
        scene(IMG.dvB2Phones, ['Pull to fill.', 'Packs stack up, and the total follows.'], ['Pay for what arrived.', 'One bottle short, and the bill corrects itself.']),
        figure(IMG.b2Flow, 'The short flow, from low shelf to paid delivery.'),
      ),
      outcomes: expected(`<p>Intended benefit: fewer missed orders and clearer payments. Sample data for a fictional shop. Not tested with shops and no measured results.</p>`),
    },
  },

  {
    slug: 'orbyt', collection: 'concept', layout: 'index',
    title: 'ORBYT', subtitle: 'Electronics E-commerce Website', status: 'Self-initiated concept',
    summary: 'A storefront concept for a global consumer-electronics brand, built around local pricing, clear specs and confident product storytelling.',
    facts: [['Type', 'Self-initiated concept'], ['Platform', 'Web storefront'], ['Categories', 'Audio, phones, laptops, wearables, cameras, gaming'], ['Data', 'Fictional products'], ['Status', 'Not a shipped product']],
    cover: { type: 'device', image: IMG.dvOrbyt, screen: IMG.orbytHome },
    screensFirst: true,
    live: { url: 'https://uixsaiham.github.io/orbyt-ecommerce-website-design/', label: 'View live prototype' },
    chapters: {
      overview: prototype(`<p>ORBYT is a concept storefront for a fictional electronics brand selling across six categories. The homepage launches a flagship product, the Halo One headphones, then moves into categories, new arrivals, bestsellers and a trade-in offer.</p>`),
      problem: assumption(`<p>International shoppers hesitate when they can’t see the final price, delivery cost or return terms up front, and electronics buyers want key specs before they open a product page.</p>`),
      strategy: prototype(`<p>Three decisions shape the storefront:</p>${list(['<strong>Local by default.</strong> A country and currency switch sits in the top bar, prices show in several currencies, and duties, free express shipping and 30-day returns are stated before any product.', '<strong>Specs as headlines.</strong> The hero leads with four numbers (60h battery, −32 dB ANC, 250 g, LDAC) and every product card carries a one-line spec summary.', '<strong>Decide from the grid.</strong> Product cards offer Compare and Quick add, with ratings, discounts and stock urgency, so shoppers can act without opening each page.'])}`),
      architecture: stack(prototype(`<p>The prototype covers the whole purchase, not only the homepage:</p>`), flow(['Discover', 'Compare', 'Check the bag', 'Pay', 'Track the order'])),
      interface: stack(
        scenes(scene(IMG.dvObCompare, ['Compare first.', 'Up to four products side by side, with the differences highlighted.']), scene(IMG.dvObProduct, ['The price is the price.', 'Duties and tax are included next to the amount, before anything goes in the bag.'])),
        scene(IMG.dvObCheckout, ['The same total three times.', 'Bag, shipping and payment all show €510.30, so nothing changes at the last step.']),
        scene(IMG.dvObTrack, ['Know where it is.', 'The first thing on the page is when it arrives. The map and the steps follow.']),
      ),
      outcomes: expected(`<p>If validated: fewer abandoned carts from surprise costs, and faster comparison between products.</p>`),
    },
  },

  /* ===================== C · MOBILE ===================== */
  {
    slug: 'beyond-transactions', collection: 'mobile', layout: 'dark',
    title: 'Beyond Transactions', subtitle: 'Mobile Payment UX Case Study', status: 'Independent concept',
    summary: 'An easier way to find, save and manage the people you pay in bKash, without slowing down the payment.',
    facts: [['Type', 'Independent UX concept'], ['Product', 'bKash mobile app'], ['Role', 'UI/UX & Product Designer'], ['Tools', 'Figma, FigJam'], ['Status', 'Designed, not tested yet']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvBt, screen: IMG.dvBt },
    chapters: {
      overview: prototype(`<p>People often pay the same family, friends and shops. bKash already lets them send money again and save favourites, called Priyo. This concept connects those features around the person being paid, so saving someone takes one tap at the moment it makes sense.</p><h3>What I did</h3>${list([
        '<strong>Studied the live app.</strong> I mapped where history, QR payments and Priyo sit today, and what happens when a limit is reached.',
        '<strong>Set five rules.</strong> The most important one: never interrupt the payment.',
        '<strong>Mapped five journeys.</strong> Add from history, pay by QR, cash out by QR, handle a full list and save to contacts.',
        '<strong>Designed the screens.</strong> Every state is covered, including errors, limits and undo.',
        '<strong>Made a small design system.</strong> Colours, type, components and button states.',
      ])}`),
      context: fact(`<p>These limits come from bKash and shaped the design:</p>${list([
        '<strong>5 Priyo Numbers</strong> for each account, used for sending money.',
        '<strong>2 new Priyo Agents</strong> in a calendar month, used for cashing out.',
        '<strong>The monthly limit appears late.</strong> The app explains it only after someone tries to add another agent, and closing the message is the only action.',
      ])}`),
      problem: assumption(`<p>Four problems I expect people to have. They come from exploring the product, not from user research:</p>${list([
        '<strong>Actions are spread out.</strong> Statements, Send Money and My bKash each hold a part of the same task.',
        '<strong>Priyo is easy to miss.</strong> Nothing suggests it during a payment.',
        '<strong>A full list is a dead end.</strong> It is not clear what to do next.',
        '<strong>Is this the right person?</strong> People need to be sure before they save or pay.',
      ])}`),
      strategy: proposal(`<p>Five principles guided every screen:</p>${list([
        '<strong>In context.</strong> Show an action where it is useful.',
        '<strong>Open about limits.</strong> Explain the rule and the reason before someone tries.',
        '<strong>The user decides.</strong> Nothing is saved or replaced automatically.',
        '<strong>Consistent.</strong> Pink always means a Priyo Number and blue always means a Priyo Agent.',
        '<strong>Payment first.</strong> Proceed works exactly as it does today.',
      ])}`),
      architecture: stack(
        prototype(`<p>Paying by QR keeps the same steps. Saving the person is optional, before or after paying:</p>`),
        flow(['Scan QR', 'Check who it is', 'Send Money', 'Proceed & PIN', 'Success']),
        prototype(`<p>When all five slots are full, the app shows a way forward:</p>`),
        flow(['Add to Priyo', 'Limit reached', 'Choose who to replace', 'Confirm the change', 'List updated']),
      ),
      interface: stack(
        scene(IMG.dvBtPay, ['Pay first, save in one tap.', 'Scan, check the name and pay. “Add to Priyo” is one optional tap, with Undo if it was a mistake.']),
        scenes(
          scene(IMG.dvBtCheck, ['Know who you are paying.', 'The card people already check now says if this is a first payment to that number.']),
          scene(IMG.dvBtFull, ['A limit with a next step.', 'When the list is full, people see who is on it and choose. Nothing changes until they confirm.']),
        ),
        scene(IMG.dvBtHistory, ['Start from the person.', 'Frequent people come first in the history. From there you can send again, save or copy the number.']),
      ),
      system: prototype(`<p>A calmer version of the familiar bKash pink, made for this concept and not taken from official specifications. White text on pink reaches a 4.61:1 contrast ratio, main touch targets are at least 44 points, and every status uses an icon and a word as well as a colour.</p>`),
      outcomes: stack(
        expected(`<p>If testing confirms it: people find a familiar person faster, understand their Priyo limits and make informed choices when the list is full. These are intentions, not measured results.</p>`),
        proposal(`<p>The next step is a usability test with five tasks:</p>${list(['Find someone you paid before and add them to Priyo.', 'Scan a person’s QR code and understand the suggestion.', 'Scan an agent’s QR code and see that Priyo Agent is separate.', 'Manage a full Priyo list.', 'Ignore a suggestion and finish the payment.'])}`),
      ),
    },
  },
  {
    slug: 'go-home-and-earn', collection: 'mobile', layout: 'split',
    title: 'Go Home & Earn', subtitle: 'Driver App UX Case Study', status: 'Independent concept',
    summary: 'A driver app feature that finds rides on the way home, so the last trip of the day can earn too.',
    facts: [['Type', 'Independent UX case study'], ['Platform', 'Driver mobile app'], ['Role', 'Product Designer'], ['Place', 'Dhaka, Bangladesh'], ['Status', 'Not tested with drivers yet']],
    screensFirst: true,
    cover: { type: 'device', image: IMG.dvGh, screen: IMG.dvGh },
    chapters: {
      overview: prototype(`<p>A driver finishes work in Gulshan and lives in Mohammadpur. A ride request arrives, but it goes to Mirpur, away from home. Accept it and get home late, or reject it and earn nothing? Go Home &amp; Earn looks for rides that fit the way home.</p><h3>What I did</h3>${list([
        '<strong>Found the real decision.</strong> Not “which ride pays more?” but “does this ride fit my way home?”',
        '<strong>Compared three layouts.</strong> Fare first, map first and decision first. I chose decision first.',
        '<strong>Designed the key screens.</strong> Set the destination, see a match and read why it was suggested.',
        '<strong>Planned the testing.</strong> What to measure, with whom and in which order.',
      ])}`),
      users: stack(assumption(`<p>I designed for one example driver. He is a starting point based on a scenario, not on interviews:</p>`), personas([['Rahim, 29', 'Rides a motorcycle after office hours. He wants extra income and to be home on time.']])),
      problem: assumption(`<p>A request shows the fare, the pickup and the drop-off. The driver must work out alone how much time it adds and whether it goes the right way. A wrong guess costs time, and saying no costs money.</p>`),
      strategy: proposal(`<p>Five principles for every decision:</p>${list([
        '<strong>Keep home in view.</strong> The destination stays visible all the time.',
        '<strong>Show the cost.</strong> Added minutes sit next to the fare.',
        '<strong>The driver decides.</strong> The app suggests, and the driver sets the limits.',
        '<strong>Explain the match.</strong> Say why this ride fits.',
        '<strong>Think about the whole journey.</strong> Getting home matters, not only the next trip.',
      ])}`),
      architecture: stack(prototype(`<p>The driver describes the journey first, then judges the ride:</p>`), flow(['Set destination', 'Set flexibility', 'Get a fitting ride', 'Check the added time', 'Accept or skip', 'Head home'])),
      exploration: prototype(`<p>I sketched three versions of the same request:</p>${list([
        '<strong>Fare first.</strong> The money is clear, but not whether the ride fits.',
        '<strong>Map first.</strong> The route is clear, but time and money come second.',
        '<strong>Decision first, my choice.</strong> It opens with “Good match for your journey”, then shows the fare and the added minutes.',
      ])}`),
      interface: stack(
        scene(IMG.dvGhSteps,
          ['Say where home is.', 'Pick a destination, an arrival time and how flexible you are.'],
          ['See the trade-off.', '৳320 more for about 8 extra minutes, on one screen.'],
          ['Know why.', 'Four short reasons explain the match. The driver still decides.']),
      ),
      outcomes: stack(
        expected(`<p>If testing confirms it: drivers decide faster, understand each suggestion and earn on trips they would make anyway. All fares, times and routes here are examples.</p>`),
        proposal(`<p>How I would test it:</p>${list(['<strong>Usability test</strong> with 5 to 8 drivers.', '<strong>Prototype test</strong> against today’s request screen, measuring time and understanding.', '<strong>Small pilot</strong> comparing journeys home with and without the feature.', '<strong>Improve</strong> the matching and what happens when no ride fits.'])}`),
      ),
    },
  },
  {
    slug: 'jobify', collection: 'mobile', layout: 'split',
    title: 'Jobify', subtitle: 'Job-Finding Mobile Application', status: 'Case Study',
    summary: 'A job-finding mobile app — a UX case study. The screens are a new self-initiated concept with sample data.',
    facts: [['Type', 'UX case study'], ['Platform', 'Mobile'], ['Role', NI], ['Timeline', NI], ['Status', NI]],
    screensFirst: true,
    titles: { interface: 'My new concept', strategy: 'Problems and solutions' },
    cover: { type: 'device', image: IMG.dvJb, screen: IMG.scrJb },
    chapters: {
      interface: stack(proposal(`<p>Start with what makes a job worth it: pay, travel and evenings. Then apply with three short answers and know when to expect a reply.</p>`), scenes(scene(IMG.dvJbSearch, ['Limits before listings.', 'Three limits cut the list to jobs that are worth opening.']), scene(IMG.dvJbApply, ['Apply by talking.', 'See what you already have, then answer three questions out loud or in writing.'])), scene(IMG.dvJbAnswer, ['Know when you’ll hear.', 'Every application shows who read it and the date an answer is due.'], ['Silence is not the end.', 'If nobody replies, the app asks once and suggests two similar jobs.']), figure(IMG.jbFlow, 'The short flow, from what matters to an answer.')),
      strategy: stack(assumption(`<p>Problems the concept starts from. Not tested with job seekers:</p>`), solve([['Long lists hide the things that decide it, such as travel and evenings.', 'Ask for three limits first and show them on every job.'], ['One missing skill puts people off applying.', 'Show what they already have, and what the employer will teach.'], ['Writing a CV and letter on a phone is slow.', 'Three questions, answered by voice or by typing.'], ['Applications disappear without an answer.', 'Give a reply date, chase once, then help them move on.']])),
      outcomes: expected(`<p>Intended benefit: fewer wasted applications and less waiting without news. No measured results.</p>`),

      overview: stack(fact(`<p>Jobify is a job-finding mobile app, presented as a UX case study.</p>`), pending('Case study overview.', ['Problem, users and your process.'])),
      architecture: flow(['Set three limits', 'See jobs that pass', 'Check the fit', 'Give three answers', 'Get a reply date']),
    },
  },
  {
    slug: 'stylii', collection: 'mobile', layout: 'centered',
    title: 'Stylii', subtitle: 'Digital Salon Experience', status: 'Case Study',
    summary: 'A digital salon experience — a UX case study. The screens are a new self-initiated concept with sample data.',
    facts: [['Type', 'UX case study'], ['Platform', NI], ['Role', NI], ['Timeline', NI], ['Status', NI]],
    screensFirst: true,
    titles: { interface: 'My new concept', strategy: 'Problems and solutions' },
    cover: { type: 'device', image: IMG.dvSt, screen: IMG.scrSt },
    chapters: {
      interface: stack(proposal(`<p>Choose the look you want to walk out with. The visit builds itself as blocks of time, and only gaps long enough for it are offered.</p>`), scene(IMG.dvStBuild, ['Blocks of time, one price.', 'Each service adds its real length and cost, so the total holds no surprises.'], ['Only times that work.', 'A visit of 1 hour 45 is never offered a one-hour gap.']), scene(IMG.dvStDay, ['One total.', 'The price from the start is the price at the salon.'], ['Leave on time.', 'The app says when to go.'], ['Late? Know at home.', 'Four ways to handle a delay, before setting off.']), figure(IMG.stFlow, 'The short flow, from a look to the chair.')),
      strategy: stack(assumption(`<p>Problems the concept starts from. Not tested with salons or their clients:</p>`), solve([['Service lists use salon words that clients don’t know.', 'Start from pictures of the result.'], ['The final price and time are only clear at the till.', 'Add both up while the visit is being built.'], ['Bookings overrun because the slot was too short.', 'Offer only gaps that fit the whole visit.'], ['Clients wait in the salon when a stylist runs late.', 'Tell them at home and offer real choices.']])),
      outcomes: expected(`<p>Intended benefit: fewer price surprises, fewer overruns and less waiting. No measured results.</p>`),

      overview: stack(fact(`<p>Stylii is a digital salon experience, presented as a UX case study.</p>`), pending('Case study overview.', ['Problem, users and your process.'])),
      architecture: flow(['Pick a look', 'Build the visit', 'Choose a gap', 'Book it', 'Arrive on time']),
    },
  },
];

/* ---------- Listing data (homepage cards, /work filters, case-study summary) -----
   kind:   shipped  = live product or professional client work
           concept  = self-initiated concept with a working prototype
           explore  = self-initiated product exploration (no interfaces yet)
           study    = UX case study (origin not documented yet)
   label:  the badge shown on cards.
   org:    company for client work; stage for concepts and case studies.
   mobile: true only where the platform is documented as mobile.
   areas:  problem-area filters on /work (keys of AREAS).
   open:   the opening summary on each case study. Only verified values:
           a missing field is left out, never guessed. A value can be
           [text, 'assumption'] to carry its evidence label.
   ------------------------------------------------------------------------- */
export const AREAS = {
  crm: 'CRM',
  finance: 'Finance',
  education: 'Education',
  operations: 'Operations',
  fundraising: 'Fundraising',
};

const LIVE = 'Live product.';
const NOT_SHIPPED = 'Self-initiated, not client work';

/* Page colours: [background, text]. The first six match the homepage rooms. */
export const COLORS = {
  'bhe-crm': ['#c6dbf7', '#0c2145'],
  'bhe-scholarship': ['#ff8426', '#2a0f00'],
  'bhe-ambassador': ['#211f63', '#ffffff'],
  'exzell-it': ['#b9ee8c', '#06290f'],
  commerceos: ['#2a45df', '#ffffff'],
  orbyt: ['#0e0e10', '#ffffff'],
  'beyond-transactions': ['#d60f64', '#ffffff'],
  ukmc: ['#123f63', '#ffffff'],
  skraggle: ['#f9b3cd', '#3a0a20'],
  'bhe-dashboards': ['#a5dfe6', '#05303a'],
  websocify: ['#6533d6', '#ffffff'],
  'al-afrah': ['#efe0bd', '#2a1d05'],
  diti: ['#b0122e', '#ffffff'],
  smanager: ['#0c6353', '#ffffff'],
  flagship: ['#ddd3ff', '#22114f'],
  dependopolis: ['#432a70', '#ffffff'],
  riskos: ['#b5e6d3', '#06332a'],
  inventoryos: ['#ffd158', '#332400'],
  studysprint: ['#e2492d', '#170703'],
  homecue: ['#8b4a79', '#ffffff'],
  finflow: ['#0a4a38', '#ffffff'],
  'b2b-supply': ['#ec7146', '#2a0b00'],
  'go-home-and-earn': ['#17573a', '#ffffff'],
  jobify: ['#9ad2ff', '#04274a'],
  stylii: ['#ffc6b2', '#401306'],
};

/* The name shown on the site where a project's title alone (e.g. BHE UNI) is not enough. */
export const NAMES = {
  'bhe-crm': 'BHE UNI CRM',
  'bhe-scholarship': 'Scholarship Platform',
  'bhe-ambassador': 'Ambassador Portal',
  'bhe-dashboards': 'Agent and student dashboards',
};

/* A figure that opens the page in place of a screenshot. Verified numbers only. */
export const HERO_STAT = { 'bhe-scholarship': ['30%', 'fewer students dropping off'] };

export const LISTING = {
  'bhe-crm': {
    kind: 'shipped', label: 'Live project', org: 'BHE UNI', tags: ['SaaS', 'CRM', 'EdTech', 'Web'], areas: ['crm', 'education', 'operations'],
    open: { role: 'UI/UX Designer · Product Designer', team: 'In-house at BHE UNI', timeline: 'Sep 2023 — Present', challenge: 'Manage every student lead from first contact to enrolment, across admissions staff, counsellors and agent partners.', outcome: LIVE },
  },
  'bhe-scholarship': {
    kind: 'shipped', label: 'Live project, with my new concept screens', org: 'BHE UNI', tags: ['EdTech', 'Platform', 'UX redesign'], areas: ['education'],
    open: { role: 'UI/UX Designer · Product Designer', team: 'In-house at BHE UNI', timeline: 'Sep 2023 — Present', challenge: 'Applicants were dropping off before completing their scholarship application.', outcome: '30% reduction in user drop-off after the redesign.' },
  },
  'websocify': {
    kind: 'shipped', label: 'Live project, with my new concept screens', org: 'Emblaze', tags: ['SaaS', 'Social media'], areas: [],
    open: { team: 'Designed for Emblaze', outcome: LIVE },
  },
  'ukmc': {
    kind: 'shipped', label: 'Live project, with my new concept screens', org: 'UK Management College', tags: ['EdTech', 'Website', 'Management system'], areas: ['education', 'operations'],
    open: { team: 'Designed for UK Management College', outcome: LIVE },
  },
  'skraggle': {
    kind: 'shipped', label: 'Live project, with my new concept screens', org: 'Big Gorilla Apps', tags: ['SaaS', 'Fundraising', 'Nonprofit'], areas: ['fundraising'],
    open: { role: 'Junior UI/UX Designer', team: 'Big Gorilla Apps · London, UK (remote)', outcome: LIVE },
  },
  'bhe-ambassador': {
    kind: 'shipped', label: 'Live project', org: 'BHE UNI', tags: ['EdTech', 'Referral programme', 'Web'], areas: ['education', 'crm'],
    open: { role: 'UI/UX Designer · Product Designer', team: 'In-house at BHE UNI', challenge: 'Get people to refer friends while making sure every introduction is consent-first and pressure-free.', outcome: LIVE },
  },
  'exzell-it': {
    kind: 'shipped', label: 'Client project', org: 'Exzell IT · Germany', tags: ['Website', 'Design system', 'B2B services'], areas: [],
    open: { team: 'Client: Exzell IT, Germany', challenge: ['Present six separate technology services as one partner a growing business can rely on at every stage.', 'assumption'] },
  },
  'al-afrah': {
    kind: 'website', label: 'Website design', org: 'Al Afrah Limited', tags: ['Website', 'Real estate', 'Next.js'], areas: [],
    open: { team: 'For Al Afrah Limited', challenge: ['People looking for a shop or office need to compare buildings, know the cost and arrange a visit, often from a phone.', 'assumption'], outcome: 'Working website for desktop, tablet and phone, with sample content. No measured results yet.' },
  },
  'diti': {
    kind: 'website', label: 'Website design', org: 'Dhaka Institute of Technology & Innovation', tags: ['Website', 'Education', 'Next.js'], areas: ['education'],
    open: { timeline: 'Dec 2026', challenge: ['Families comparing UK degrees need to understand an unfamiliar route, and its full cost, before they feel ready to ask.', 'assumption'], outcome: 'Working website for desktop, tablet and phone. Not launched yet, no measured results.' },
  },
  'bhe-dashboards': {
    kind: 'shipped', label: 'Live project, with my new concept screens', org: 'BHE UNI', tags: ['EdTech', 'Dashboard UI'], areas: ['crm', 'education'],
    open: { role: 'UI/UX Designer · Product Designer', team: 'In-house at BHE UNI', challenge: 'Give agent partners and students a clear view of their applications.', outcome: LIVE },
  },
  'smanager': {
    kind: 'shipped', label: 'Live project', org: 'Sheba.xyz', tags: ['Mobile app', 'Payments', 'Home services', 'Shopping'], areas: ['operations', 'finance'], mobile: true,
    open: { role: 'Product Designer', team: 'Designed for Sheba.xyz', challenge: ['Booking a home service takes many decisions, so each step has to be clear and the order easy to follow.', 'assumption'], outcome: LIVE },
  },
  'flagship': {
    kind: 'shipped', label: 'Professional work, with my new concept screens', org: 'Flagship · California, US', tags: ['Accessibility', 'Responsive'], areas: [],
    open: { role: 'UI/UX Designer', team: 'Remote, with a California-based team', timeline: 'Oct 2023 — Jan 2024', challenge: 'Make product experiences more accessible and responsive.' },
  },
  'dependopolis': {
    kind: 'shipped', label: 'Professional work, with my new concept screens', org: 'Dependopolis · London, UK', tags: ['Web', 'Mobile apps', 'Platforms'], areas: [], mobile: true,
    open: { role: 'UI/UX Designer', team: 'Remote, for a London consultancy', timeline: 'Nov 2022 — Aug 2023' },
  },
  'commerceos': {
    kind: 'concept', label: 'Self-initiated Concept', org: 'Prototype · 74 screens', tags: ['E-commerce ERP', 'Operations', 'Finance'], areas: ['operations', 'finance'],
    open: { team: NOT_SHIPPED, challenge: ['Stock, orders and money live in separate tools, so problems surface late.', 'assumption'], outcome: 'Prototype with 11 modules and 74 screens. Not shipped, no measured results.' },
  },
  'riskos': {
    kind: 'concept', label: 'Self-initiated Concept', org: 'Prototype', tags: ['SaaS', 'Risk', 'Dashboard'], areas: ['operations'],
    open: { team: NOT_SHIPPED, challenge: ['Risk evidence is spread across teams and tools, so leaders can’t see where to act.', 'assumption'], outcome: 'Working prototype for desktop and phone, with fictional data. Not shipped, no measured results.' },
  },
  'inventoryos': {
    kind: 'concept', label: 'Self-initiated Concept', org: 'Prototype', tags: ['B2B SaaS', 'Inventory'], areas: ['operations'],
    open: { team: NOT_SHIPPED, challenge: 'Inaccurate stock records, disconnected purchasing and sales, and poor traceability of inventory movements.', outcome: 'Working prototype with 11 areas and 53 pages, using sample data. Not shipped, no measured results.' },
  },
  'studysprint': {
    kind: 'concept', label: 'Self-initiated Concept', org: 'Figma design · 27 screens', tags: ['iOS app', 'Study planner', 'EdTech'], areas: ['education'], mobile: true,
    open: { role: 'Product design', team: NOT_SHIPPED, timeline: '2026', challenge: ['When every exam feels urgent, students struggle to decide what to study today, and one missed session can break the whole plan.', 'assumption'], outcome: 'Complete iOS design with 27 screens, using sample data. Not shipped or tested with students yet.' },
  },
  'homecue': {
    kind: 'concept', label: 'Self-initiated Concept', org: 'Figma design · 38 screens', tags: ['iOS app', 'Home care', 'Design system'], areas: [], mobile: true,
    open: { role: 'Product design, UX, UI and design system', team: NOT_SHIPPED, timeline: '2026', challenge: 'People forget recurring home upkeep until something breaks or a late fee arrives.', outcome: 'Complete iOS concept with 38 screens and four prototype flows, using sample data. Not shipped or tested with households yet.' },
  },
  'finflow': {
    kind: 'concept', label: 'Self-initiated Concept', org: '6 designed screens', tags: ['FinTech', 'Dashboard'], areas: ['finance'],
    open: { team: NOT_SHIPPED, challenge: ['Business owners learn about cash problems late.', 'assumption'], outcome: 'One short flow in six designed screens, with sample data. Not shipped or tested yet.' },
  },
  'b2b-supply': {
    kind: 'concept', label: 'Self-initiated Concept', org: '6 designed screens', tags: ['B2B', 'Supply chain'], areas: ['operations'],
    open: { team: NOT_SHIPPED, challenge: ['Orders and payments run on calls, messages and paper, so they are hard to track.', 'assumption'], outcome: 'One short flow in six designed screens, with sample data. Not shipped or tested yet.' },
  },
  'orbyt': {
    kind: 'concept', label: 'Self-initiated Concept', org: 'Live prototype · 9 screens', tags: ['E-commerce', 'Electronics', 'Storefront'], areas: [],
    open: { team: NOT_SHIPPED, challenge: ['International shoppers hesitate when price, duties and returns aren’t clear up front.', 'assumption'], outcome: 'Live prototype with fictional products. Not shipped, no measured results.' },
  },
  'beyond-transactions': {
    kind: 'concept', label: 'UX case study', org: 'Independent concept', tags: ['FinTech', 'Mobile app', 'Payments'], areas: ['finance'], mobile: true,
    open: { team: 'Independent concept, not made for or with bKash', challenge: ['Saving and managing the people you pay happens in several places, and limits appear only after you reach them.', 'assumption'], outcome: 'Full set of designed screens with sample data. Not tested or shipped, no measured results.' },
  },
  'go-home-and-earn': {
    kind: 'concept', label: 'UX case study', org: 'Independent concept', tags: ['Mobility', 'Mobile app', 'Drivers'], areas: [], mobile: true,
    open: { team: 'Independent concept, not client work', challenge: ['Drivers can’t easily tell if a ride fits their way home, so they risk a long detour or lose the income.', 'assumption'], outcome: 'Interactive screens with example rides. Not tested with drivers yet, no measured results.' },
  },
  'jobify': {
    kind: 'study', label: 'UX case study', org: 'New concept screens', tags: ['Mobile', 'Job search'], areas: [], mobile: true,
    open: { challenge: ['Job seekers can’t see early if a job fits their life, and often never hear back.', 'assumption'], outcome: 'One short flow in six designed screens, with sample data. Not shipped or tested yet.' },
  },
  'stylii': {
    kind: 'study', label: 'UX case study', org: 'New concept screens', tags: ['Salon booking'], areas: [],
    open: { challenge: ['Clients don’t know the real price or length of a salon visit until it’s over.', 'assumption'], outcome: 'One short flow in six designed screens, with sample data. Not shipped or tested yet.' },
  },
};
