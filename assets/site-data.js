/*
 * Structured portfolio content for italha.com — edit here to update the page,
 * then run `node scripts/prerender.js` to write the content into index.html.
 * (This file is a build input only; the browser does not load it.)
 *
 * Accuracy rules for this file:
 *  - Every project carries an explicit `status` so production work, implemented-but-not-deployed
 *    work, proposed architecture, and R&D are never blended together.
 *  - The Zoho CRM vendor sync is ONE-WAY (Zoho CRM → WordPress). No CRM write-back, webhooks,
 *    or scheduled jobs exist in the verified implementation — do not describe it otherwise.
 *  - Skill tiers reflect hands-on depth: core = repeated production use, applied = used in
 *    delivered or active projects, exploring = R&D / proposal stage.
 */
window.SITE_DATA = {
  profile: {
    name: "Talha Khalid",
    initials: "TK",
    title: "Senior Full Stack Software Engineer | WordPress & Cloud Infrastructure | CRM Integrations | DevOps & AI Automation",
    location: "Lahore, Pakistan · Remote · On-site",
    email: "amtalhasheikh@gmail.com",
    linkedin: "https://www.linkedin.com/in/talha-shykh/",
    linkedinLabel: "talha-shykh",
    availability: "Open to opportunities",
    years: "8+",
    wordpressProjects: "100+"
  },

  /* Professional summary — rendered in full in the Profile section. */
  summary: [
    "Senior Full Stack Software Engineer with 8+ years of experience building and deploying business software. I work across Laravel and PHP backends, MySQL data models, React and Angular frontends, WordPress and WooCommerce platforms, and Shopify apps and stores.",
    "Much of my work involves connecting systems: syncing Zoho CRM data into WordPress over OAuth 2.0, building role-based workflows in a Laravel ERP, integrating ZKTeco biometric devices with ERP attendance, linking WooCommerce stores to CRMs, and building headless CMS sites. I deploy through GitLab CI/CD to Cloudflare Workers, R2 and Turnstile, and to Apache production servers.",
    "I am currently building experience with LLM-based applications and workflow automation, at the prototype and design stage. I also look after technical SEO, performance and the long-term maintenance of the systems I deliver."
  ],

  /* Hero specializations. tier: core | supporting | emerging (sets the colour); showTier: false hides the level label */
  specializations: [
    { title: "Laravel & PHP", tier: "core", icon: "code" },
    { title: "ERP & CRM Integrations", tier: "core", icon: "nodes" },
    { title: "WordPress & E\u2011commerce Shopify", tier: "core", icon: "commerce" },
    { title: "Cloud Infrastructure & CI/CD", tier: "supporting", icon: "cloud", showTier: false },
    { title: "AI & Intelligent Automation", tier: "emerging", icon: "ai", showTier: false }
  ],

  /* Verified engineering achievements. Keep each claim traceable to a project below. */
  achievements: [
    { value: "8+", label: "Years of professional engineering", detail: "PHP, Laravel, WordPress and JavaScript development since 2017, first at Dezinic and now at Rolustech." },
    { value: "100+", label: "WordPress projects delivered", detail: "Custom themes, plugins and WooCommerce stores. 31 of the live sites are listed below." },
  ],

  services: [
    {
      id: "php-modernization",
      featured: true,
      name: "WordPress & Legacy PHP Modernization",
      problem: "WordPress and PHP applications often break during PHP upgrades, plugin updates or hosting changes, and a full rewrite is rarely the right first step.",
      deliverables: [
        "PHP version compatibility audits and upgrade remediation",
        "Legacy theme and plugin debugging",
        "Deprecated API and runtime error remediation",
        "Testing on staging before anything reaches production",
        "Performance, maintainability and technical SEO improvements"
      ],
      tech: ["PHP", "WordPress", "Custom Plugins", "Staging / Deploy"],
      cta: "Discuss a PHP Upgrade",
      mailtoSubject: "PHP / WordPress modernization inquiry"
    },
    {
      id: "crm-integrations",
      featured: true,
      name: "CRM, API & Business Workflow Integrations",
      problem: "Business data is often split between websites, CRMs and internal tools, which leads to manual work and inconsistent records.",
      deliverables: [
        "CRM-to-WordPress integrations and form-to-CRM workflows",
        "OAuth 2.0 authenticated REST API integrations",
        "Field, metadata and taxonomy mapping between systems",
        "Duplicate handling, validation and error logging",
        "Integration troubleshooting and operational documentation"
      ],
      tech: ["Zoho CRM", "WordPress", "REST APIs", "OAuth 2.0", "PHP"],
      cta: "Plan an Integration",
      mailtoSubject: "CRM / API integration inquiry"
    },
    {
      id: "cloud-delivery",
      featured: true,
      name: "Cloud Deployment & CI/CD Implementation",
      problem: "Teams need reliable staging and production releases from source control instead of manual deployments.",
      deliverables: [
        "GitLab CI/CD pipelines for build, test and deployment",
        "Cloudflare Workers and R2 architecture and configuration",
        "Troubleshooting failing builds, lint and type checks, and deployments",
        "Environment configuration and staging/production separation",
        "Deployment diagnostics, rollback planning and documentation"
      ],
      tech: ["GitLab CI/CD", "Cloudflare Workers", "Cloudflare R2", "Wrangler", "Bun"],
      cta: "Discuss Deployment",
      mailtoSubject: "Cloud deployment / CI-CD inquiry"
    },
    {
      id: "ai-automation",
      featured: false,
      name: "AI Workflow Automation & Practical AI Integrations",
      problem: "Repetitive intake, analysis and support tasks can benefit from AI when the integration is carefully scoped and its output is checked.",
      deliverables: [
        "LLM API integrations into defined workflows",
        "Structured extraction and classification with deterministic validation",
        "Read-only knowledge and support assistants",
        "Prototype development and technical feasibility assessment",
        "Human review and evaluation steps"
      ],
      tech: ["LLM APIs", "OpenAI APIs", "Gemini API", "Automation"],
      cta: "Discuss an Automation",
      mailtoSubject: "AI automation inquiry"
    },
    {
      id: "shopify-dev",
      featured: false,
      name: "Shopify App & Store Development",
      problem: "Merchants need their Shopify store connected to their suppliers and the business systems they already use.",
      deliverables: [
        "Custom Shopify app development (React.js, Shopify APIs, GraphQL & webhooks)",
        "Product import, catalog and pricing automation",
        "Shopify integrations with ERP and CRM systems through APIs and webhooks",
        "Store setup and theme customization"
      ],
      tech: ["Shopify Custom Apps", "React.js", "GraphQL", "Webhooks"],
      cta: "Discuss a Shopify Project",
      mailtoSubject: "Shopify app / store development inquiry"
    },
    {
      id: "seo-audit",
      featured: false,
      name: "Technical SEO, Performance & Website Auditing",
      problem: "Crawl problems, incorrect metadata, broken URLs and slow pages gradually reduce a site's quality and search visibility.",
      deliverables: [
        "Indexing, canonical and noindex diagnostics",
        "Redirect, URL normalization and sitemap validation",
        "Structured data (JSON-LD) audits",
        "Core Web Vitals and caching-header investigation",
        "A prioritized fix list, and implementation of the fixes"
      ],
      tech: ["Technical SEO", "Search Console", "Schema.org", "WordPress"],
      cta: "Request an Audit",
      mailtoSubject: "Technical SEO / audit inquiry"
    }
  ],

  /*
   * Projects. group: "featured" | "ai" | "archive".
   * status: production | ongoing | implemented | proposed | prototype | completed
   */
  caseStudies: [
    {
      id: "cloudflare-platform",
      group: "featured",
      visual: "cloud-pipeline",
      title: "Cloudflare Infrastructure & Full-Stack Deployment",
      category: "Cloud infrastructure · DevOps",
      status: "ongoing",
      statusLabel: "Active · staging & production",
      summary: "Production deployment setup for a React and TanStack application. It runs on Cloudflare Workers, keeps media in R2 object storage, and is built, tested and deployed from GitLab.",
      architecture: "The React and TypeScript (TanStack) application is built with Bun and deployed to Cloudflare Workers through the Nitro Cloudflare module. R2 stores media, which is served from a custom media domain. Turnstile protects the forms from bots, and Resend sends transactional email. GitLab CI/CD builds, checks and deploys to separate staging and production Workers using Wrangler.",
      implementation: [
        "Migrated the application from its previous development platform to Cloudflare Workers, including pages, blog posts and case studies that originally lived in WordPress",
        "Configured Cloudflare R2 object storage and public media delivery on a custom media domain",
        "Stabilized GitLab CI/CD with Bun and Wrangler, fixing authentication and executable-path failures, and established staging and production deployments",
        "Protected forms with Cloudflare Turnstile and connected Resend for transactional email",
        "Built reusable page templates for service, product and content pages",
        "Added Playwright end-to-end tests and automated link validation to the pipeline",
        "Validated SEO, accessibility and performance before release"
      ],
      challenges: "Every deploy was failing in CI because the runners could not authenticate Wrangler or locate its executable. Media also had to stay out of the repository while still resolving correctly in server-rendered pages, which I handled with R2 and a media base URL set at build time.",
      outcome: "Staging and production deployments run from GitLab CI/CD. Development is ongoing.",
      stack: ["React", "TypeScript", "TanStack", "Cloudflare Workers", "Cloudflare R2", "Turnstile", "GitLab CI/CD", "Bun", "Wrangler", "Playwright"],
      note: "Repository links and credentials are private."
    },
    {
      id: "zoho-sync",
      group: "featured",
      visual: "crm-sync",
      title: "Zoho CRM → WordPress Vendor Synchronization",
      category: "CRM integration · Custom WordPress plugin",
      status: "production",
      statusLabel: "Production · maintained",
      summary: "A custom WordPress plugin that keeps a public vendor directory in sync with Zoho CRM. Zoho remains the system of record, and an admin dashboard controls how vendor locations are mapped.",
      architecture: "Data flows one way, from Zoho CRM to WordPress. The plugin authenticates with OAuth 2.0, reads Accounts with their notes, deals and attachments, and writes the transformed data to a vendor post type, post metadata, the media library and hierarchical State/City taxonomies. It does not write back to the CRM. The City/State Mapping Dashboard records where each city term came from (added manually, mapped from Zoho, or in conflict) and runs all cleanup through guarded routines.",
      implementation: [
        "Built OAuth 2.0 retrieval of vendor accounts, notes, deals, attachments and photos from the Zoho CRM API",
        "Mapped Zoho fields to a vendor post type, metadata and media, with sync rules based on eligibility and status",
        "Mapped multi-value city fields into hierarchical State/City taxonomies without breaking existing term relationships",
        "Built the City/State Mapping Dashboard, with origin tracking and separate manual, mapped and conflict views",
        "Protected city terms already assigned to a state, and added controlled cleanup for duplicate city terms with no parent state",
        "Investigated duplicate and ambiguous city/state relationships in the source data",
        "Covered the dashboard with 246 automated tests, which pass with no PHP warnings"
      ],
      challenges: "A city field can hold several values that do not map to a single state, and the same city name exists in more than one state. The sync had to assign the correct hierarchy and remove duplicates without breaking relationships that editors already relied on.",
      outcome: "The sync plugin runs in production and keeps the vendor directory consistent with Zoho CRM without manual data entry. The City/State Mapping Dashboard is implemented and tested but not yet deployed.",
      stack: ["WordPress", "PHP", "Zoho CRM API", "OAuth 2.0", "MySQL", "Custom Post Types", "Taxonomies", "Admin Dashboard"]
    },
    {
      id: "erp-platform",
      group: "featured",
      visual: "erp",
      title: "Enterprise ERP Development & Business Automation",
      category: "ERP · Business process automation",
      status: "production",
      statusLabel: "Production · ongoing",
      summary: "Ongoing development on an established Laravel ERP used internally by a motorcycle parts business. My work adds role-based workflows, HR and attendance features, and hardware integration to the live system.",
      highlightsLabel: "Scope of contribution",
      highlights: [
        "Built: role-based access control and business-specific permissions, sales order approval and rejection workflows, employee and attendance features, and inventory, finance and reporting workflows with exports and automation jobs",
        "Extended and maintained: the existing product, inventory, warehouse, purchasing, sales, customer and ledger, leave, payroll-related and reporting modules",
        "Integrated: ZKTeco F22 biometric attendance with ERP employee profiles (see the next project)",
        "Delivered: regression and feature testing, database integrity checks and production deployment on Apache / Hostinger"
      ],
      architecture: "A modular Laravel 11 application on PHP 8.2+ and MySQL. All business modules share one permission layer, so access to stock, financial and ledger data is enforced in one place rather than screen by screen.",
      implementation: [
        "Protected sensitive inventory and financial information behind role- and business-specific authorization rules",
        "Maintained database relationships and data integrity across connected modules",
        "Secured administrative workflows and debugged production issues"
      ],
      challenges: "Adding business-specific permission rules to a live ERP without disrupting existing workflows or exposing financial and stock data to the wrong roles.",
      outcome: "In production as internal company software, with ongoing enhancement and maintenance.",
      stack: ["PHP 8.2+", "Laravel 11", "MySQL", "JavaScript", "HTML5", "CSS3", "Git", "GitHub", "Apache", "Hostinger"]
    },
    {
      id: "zkteco",
      group: "featured",
      visual: "biometric",
      title: "ZKTeco F22 Biometric Attendance & Laravel ERP Integration",
      category: "Hardware integration · Laravel ERP",
      status: "production",
      statusLabel: "Production",
      summary: "Connects ZKTeco F22 fingerprint terminals to a Laravel ERP over ADMS. The integration authorizes each device, processes its events and records attendance through the ERP's existing workflows.",
      architecture: "The terminals push events over HTTPS to dedicated Laravel endpoints using ADMS (Automatic Data Master Server). Each raw event is stored, validated and checked for duplicates, matched to an ERP employee and turned into an attendance record. Those records go through the ERP's existing attendance policies, correction requests and payroll-related data rather than a separate attendance app.",
      implementation: [
        "Built Laravel ADMS endpoints for device registration, event reception and heartbeat monitoring across multiple terminals, with serial-number authorization that rejects unknown devices",
        "Implemented event persistence, validation, duplicate prevention and device-specific handling",
        "Mapped device users to ERP employees with effective-date linking, then automated check-in / check-out, working hours, missing-checkout handling and source tracking",
        "Synchronized device users and supported moving employees between devices",
        "Added role-restricted manual corrections and HR / Admin attendance workflows",
        "Added per-IP rate limiting, endpoint protection and audit logging"
      ],
      challenges: "The attendance system already had policies, corrections and payroll dependencies, so every device event needed strict authorization, duplicate checks and employee mapping before it could change existing records.",
      outcome: "Running in production as part of the ERP's attendance and payroll-related workflows. Device identifiers, employee IDs and infrastructure details are kept private.",
      stack: ["Laravel", "PHP", "MySQL", "ZKTeco F22", "ADMS", "HTTPS", "RBAC", "Audit logging"]
    },
    {
      id: "shopify",
      group: "featured",
      visual: "commerce",
      title: "Shopify App & Store Development",
      category: "Shopify · E-commerce engineering",
      status: "service",
      statusLabel: "Service",
      summary: "Shopify work covering custom apps, store customization and integrations with the systems a business already uses.",
      highlightsLabel: "What I deliver",
      highlights: [
        "Custom Shopify App Development (React.js, Shopify APIs, GraphQL & Webhooks)",
        "Product import, catalog and pricing automation that turns supplier data into store-ready listings",
        "Integrations that keep Shopify in sync with ERPs, CRMs and other business systems",
        "Store setup, theme customization and responsive storefront development"
      ],
      architecture: "A typical setup puts a custom app between the store and the rest of the business. The merchant works in a React.js admin interface. The backend authenticates with the store, receives store events through webhooks, reads and writes products and orders through Shopify's GraphQL APIs, and syncs data with external systems such as an ERP or CRM.",
      implementation: [
        "App installation and authentication with the merchant's store",
        "Webhook handling for store events, with validation and duplicate protection",
        "React.js admin screens for merchants to configure rules and review synchronization",
        "Product, inventory and order operations through Shopify's GraphQL Admin API",
        "Deployment, monitoring and maintenance of the app backend"
      ],
      challenges: "Keeping product, inventory and order data consistent across Shopify and external systems that each have their own data model and timing.",
      outcome: "Offered as a service, based on hands-on Shopify app and store development. Client work is not listed here.",
      stack: ["Shopify Custom Apps", "React.js", "Shopify APIs", "GraphQL", "Webhooks", "PHP", "Laravel", "Shopify Store Development"]
    },
    {
      id: "woo-crm",
      group: "featured",
      visual: "woo-crm",
      title: "WooCommerce ↔ CRM Integrations: Checkout Validation & Account Records",
      category: "WooCommerce · CRM integration",
      status: "completed",
      statusLabel: "Delivered",
      summary: "Custom WooCommerce and WordPress code connecting stores to SugarCRM-family CRMs through the v4_1 REST API. It validates checkout data against CRM records, receives status updates from the CRM and creates CRM records from site activity.",
      architecture: "PHP integrations in the theme, built on the legacy SugarCRM / SuiteCRM v4_1 REST API (session login, get_entry_list, set_entry). Updates from the CRM arrive through a custom WordPress rewrite endpoint that returns JSON. Credentials are kept in a separate configuration file.",
      implementation: [
        "Device-protection store: validated IMEI numbers entered at WooCommerce checkout against a custom CRM module to block duplicate activations",
        "Same store: built an endpoint the CRM calls with order IDs to mark trial subscriptions as ended in the order metadata",
        "Same store: used order-status hooks for custom customer notifications, parent/child order linking and service-plan metadata",
        "Booking marketplace (SuiteCRM): created a CRM user whenever someone registered on the site, and stored the CRM ID in user meta",
        "Booking marketplace: created vehicle and enquiry records in custom SuiteCRM modules from site submissions"
      ],
      challenges: "Enforcing one IMEI per order across the store and the CRM at checkout, using the legacy v4_1 API without an SDK. Session handling and queries had to be written by hand.",
      outcome: "Delivered to production for both clients. The integrations validate data and create CRM records; they do not sync WooCommerce orders in full.",
      stack: ["WooCommerce", "WordPress", "PHP", "SuiteCRM / SugarCRM v4_1 REST", "WooCommerce Hooks", "Custom Endpoints", "cURL"],
      note: "Client names are withheld."
    },

    /* ---- AI solution design & R&D ---- */

    /* ---- Archive ---- */
    {
      id: "tech-seo",
      group: "archive",
      title: "Enterprise WordPress Technical SEO & Optimization",
      category: "Technical SEO · Diagnostics",
      status: "completed",
      statusLabel: "Delivered",
      summary: "Found and fixed indexing problems on large WordPress sites using Search Console data, HTTP checks and structured-data audits.",
      architecture: "Each investigation started from evidence: Search Console coverage and exclusion reports, then live HTTP checks (status codes, redirects, response and caching headers), then a review of templates and plugins (Yoast, custom post type archives, schema output), and finally targeted fixes.",
      implementation: [
        "Investigated indexing and exclusion issues reported in Google Search Console",
        "Analyzed noindex and canonical behavior across templates",
        "Validated redirects and URL normalization",
        "Diagnosed outdated URLs in XML sitemaps",
        "Reviewed custom post type archive structures",
        "Identified crawl optimization opportunities",
        "Audited structured data and removed duplicate schema output",
        "Analyzed HTTP response headers and caching behavior"
      ],
      challenges: "Telling real indexing defects apart from expected exclusions, and tracing conflicting canonical and schema output back to the theme or plugin producing it.",
      outcome: "Improved technical SEO consistency and indexability.",
      stack: ["WordPress", "PHP", "Google Search Console", "Yoast SEO", "Schema.org", "JSON-LD", "XML Sitemaps", "HTTP diagnostics"]
    },
    {
      id: "ai-lead-intake",
      group: "archive",
      title: "AI-Powered Lead Intake & Vendor Matching",
      category: "AI solution architecture",
      status: "proposed",
      statusLabel: "Proposed architecture",
      summary: "A two-agent design to replace a Gravity Forms and Zapier lead-intake process with custom forms, LLM-based requirement extraction and vendor matching against the existing WordPress vendor directory.",
      architecture: "I reviewed the current setup: WordPress, Gravity Forms, Zapier, Zoho CRM and the custom vendor sync plugin. Agent 1 (Lead Intake & Qualification) takes submissions from custom inquiry forms, uses an LLM to extract and classify requirements, runs deterministic validation and duplicate checks, then writes structured records directly to Zoho CRM. Agent 2 (Vendor Search & Matching) reads the synced vendor directory and ranks vendors by location, specialties, services and capabilities.",
      implementation: [
        "Agent 1: custom inquiry forms and a centralized submission management dashboard",
        "Agent 1: LLM analysis to extract structured business requirements and classify inquiries",
        "Agent 1: deterministic validation and duplicate checks before direct Zoho CRM submission",
        "Agent 2: match vendors from the WordPress directory by location, specialties, services and capabilities",
        "Agent 2: rank suitable vendors and generate structured recommendations"
      ],
      challenges: "Keeping LLM output auditable. The model extracts and classifies, and deterministic code decides what is valid and what reaches the CRM.",
      outcome: "A proposal still in development. It has not been implemented or deployed.",
      stack: ["LLM APIs", "WordPress", "Zoho CRM API", "PHP", "Structured extraction", "Gravity Forms", "Zapier"]
    },
    {
      id: "headless-cms",
      group: "archive",
      title: "Headless CMS Platform (Contentful + Next.js)",
      category: "Headless · CMS",
      status: "completed",
      statusLabel: "Delivered",
      summary: "Headless setup with Contentful content models, preview environments and ISR / SSG rendering in Next.js, so editors could publish on their own while developers shipped components.",
      stack: ["Next.js", "Contentful", "React", "ISR / SSG", "SEO"]
    },
    {
      id: "react-apis",
      group: "archive",
      title: "React Integration & API Systems",
      category: "Frontend · APIs",
      status: "completed",
      statusLabel: "Delivered",
      summary: "Reusable React modules for internal tools with JWT / OAuth authentication flows, pagination, optimistic UI and error-tolerant data layers.",
      stack: ["React.js", "REST APIs", "JWT", "OAuth", "Tailwind"]
    },
    {
      id: "wp-landing-templates",
      group: "archive",
      title: "WordPress Landing Pages & Reusable Template Systems",
      category: "WordPress · Templates",
      status: "completed",
      statusLabel: "Delivered",
      summary: "Responsive landing pages and reusable sections for service offerings, including CRM-related marketing pages, with scoped styling and CRM-related inquiry forms.",
      stack: ["WordPress", "Elementor", "PHP", "Responsive CSS", "Forms"]
    }
  ],

  experience: [
    {
      company: "Rolustech",
      dates: "Oct 2021 – Present",
      location: "Lahore, Pakistan",
      roles: [
        { title: "Principal Software Engineer", dates: "Jul 2024 – Present" },
        { title: "Senior Software Engineer", dates: "Jan 2023 – Sep 2024" },
        { title: "Software Engineer", dates: "Oct 2021 – Jan 2023" }
      ],
      description: "Full-stack work on enterprise WordPress, custom plugins, CRM integrations, cloud infrastructure and deployment automation, from investigation and design through to production release.",
      highlights: [
        "Built and maintain a production plugin that syncs Zoho CRM accounts, notes, deals, attachments and media into WordPress custom post types, metadata and hierarchical State/City taxonomies (one-way, OAuth 2.0). Also built a City/State mapping dashboard for it, which is not yet deployed.",
        "Migrated a React / TanStack application to Cloudflare Workers with R2 media storage, and stabilized its GitLab CI/CD pipeline (Bun, Wrangler) for staging and production releases, with Playwright and link checks.",
        "Develop backend services and REST APIs in PHP, Laravel and Slim, and frontends in React, Next.js and TypeScript.",
        "Diagnose technical SEO issues on enterprise WordPress sites (indexing, canonicals, redirects, sitemaps, structured data) and fix legacy PHP compatibility problems during upgrades, testing on staging first.",
        "Designing an LLM-based lead intake and vendor matching workflow connected to Zoho CRM (design stage)."
      ],
      stack: ["PHP", "Laravel", "WordPress", "Zoho CRM API", "React", "TypeScript", "Cloudflare Workers", "GitLab CI/CD"]
    },
    {
      company: "Dezinic",
      dates: "Apr 2017 – Sep 2021",
      location: "Lahore, Pakistan · On-site",
      roles: [{ title: "PHP Web Developer", dates: "Apr 2017 – Sep 2021" }],
      description: "Built WordPress and PHP websites for international clients, including custom themes and plugins, WooCommerce stores and third-party integrations.",
      highlights: [
        "Converted PSD, Figma and Adobe XD designs into responsive, production-ready WordPress themes.",
        "Built custom plugins and WooCommerce customizations using hooks and filters.",
        "Developed custom APIs and third-party integrations, including Google Maps, and Angular dashboards.",
        "Handled client projects from requirements to release, on both the frontend and the backend."
      ],
      stack: ["WordPress", "PHP", "WooCommerce", "JavaScript", "jQuery", "MySQL", "Angular"]
    }
  ],

  education: [
    { years: "2013 – 2017", degree: "BSCS", school: "Virtual University of Pakistan" }
  ],

  /*
   * Technical stack by discipline. Tiers:
   *   core      — repeated production use
   *   applied   — used in delivered or active projects
   *   exploring — R&D, prototypes or proposed architecture
   */
  capabilities: [
    {
      title: "Backend Engineering",
      icon: "backend",
      summary: "Application logic, APIs and access control for business systems.",
      core: ["PHP 8", "Laravel", "REST API design", "Authentication & authorization", "Role-based access control", "Backend architecture"],
      applied: ["Slim Framework", "Node.js", "OAuth 2.0", "JWT", "Webhooks / inbound endpoints", "Queue workers"]
    },
    {
      title: "Frontend Engineering",
      icon: "frontend",
      summary: "Component-based, responsive interfaces connected to APIs.",
      core: ["JavaScript (ES6+)", "HTML5", "CSS3", "React.js", "Angular", "jQuery", "Bootstrap", "Responsive UI"],
      applied: ["TypeScript", "Next.js", "TanStack", "Tailwind CSS"]
    },
    {
      title: "Database Engineering",
      icon: "database",
      summary: "Relational models that keep business data consistent.",
      core: ["MySQL", "SQL", "Relational database design", "Data integrity"],
      applied: ["Query optimization", "Migrations & schema validation"]
    },
    {
      title: "CMS & E-commerce",
      icon: "cms",
      summary: "WordPress builds, plugin development, store customization and headless setups.",
      core: ["WordPress development", "Custom plugin engineering", "WooCommerce hooks & filters", "Custom post types & taxonomies", "WordPress REST API", "Elementor", "PSD / Figma / XD to WordPress"],
      applied: ["Shopify custom app development", "Shopify APIs & GraphQL", "Shopify store development", "Headless WordPress", "Contentful (headless CMS)"]
    },
    {
      title: "Integrations & Automation",
      icon: "integrations",
      summary: "Connecting CRMs, ERPs, storefronts and physical devices.",
      core: ["Zoho CRM API", "Third-party API integration", "Data transformation & mapping"],
      applied: ["Laravel ERP modules", "ZKTeco F22 / ADMS", "SuiteCRM / SugarCRM REST", "Business process automation"]
    },
    {
      title: "Cloud & Infrastructure",
      icon: "cloud",
      summary: "Hosting, serverless compute, object storage and bot protection.",
      core: ["Apache hosting", "Staging & production environments"],
      applied: ["Cloudflare Workers (serverless runtime)", "Cloudflare R2 (object storage & media)", "Cloudflare Turnstile (bot protection)", "AWS", "Hostinger"]
    },
    {
      title: "Development & Delivery",
      icon: "delivery",
      summary: "Source control, CI/CD pipelines and safe production releases.",
      core: ["Git", "GitHub", "Debugging & production troubleshooting", "Deployment verification"],
      applied: ["GitLab CI/CD", "Bun", "Wrangler CLI", "Environment configuration", "WAMP"]
    },
    {
      title: "Testing, Security & Quality",
      icon: "testing",
      summary: "Testing and security review as part of everyday engineering.",
      core: ["Regression testing", "Performance optimization"],
      applied: ["Unit & feature testing", "API testing", "Playwright end-to-end", "Permission auditing", "Rate limiting & endpoint protection", "Auth & password-storage reviews", "Link, SEO & accessibility validation"]
    },
    {
      title: "AI & LLM Applications",
      icon: "ai",
      summary: "An emerging area, currently at the prototype and design stage.",
      applied: ["LLM API integration", "OpenAI APIs", "Prompt engineering", "Structured extraction & classification"],
      exploring: ["Google Gemini API", "AI agent architecture", "AI workflow automation", "Lead qualification", "Vendor matching"]
    },
    {
      title: "Technical SEO",
      icon: "seo",
      summary: "Indexability, structured data and crawl health on large WordPress sites.",
      core: ["Google Search Console", "Schema.org / JSON-LD", "Canonical management", "XML sitemaps", "Technical SEO auditing"],
      applied: ["Crawl optimization", "Indexing diagnostics", "Core Web Vitals"]
    }
  ],

  approach: [
    { step: "01", title: "Understand", text: "Clarify the business problem, the current system, the constraints and the outcome that matters." },
    { step: "02", title: "Investigate", text: "Read the existing code, integrations and dependencies, and note the risks." },
    { step: "03", title: "Design", text: "Choose a practical solution that fits the existing system without adding unnecessary complexity." },
    { step: "04", title: "Implement", text: "Make focused, maintainable changes with proper error handling and documentation." },
    { step: "05", title: "Validate", text: "Test behavior, integrations and layouts, plus performance or SEO where relevant." },
    { step: "06", title: "Deliver", text: "Deploy the changes, explain any limitations and document what should come next." }
  ],

  testimonials: [
    {
      quote: "I have worked with Talha on a range of website designs, e-commerce solutions and core development. His service is creative, timely and accurate. He is a great developer who knows how to bring up solutions for more sales and revenue.",
      name: "Owais Gilani",
      role: "Creative Director"
    },
    {
      quote: "Talha developed many websites for me and my clients. His dedication to his work and knowledge — especially of WordPress and Laravel — is outstanding. It is always a good experience working with him.",
      name: "Adeel Adil",
      role: "Digital Marketing Manager"
    },
    {
      quote: "Talha is very reliable, dedicated and knowledgeable. He is quick, accurate, has great analytical skills and is a perfect web developer. It is an absolute pleasure to work with him.",
      name: "Ahmed Zafar",
      role: "Senior Software Quality Assurance"
    }
  ],

  wpProjects: [
    { name: "Skin Laser & Surgery", url: "https://www.schweigerderm.com/" },
    { name: "Bernstein Medical", url: "https://www.bernsteinmedical.com/" },
    { name: "Porter & York", url: "https://porterandyork.com/" },
    { name: "Purity Peptide", url: "https://www.puritypeptide.com/" },
    { name: "Brown Bag Popcorn Co.", url: "https://www.brownbagpopcornco.com/" },
    { name: "Good Batch", url: "https://thegoodbatch.com/" },
    { name: "Cannabis Certified", url: "https://www.cannabiscertified.org/" },
    { name: "Cannabis Training Institute", url: "https://cannabistraininginstitute.com/" },
    { name: "iMusic Academy", url: "https://imusicacademy.com/" },
    { name: "Insight Eye Clinic", url: "https://insighteye.com.au/" },
    { name: "Mind Scholar", url: "https://mindscholar.com.au/" },
    { name: "Brian Francis DMD", url: "https://www.brianfrancisdmd.com/" },
    { name: "American Bancshares Mortgage", url: "https://myabsm.com/" },
    { name: "Linda G. Williams Consulting", url: "https://www.lwilliamsconsulting.com/" },
    { name: "Pinnacle Claim Services", url: "https://www.pinnacleclaimservices.com/" },
    { name: "Windsor Marketplace", url: "https://marketplace.windsorlifesettlements.com/" },
    { name: "Elysee Homes", url: "https://elyseehomes.com/" },
    { name: "Kanthan Realty", url: "https://www.kanthanrealty.com/" },
    { name: "Abio Properties", url: "https://abioproperties.com/" },
    { name: "Milestone Gem", url: "https://milestonegem.com/" },
    { name: "Orchid Nest", url: "https://www.orchidnest.com/" },
    { name: "Little Posy", url: "https://www.littleposy.com.au/" },
    { name: "Aqua View Fencing", url: "https://www.aquaviewfencing.com/" },
    { name: "Dunning's Fuel", url: "https://www.dunningsfuel.com.au/" },
    { name: "United Service Dog", url: "https://www.unitedservicedog.com/" },
    { name: "Trishia Grace", url: "https://trishiagrace.com/" },
    { name: "L'opportunità Italiana", url: "https://lopportunitaitaliana.com/" },
    { name: "Auto Warranty POA", url: "https://www.autowarrantypoa.com/" },
    { name: "Fulfillment Advisor", url: "https://www.thefulfillmentadvisor.com/" },
    { name: "Willow Tree Media", url: "http://willowtreemedia.com/" },
    { name: "Prima Systems", url: "https://primasystems.net/" }
  ]
};
