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
  phone, phoneSlot, devices, scene, scenes, pipeline, flow, ia, personas, stat, list, stack, NI,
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
  dvOrbyt: { src: 'assets/images/devices/orbyt-hero.webp', src1200: 'assets/images/devices/orbyt-hero-1200.webp', w: 2400, h: 1500, alt: 'ORBYT storefront on a laptop.' },
  dvAlf: { src: 'assets/images/devices/alafrah-hero.webp', src1200: 'assets/images/devices/alafrah-hero-1200.webp', w: 2400, h: 1400, alt: 'Al Afrah website on a laptop, a tablet and a phone (sample content).' },
  dvAlfBuild: { src: 'assets/images/devices/alafrah-building.webp', src1200: 'assets/images/devices/alafrah-building-1200.webp', w: 2400, h: 1500, alt: 'Al Afrah property search on one tablet and a building page on another (sample content).' },
  dvAlfCost: { src: 'assets/images/devices/alafrah-cost.webp', src1200: 'assets/images/devices/alafrah-cost-1200.webp', w: 1800, h: 1300, alt: 'Al Afrah monthly payment calculator on a monitor (sample content).' },
  dvAlfVisit: { src: 'assets/images/devices/alafrah-visit.webp', src1200: 'assets/images/devices/alafrah-visit-1200.webp', w: 1800, h: 1300, alt: 'Al Afrah “Book a visit” form on a monitor.' },
  dvAlfPhones: { src: 'assets/images/devices/alafrah-phones.webp', src1200: 'assets/images/devices/alafrah-phones-1200.webp', w: 2400, h: 1060, alt: 'Four Al Afrah phone screens: homepage, property list, building page and payment calculator (sample content).' },
  alfHome: { src: 'assets/images/alafrah-home.webp', src1200: 'assets/images/alafrah-home-1200.webp', w: 2400, h: 1500, alt: 'Al Afrah homepage: “Spaces built for commerce to thrive.” over a curved glass office tower.' },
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
  orbytHome: { src: 'assets/images/concepts/orbyt-home.webp', src1200: 'assets/images/concepts/orbyt-home-1200.webp', w: 2400, h: 1500, alt: 'ORBYT electronics store homepage with the Halo One headphones hero, local pricing and key specs.' },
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
    summary: 'Redesigning the experience of a scholarship application platform used by students applying to study abroad.',
    facts: [['Role', 'UI/UX Designer · Product Designer'], ['Company', 'BHE UNI (in-house)'], ['Timeline', 'Sep 2023 — Present'], ['Platform', NI], ['Result', '30% less user drop-off']],
    cover: { type: 'slot', label: 'Scholarship platform', size: 'Cover · 2400×1200' },
    chapters: {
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
    summary: 'Dashboard interfaces for agent partners and students to follow applications.',
    facts: [['Role', 'UI/UX Designer · Product Designer'], ['Company', 'BHE UNI (in-house)'], ['Timeline', NI], ['Platform', NI], ['Type', 'Live Project']],
    cover: { type: 'slot', label: 'Agent & Student', size: 'Cover · 2400×1050' },
    chapters: {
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
    summary: 'Social media management software designed for Emblaze.',
    facts: [['Role', NI], ['Client', 'Emblaze'], ['Timeline', NI], ['Platform', NI], ['Type', 'Live Project']],
    cover: { type: 'slot', label: 'Websocify', size: 'Cover · 1600×2000', aspect: 'aspect-[4/5]' },
    chapters: { overview: stack(fact(`<p>Websocify is social media management software, designed for Emblaze.</p>`), pending('Project overview.', ['What Websocify does and who uses it.', 'Your role and contribution.'])) },
  },
  {
    slug: 'ukmc', collection: 'professional', layout: 'centered',
    title: 'UK Management College', subtitle: 'Website & Digital System', status: 'Live Project',
    summary: 'The public website and full management system for UK Management College (UKMC).',
    facts: [['Role', NI], ['Client', 'UK Management College'], ['Timeline', NI], ['Platform', 'Website · Management system'], ['Type', 'Live Project']],
    cover: { type: 'slot', label: 'UKMC', size: 'Cover · 2400×1050' },
    chapters: { overview: stack(fact(`<p>The public website and full management system for UK Management College (UKMC).</p>`), pending('Project overview.', ['What the management system covers.', 'Your role and contribution.'])) },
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
    slug: 'skraggle', collection: 'professional', layout: 'dark',
    title: 'Skraggle', subtitle: 'Fundraising Platform', status: 'Live Project',
    summary: 'Fundraising software for nonprofits, designed at Big Gorilla Apps.',
    facts: [['Role', 'Junior UI/UX Designer'], ['Company', 'Big Gorilla Apps'], ['Timeline', NI], ['Platform', NI], ['Type', 'Live Project']],
    cover: { type: 'slot', label: 'Skraggle', size: 'Cover · 2400×1200' },
    chapters: { overview: stack(fact(`<p>Skraggle is fundraising software for nonprofits. I worked on it as a Junior UI/UX Designer at Big Gorilla Apps (London, UK · remote). In that role I delivered wireframes, prototypes and pixel-ready UI using reusable design systems.</p>`), pending('Which parts of Skraggle you designed.')) },
  },
  {
    slug: 'smanager', collection: 'professional', layout: 'split',
    title: 'sManager', subtitle: 'Management Apps for Sheba.xyz', status: 'Live Project',
    summary: 'Management apps for Sheba.xyz.',
    facts: [['Role', NI], ['Client', 'Sheba.xyz'], ['Timeline', NI], ['Platform', NI], ['Type', 'Live Project']],
    cover: { type: 'slot', label: 'sManager', size: 'Cover · 1600×2000', aspect: 'aspect-[4/5]' },
    chapters: { overview: stack(fact(`<p>sManager is a set of management apps for Sheba.xyz.</p>`), pending('Project overview.', ['What sManager does and who uses it.', 'Your role and contribution.'])) },
  },
  {
    slug: 'flagship', collection: 'professional', layout: 'split',
    title: 'Flagship', subtitle: 'Accessible, responsive product experiences', status: 'Professional Work',
    summary: 'Remote UI/UX work for a California-based team, focused on accessibility and responsive design.',
    facts: [['Role', 'UI/UX Designer'], ['Company', 'Flagship · California, US'], ['Timeline', 'Oct 2023 — Jan 2024'], ['Setup', 'Remote'], ['Type', 'Professional Work']],
    cover: { type: 'slot', label: 'Flagship', size: 'Cover · 1600×2000', aspect: 'aspect-[4/5]' },
    chapters: {
      overview: fact(`<p>As a UI/UX Designer at Flagship I improved product experiences through accessibility-focused, responsive design, and conducted usability assessments on advanced prototypes.</p>`),
      strategy: pending('Accessibility decisions.', ['Standards you worked to (e.g. WCAG level).', 'Before and after examples.']),
    },
  },
  {
    slug: 'dependopolis', collection: 'professional', layout: 'centered',
    title: 'Dependopolis', subtitle: 'Websites, mobile apps & digital platforms', status: 'Professional Work',
    summary: 'Remote UI/UX work for a London consultancy across websites, mobile apps and digital platforms.',
    facts: [['Role', 'UI/UX Designer'], ['Company', 'Dependopolis Consulting Ltd · London'], ['Timeline', 'Nov 2022 — Aug 2023'], ['Setup', 'Remote'], ['Type', 'Professional Work']],
    cover: { type: 'slot', label: 'Dependopolis', size: 'Cover · 2400×1050' },
    chapters: {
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
    slug: 'finflow', collection: 'concept', layout: 'centered',
    title: 'FinFlow', subtitle: 'Business FinTech Dashboard', status: 'Concept · in exploration',
    summary: 'A financial visibility dashboard for small and mid-sized businesses.',
    facts: [['Type', 'Self-initiated concept'], ['Focus', 'Financial visibility'], ['Platform', NI], ['Stage', 'Exploration'], ['Status', 'No interfaces yet']],
    cover: { type: 'slot', label: 'FinFlow', size: 'Cover · 2400×1050' },
    chapters: {
      overview: proposal(`<p>Draft direction for review: a dashboard that gives a business owner a clear picture of cash, receivables and payables, and what needs attention this week.</p>`),
      problem: assumption(`<p>Owners of small and mid-sized businesses often learn about cash problems late, because the numbers sit in bank portals, invoicing tools and accounting software that are reviewed monthly.</p>`),
      users: assumption(`<p>Primary user: a business owner or finance lead without a dedicated finance team.</p>`),
      architecture: proposal(`<p>Possible core views: cash position and runway, receivables ageing, upcoming payables, and a weekly “needs attention” list.</p>`),
      interface: pending('FinFlow interfaces.', ['Add designs when the concept is explored.']),
      outcomes: expected(`<p>Intended benefit: earlier warning of cash-flow problems. Not designed or validated yet.</p>`),
    },
  },
  {
    slug: 'b2b-supply', collection: 'concept', layout: 'dark',
    title: 'B2B Supply', subtitle: 'Supply & Distribution Platform', status: 'Exploration',
    summary: 'A potential platform connecting distributors with the retailers they supply.',
    facts: [['Type', 'Self-initiated exploration'], ['Focus', 'B2B ordering & distribution'], ['Platform', NI], ['Stage', 'Problem framing'], ['Status', 'No interfaces yet']],
    cover: { type: 'slot', label: 'B2B Supply', size: 'Cover · 2400×1200' },
    chapters: {
      overview: proposal(`<p>Draft direction for review: an ordering and distribution platform where retailers reorder from distributors, and distributors plan deliveries and track payments.</p>`),
      problem: assumption(`<p>Many distributor–retailer relationships still run on phone calls, messaging apps and paper invoices, which makes orders hard to track and payments hard to reconcile.</p>`),
      users: assumption(`<p>Distributor sales and operations staff, delivery teams, and retail store owners placing orders.</p>`),
      architecture: stack(proposal(`<p>A first version of the core workflow:</p>`), flow(['Retailer reorders', 'Distributor confirms', 'Route planned', 'Delivered', 'Payment reconciled'])),
      interface: pending('Interfaces.', ['Add designs when the exploration moves forward.']),
      outcomes: expected(`<p>Intended benefit: fewer missed or duplicated orders and clearer payment status. Not designed or validated yet.</p>`),
    },
  },

  {
    slug: 'orbyt', collection: 'concept', layout: 'index',
    title: 'ORBYT', subtitle: 'Electronics E-commerce Website', status: 'Self-initiated concept',
    summary: 'A storefront concept for a global consumer-electronics brand, built around local pricing, clear specs and confident product storytelling.',
    facts: [['Type', 'Self-initiated concept'], ['Platform', 'Web storefront'], ['Categories', 'Audio, phones, laptops, wearables, cameras, gaming'], ['Data', 'Fictional products'], ['Status', 'Not a shipped product']],
    cover: { type: 'device', image: IMG.dvOrbyt, screen: IMG.orbytHome },
    live: { url: 'https://uixsaiham.github.io/orbyt-ecommerce-website-design/', label: 'View live prototype' },
    chapters: {
      overview: prototype(`<p>ORBYT is a concept storefront for a fictional electronics brand selling across six categories. The homepage launches a flagship product, the Halo One headphones, then moves into categories, new arrivals, bestsellers and a trade-in offer.</p>`),
      problem: assumption(`<p>International shoppers hesitate when they can’t see the final price, delivery cost or return terms up front, and electronics buyers want key specs before they open a product page.</p>`),
      strategy: prototype(`<p>Three decisions shape the storefront:</p>${list(['<strong>Local by default.</strong> A country and currency switch sits in the top bar, prices show in several currencies, and duties, free express shipping and 30-day returns are stated before any product.', '<strong>Specs as headlines.</strong> The hero leads with four numbers (60h battery, −32 dB ANC, 250 g, LDAC) and every product card carries a one-line spec summary.', '<strong>Decide from the grid.</strong> Product cards offer Compare and Quick add, with ratings, discounts and stock urgency, so shoppers can act without opening each page.'])}`),
      interface: figure(IMG.orbytHome, 'Homepage hero · Halo One launch'),
      outcomes: expected(`<p>If validated: fewer abandoned carts from surprise costs, and faster comparison between products.</p>`),
    },
  },

  /* ===================== C · MOBILE ===================== */
  {
    slug: 'jobify', collection: 'mobile', layout: 'split',
    title: 'Jobify', subtitle: 'Job-Finding Mobile Application', status: 'Case Study',
    summary: 'A job-finding mobile app — a UX case study.',
    facts: [['Type', 'UX case study'], ['Platform', 'Mobile'], ['Role', NI], ['Timeline', NI], ['Status', NI]],
    cover: { type: 'phones', labels: ['Search', 'Job detail', 'Apply'] },
    chapters: {
      overview: stack(fact(`<p>Jobify is a job-finding mobile app, presented as a UX case study.</p>`), pending('Case study overview.', ['Problem, users and your process.'])),
      architecture: pending('User journey.', ['From search to application, with key screens.']),
      interface: pending('Key screens and interaction patterns.', ['Mobile-first decisions you made.']),
    },
  },
  {
    slug: 'stylii', collection: 'mobile', layout: 'centered',
    title: 'Stylii', subtitle: 'Digital Salon Experience', status: 'Case Study',
    summary: 'A digital salon experience — a UX case study.',
    facts: [['Type', 'UX case study'], ['Platform', NI], ['Role', NI], ['Timeline', NI], ['Status', NI]],
    cover: { type: 'phones', labels: ['Discover', 'Book', 'Confirm'] },
    chapters: {
      overview: stack(fact(`<p>Stylii is a digital salon experience, presented as a UX case study.</p>`), pending('Case study overview.', ['Problem, users and your process.'])),
      architecture: pending('Booking journey.', ['Key steps and screens.']),
      interface: pending('Key screens and interaction patterns.'),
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
  ukmc: ['#123f63', '#ffffff'],
  skraggle: ['#f9b3cd', '#3a0a20'],
  'bhe-dashboards': ['#a5dfe6', '#05303a'],
  websocify: ['#6533d6', '#ffffff'],
  'al-afrah': ['#efe0bd', '#2a1d05'],
  smanager: ['#0c6353', '#ffffff'],
  flagship: ['#ddd3ff', '#22114f'],
  dependopolis: ['#432a70', '#ffffff'],
  riskos: ['#b5e6d3', '#06332a'],
  inventoryos: ['#ffd158', '#332400'],
  finflow: ['#0a4a38', '#ffffff'],
  'b2b-supply': ['#ec7146', '#2a0b00'],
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
    kind: 'shipped', label: 'Live project', org: 'BHE UNI', tags: ['EdTech', 'Platform', 'UX redesign'], areas: ['education'],
    open: { role: 'UI/UX Designer · Product Designer', team: 'In-house at BHE UNI', timeline: 'Sep 2023 — Present', challenge: 'Applicants were dropping off before completing their scholarship application.', outcome: '30% reduction in user drop-off after the redesign.' },
  },
  'websocify': {
    kind: 'shipped', label: 'Live project', org: 'Emblaze', tags: ['SaaS', 'Social media'], areas: [],
    open: { team: 'Designed for Emblaze', outcome: LIVE },
  },
  'ukmc': {
    kind: 'shipped', label: 'Live project', org: 'UK Management College', tags: ['EdTech', 'Website', 'Management system'], areas: ['education', 'operations'],
    open: { team: 'Designed for UK Management College', outcome: LIVE },
  },
  'skraggle': {
    kind: 'shipped', label: 'Live project', org: 'Big Gorilla Apps', tags: ['SaaS', 'Fundraising', 'Nonprofit'], areas: ['fundraising'],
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
  'bhe-dashboards': {
    kind: 'shipped', label: 'Live project', org: 'BHE UNI', tags: ['EdTech', 'Dashboard UI'], areas: ['crm', 'education'],
    open: { role: 'UI/UX Designer · Product Designer', team: 'In-house at BHE UNI', challenge: 'Give agent partners and students a clear view of their applications.', outcome: LIVE },
  },
  'smanager': {
    kind: 'shipped', label: 'Live project', org: 'Sheba.xyz', tags: ['Management apps'], areas: ['operations'],
    open: { team: 'Designed for Sheba.xyz', outcome: LIVE },
  },
  'flagship': {
    kind: 'shipped', label: 'Professional work', org: 'Flagship · California, US', tags: ['Accessibility', 'Responsive'], areas: [],
    open: { role: 'UI/UX Designer', team: 'Remote, with a California-based team', timeline: 'Oct 2023 — Jan 2024', challenge: 'Make product experiences more accessible and responsive.' },
  },
  'dependopolis': {
    kind: 'shipped', label: 'Professional work', org: 'Dependopolis · London, UK', tags: ['Web', 'Mobile apps', 'Platforms'], areas: [], mobile: true,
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
  'finflow': {
    kind: 'explore', label: 'Product Exploration', org: 'In exploration', tags: ['FinTech', 'Dashboard'], areas: ['finance'],
    open: { team: NOT_SHIPPED, challenge: ['Business owners learn about cash problems late.', 'assumption'], outcome: 'Exploration stage. No interfaces yet.' },
  },
  'b2b-supply': {
    kind: 'explore', label: 'Product Exploration', org: 'Problem framing', tags: ['B2B', 'Supply chain'], areas: ['operations'],
    open: { team: NOT_SHIPPED, challenge: ['Orders and payments run on calls, messages and paper, so they are hard to track.', 'assumption'], outcome: 'Problem framing. No interfaces yet.' },
  },
  'orbyt': {
    kind: 'concept', label: 'Self-initiated Concept', org: 'Live prototype', tags: ['E-commerce', 'Electronics', 'Storefront'], areas: [],
    open: { team: NOT_SHIPPED, challenge: ['International shoppers hesitate when price, duties and returns aren’t clear up front.', 'assumption'], outcome: 'Live prototype with fictional products. Not shipped, no measured results.' },
  },
  'jobify': {
    kind: 'study', label: 'UX case study', org: 'Case study', tags: ['Mobile', 'Job search'], areas: [], mobile: true,
    open: {},
  },
  'stylii': {
    kind: 'study', label: 'UX case study', org: 'Case study', tags: ['Salon booking'], areas: [],
    open: {},
  },
};
