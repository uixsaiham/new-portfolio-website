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
  phone, phoneSlot, devices, pipeline, flow, ia, personas, stat, list, stack, NI,
} from '../scripts/components.mjs';

/* ---------- Shared image records ---------------------------------------- */
const IMG = {
  crmDashboard: { src: 'assets/images/bhe-crm-dashboard.webp', src1200: 'assets/images/bhe-crm-dashboard-1200.webp', w: 2400, h: 1650, alt: 'BHE UNI CRM admin dashboard with summary figures and priority lists for leads, deadlines and blocked applications (sample data).' },
  crmLaptop: { src: 'assets/images/bhe-crm-dashboard-laptop-4x.webp', src1200: 'assets/images/bhe-crm-dashboard-laptop-4x-1200.webp', w: 2400, h: 1500, alt: 'BHE UNI CRM dashboard with applications trend, lead conversion funnel, intake pipeline and branch performance.' },
  cosDashboard: { src: 'assets/images/concepts/commerceos-dashboard.webp', src1200: 'assets/images/concepts/commerceos-dashboard-1200.webp', w: 2400, h: 1500, alt: 'CommerceOS dashboard with sales KPIs, a sales overview chart and a “Needs attention” queue sorted by urgency (fictional data).' },
  cosInventory: { src: 'assets/images/concepts/commerceos-inventory.webp', src1200: 'assets/images/concepts/commerceos-inventory-1200.webp', w: 2400, h: 1500, alt: 'CommerceOS inventory overview with stock value, days of cover, a “Needs a decision” panel and stock by warehouse (fictional data).' },
  cosFinance: { src: 'assets/images/concepts/commerceos-finance.webp', src1200: 'assets/images/concepts/commerceos-finance-1200.webp', w: 2400, h: 1500, alt: 'CommerceOS finance overview with net sales, profit and loss breakdown and finance tasks needing attention (fictional data).' },
  cosFulfillment: { src: 'assets/images/concepts/commerceos-fulfillment.webp', src1200: 'assets/images/concepts/commerceos-fulfillment-1200.webp', w: 2400, h: 1500, alt: 'CommerceOS fulfilment overview (fictional data).' },
  cosMobile: { src: 'assets/images/concepts/commerceos-mobile-inventory.webp', w: 780, h: 1688, alt: 'CommerceOS inventory overview on a phone.' },
  riskExec: { src: 'assets/images/concepts/riskos-executive.webp', src1200: 'assets/images/concepts/riskos-executive-1200.webp', w: 2400, h: 1800, alt: 'RiskOS executive risk dashboard with a written posture summary, KPI cards, severity distribution and inherent versus residual exposure (fictional data).' },
  riskFull: { src: 'assets/images/concepts/riskos-executive-full.webp', w: 1600, h: 1801, alt: 'Full RiskOS executive dashboard including exposure trend, severity breakdown and 5×5 risk matrix (fictional data).' },
  crmApplications: { src: 'assets/images/bhe-crm-applications.webp', src1200: 'assets/images/bhe-crm-applications-1200.webp', w: 2400, h: 1500, alt: 'BHE UNI CRM Applications list with tabs for direct, agent and affiliate applications, filters and application status (sample data).' },
  crmAgents: { src: 'assets/images/bhe-crm-agents.webp', src1200: 'assets/images/bhe-crm-agents-1200.webp', w: 2400, h: 1500, alt: 'BHE UNI CRM Agents screen with partner agents, commission tiers, applications sent, agreement renewals and status (sample data).' },
  ambHome: { src: 'assets/images/bhe-ambassador-home.webp', src1200: 'assets/images/bhe-ambassador-home-1200.webp', w: 2400, h: 1500, alt: 'BHE UNI Ambassador Portal homepage: “Help someone take their next step”, with the £500 reward and Become an Ambassador call to action.' },
  ambMobile: { src: 'assets/images/bhe-ambassador-mobile.webp', w: 780, h: 1688, alt: 'BHE UNI Ambassador Portal homepage on a phone.' },
  exzHome: { src: 'assets/images/exzell-home.webp', src1200: 'assets/images/exzell-home-1200.webp', w: 2400, h: 1500, alt: 'Exzell IT homepage redesign: “From your first laptop to a live dashboard”, with a service carousel and the Exzell IT wordmark.' },
  exzMobile: { src: 'assets/images/exzell-mobile.webp', w: 780, h: 1688, alt: 'Exzell IT homepage redesign on a phone.' },
  exzSystem: { src: 'assets/images/exzell-design-system.webp', src1200: 'assets/images/exzell-design-system-1200.webp', w: 2400, h: 1500, alt: 'Exzell IT design system page showing the colour palette: accent, paper, brand, brand strong and brand soft.' },
  cosOrders: { src: 'assets/images/concepts/commerceos-orders.webp', src1200: 'assets/images/concepts/commerceos-orders-1200.webp', w: 2400, h: 1500, alt: 'CommerceOS Orders screen with order status totals, a “Needs attention” row and a filterable orders table (fictional data).' },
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
    cover: { type: 'collage', main: IMG.crmLaptop, inset: IMG.crmDashboard },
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
    summary: 'A referral portal where ambassadors introduce friends to free UK study guidance and earn a reward for each eligible enrolment.',
    facts: [['Role', 'UI/UX Designer · Product Designer'], ['Company', 'BHE UNI (in-house)'], ['Platform', 'Responsive web'], ['Type', 'Live Project']],
    cover: { type: 'devices', desktop: IMG.ambHome, mobile: IMG.ambMobile },
    live: { url: 'https://affiliate-frontend-main.vercel.app/', label: 'View the portal' },
    chapters: {
      overview: fact(`<p>The Ambassador Portal is BHE UNI’s referral programme. Ambassadors introduce friends to free, impartial UK study guidance and earn £500 for each eligible enrolment, paid in two £250 instalments.</p>`),
      users: fact(`<p>Two audiences share one page: the ambassador, who wants to know what they earn and when, and the friend they introduce, who needs to trust that the guidance is free and pressure-free.</p>`),
      strategy: fact(`<p>Trust is designed in before the reward. “Free to join”, “GDPR compliant” and “Consent first” sit directly under the hero, friends are only added “with their permission, always on their terms”, and the reward terms spell out when each instalment is paid and what it depends on.</p>`),
      architecture: stack(
        fact(`<p>The programme is explained in three steps:</p>`),
        flow(['Introduce a friend', 'An advisor guides them', 'Get rewarded']),
        fact(`<p>Recognition grows with introductions, across four levels:</p>`),
        ia([['Bronze · 10', ['Digital certificate', 'Bronze badge', 'Training access']], ['Silver · 25', ['Silver certificate', 'Branded hoodie', 'Priority support']], ['Gold · 50', ['Gold certificate', 'Social media feature', 'VIP event invites']], ['Platinum · 100', ['Excellence award', 'Hall of Fame', 'Annual awards evening']]]),
        fact(`<p>Referrals continue inside the BHE UNI CRM, which has dedicated Affiliate Leads, Affiliate Applications and My Ambassadors views.</p>`),
      ),
      interface: devices(IMG.ambHome, IMG.ambMobile, 'Portal homepage · desktop and phone'),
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
    summary: 'A bilingual website redesign for Exzell IT, a German technology partner offering web, IT, data and AI services, built on its own design system.',
    facts: [['Client', 'Exzell IT · Germany'], ['Platform', 'Responsive website · EN / DE'], ['Scope', 'Website + design system'], ['Type', 'Client Project']],
    cover: { type: 'devices', desktop: IMG.exzHome, mobile: IMG.exzMobile },
    live: { url: 'https://uixsaiham.github.io/exzell-it-website-redesign/', label: 'View the redesign' },
    chapters: {
      overview: fact(`<p>A redesign of the Exzell IT website. Exzell IT is a Germany-based technology partner covering web development, UI/UX design, IT &amp; WLAN, business intelligence, predictive AI and intelligent automation. The redesign presents all six services as one connected offer: “From your first laptop to a live dashboard. One partner, the whole way.”</p>`),
      strategy: fact(`<p>The page leads with the customer’s problems before the services: an outdated website, network outages, slow IT support and competitors who look more professional, each linked to the service that solves it. A four-step growth journey (get set up, go live, stay connected, scale smart) then shows which service fits at which stage.</p>`),
      architecture: stack(
        fact(`<p>Homepage structure, in order:</p>`),
        ia([['Lead', ['Hero & discovery call', 'Problems we solve']], ['Offer', ['Six services', 'About · rooted in Germany', 'Growth journey']], ['Proof', ['The Exzell difference', 'Client testimonials']], ['Engage', ['Insights & AI news', 'Contact form']]]),
      ),
      interface: devices(IMG.exzHome, IMG.exzMobile, 'Homepage · desktop and phone'),
      system: stack(
        fact(`<p>The redesign ships with a documented design system (“Foundation v1”) covering colour, typography, buttons, surfaces and forms. The same components are used on the homepage. Green carries emphasis and navy carries structure, with a strong green reserved for accessible text and button labels.</p>`),
        figure(IMG.exzSystem, 'Design system · colour foundations'),
      ),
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
    summary: 'One operating system for multi-store retail, wholesale, warehouse logistics and accounting.',
    facts: [['Type', 'Self-initiated prototype'], ['Scope', '11 modules · 74 screens'], ['Platform', 'Web · desktop, tablet, mobile'], ['Data', 'Fictional'], ['Status', 'Not a shipped product']],
    cover: { type: 'devices', desktop: IMG.cosDashboard, mobile: IMG.cosMobile },
    live: { url: 'https://uixsaiham.github.io/ecommerceOS-ERP-system/dashboard-preview/Main.dc.html', label: 'View live prototype' },
    chapters: {
      overview: prototype(`<p>CommerceOS is a modular ERP concept for a business that sells through several storefronts and a wholesale channel, ships from multiple warehouses and needs one view of its finances. The prototype covers 11 integrated modules across 74 screens.</p>`),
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
        devices(IMG.cosInventory, IMG.cosMobile, 'Inventory overview · desktop and phone'),
        `<div class="two">${figure(IMG.cosFinance, 'Finance overview')}${figure(IMG.cosFulfillment, 'Fulfilment overview')}</div>`,
        figure(IMG.cosOrders, 'Orders · status totals and a “Needs attention” row'),
      ),
      system: prototype(`<p>The prototype has its own design system: a 20px grid rhythm aligning headers, toolbars and tables; tabular numerals for financial figures and stock levels; a high-contrast semantic palette for success, warning, danger and info states; and three responsive tiers (desktop, a 768–1279px tablet workstation with an icon rail, and a mobile off-canvas drawer).</p>`),
      outcomes: stack(expected(`<p>If validated, the intended benefits are fewer late or missed actions, a single trusted stock figure across channels, and less manual reconciliation between operations and finance.</p>`), pending('Validation.', ['Any usability testing or feedback on the prototype.', 'What you would change next.'])),
    },
  },
  {
    slug: 'riskos', collection: 'concept', layout: 'dark',
    title: 'RiskOS', subtitle: 'Enterprise Risk Management Platform', status: 'Self-initiated prototype',
    summary: 'A platform for risk, compliance and audit teams to identify, assess, mitigate and monitor enterprise risk.',
    facts: [['Type', 'Self-initiated prototype'], ['Users', 'Risk, compliance & audit'], ['Platform', 'Web · SaaS'], ['Data', 'Fictional'], ['Status', 'Not a shipped product']],
    cover: { type: 'image', image: IMG.riskExec },
    live: { url: 'https://uixsaiham.github.io/RiskOS-ERM-system-Design/', label: 'View live prototype' },
    chapters: {
      overview: prototype(`<p>RiskOS is an enterprise risk management concept for risk managers, compliance officers and operational leaders to identify, evaluate, mitigate and monitor risk exposure.</p>`),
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
      interface: figure(IMG.riskFull, 'Executive risk dashboard · full view'),
      system: prototype(`<p>Built with React, TypeScript and Tailwind CSS using custom enterprise design tokens, with shared components for badges, breadcrumbs, buttons and status states.</p>`),
      outcomes: stack(expected(`<p>If validated: faster executive reviews, clearer ownership of actions, and a visible link between control work and reduced exposure.</p>`), pending('Validation and next steps.')),
    },
  },
  {
    slug: 'inventoryos', collection: 'concept', layout: 'split',
    title: 'InventoryOS', subtitle: 'Inventory Management Platform', status: 'Self-initiated prototype',
    summary: 'Stock, warehouses, purchasing and sales in one system, with an audit trail behind every movement.',
    facts: [['Type', 'Self-initiated prototype'], ['Model', 'B2B SaaS'], ['Platform', 'Responsive web app'], ['Users', '6 personas'], ['Status', 'Not a shipped product']],
    cover: { type: 'slot', label: 'InventoryOS', size: 'Cover · 1600×2000', aspect: 'aspect-[4/5]' },
    live: { url: 'https://inventoryos-saas-system.vercel.app/', label: 'View live prototype' },
    chapters: {
      overview: brief(`<p>InventoryOS is an inventory management system that brings products, stock levels, warehouses, suppliers, purchasing, sales orders and inventory movements into one place.</p>`),
      problem: brief(`<p>The concept brief starts from problems businesses commonly face:</p>${list(['Inaccurate inventory records, overstocking and unexpected shortages.', 'Difficulty tracking products across warehouses.', 'Manual stock adjustments and reporting.', 'Disconnected purchasing and sales workflows.', 'Poor traceability of inventory movements.'])}`),
      users: stack(brief(`<p>Six personas, each with a different need from the same data:</p>`), personas([['Business Owner', 'Visibility, profitability and approvals.'], ['Inventory Manager', 'Accurate records, adjustments and transfers.'], ['Warehouse Manager', 'Receiving, picking, packing and counts.'], ['Purchasing Manager', 'Purchase orders, suppliers and reorders.'], ['Sales Executive', 'Availability, reservations and order status.'], ['Accountant', 'Valuation and auditable transactions.']])),
      architecture: stack(prototype(`<p>The working prototype covers these workflows:</p>`), ia([['Stock', ['Products & variants', 'On hand · available · reserved · incoming', 'Adjustments & approvals', 'Transfers & counts']], ['Orders', ['Purchases & receiving', 'Sales & reservations', 'Picking, packing & dispatch', 'Returns']], ['Places & people', ['Warehouses & bins', 'Suppliers & customers']], ['Control', ['Reports & exports', 'Roles & approvals', 'Audit trail']]])),
      interface: pending('Interface screenshots.', ['Dashboard, stock and order screens from the running prototype.', 'A mobile or tablet state.']),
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
    cover: { type: 'image', image: IMG.orbytHome },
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
    open: { team: NOT_SHIPPED, challenge: ['Risk evidence is spread across teams and tools, so leaders can’t see where to act.', 'assumption'], outcome: 'Prototype with fictional data. Not shipped, no measured results.' },
  },
  'inventoryos': {
    kind: 'concept', label: 'Self-initiated Concept', org: 'Prototype', tags: ['B2B SaaS', 'Inventory'], areas: ['operations'],
    open: { team: NOT_SHIPPED, challenge: 'Inaccurate stock records, disconnected purchasing and sales, and poor traceability of inventory movements.', outcome: 'Working prototype. Not shipped, no measured results.' },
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
