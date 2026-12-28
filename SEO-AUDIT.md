# SURXTECH SEO audit

## Scope and status

The Antigravity project is a static HTML, CSS and JavaScript site. The audit covered all five original HTML pages, the stylesheet, JavaScript, assets, robots.txt, sitemap.xml and project notes. Changes add six service pages, a guide index and seven articles. Existing page URLs and enquiry functionality remain available.

The local shell could not resolve the public domain during the initial audit. The browser could access the existing Search Console property for surxtech.com. Its sitemap report showed a successful submission of https://www.surxtech.com/sitemap.xml with 5 discovered pages. The existing www host was retained. Confirm live DNS, redirects and deployment after publishing.

## Priorities

| Priority | Finding | Status |
| --- | --- | --- |
| Critical | Public availability could not be verified | Check DNS and HTTPS from an independent network before launch. |
| High | Services shared a single page and fragment links | Added six independently crawlable service pages, linked from the homepage and services page. |
| High | Metadata and structured data needed consistent page-level signals | Updated titles, descriptions, canonicals, social metadata and JSON-LD. |
| High | Some service enquiry links did not match form options | Added explicit service selection mapping and automation and Android options. |
| High | Existing rating and review claims could not be verified | Removed numerical ratings and unattributed review quotations pending verification. |
| Medium | Navigation and content depended on JavaScript for visibility | Content is visible by default. Added mobile navigation fallback and Escape support. |
| Medium | Images and mobile grid sizing could affect loading and layout | Added responsive image candidates and fixed a mobile overflow found in local testing. |
| Medium | Sitemap contained speculative update dates and priorities | Rebuilt the sitemap with canonical URLs only. |
| Low | Analytics and verification were not configured | Connected the existing SURXTECH GA4 web stream with an opt-in analytics preference and privacy notice. |

## Keyword map

These are intent-based hypotheses from a qualitative review of local search results. Competition is an estimate of relative difficulty, not measured keyword volume or keyword difficulty. Validate with Search Console and a keyword research tool when available.

| Page | Primary intent | Secondary topics | Estimated competition |
| --- | --- | --- | --- |
| / | Software and IT company in Tamil Nadu | Nilakkottai, Dindigul, services | High |
| /website-development/ | Website development in Nilakkottai | Business websites, Dindigul | Medium locally, high statewide |
| /web-application-development/ | Web application development company | Portals, dashboards, APIs | High statewide |
| /android-app-development/ | Android app development in Tamil Nadu | Business apps, field workflows | High |
| /ecommerce-development/ | E-commerce website development | Online stores, checkout, catalog | High |
| /custom-software-development/ | Custom software development in Dindigul | CRM, business management systems | Medium locally, high statewide |
| /business-automation/ | Business automation solutions | Workflow integrations, AI assistance | High |
| /about.html | SURXTECH company information | Nilakkottai IT services | Brand-led |
| /contact.html | Contact SURXTECH | Phone, email, WhatsApp | Brand-led |
| /services.html | SURXTECH services | CAD and technical training | Brand and discovery |
| /projects.html | SURXTECH capabilities | Web, software and CAD examples | Brand-led |
| /blog/ | Business technology guides | Planning and buying decisions | Informational |

Use the contact page and verified Business Profile for local intent such as “software company near me.” Avoid separate near-identical city pages. Madurai is described as a service area where appropriate, without claiming an office there.

## Page metadata

Titles and descriptions for every page are listed below. The same values are in each page's HTML head.

| URL | Title | Description |
| --- | --- | --- |
| /about.html | About SURXTECH &#124; IT Company in Nilakkottai | Learn about SURXTECH, an IT services and technical training company based in Nilakkottai, Dindigul, Tamil Nadu. |
| /android-app-development/ | Android App Development in Tamil Nadu &#124; SURXTECH | Plan an Android app with SURXTECH in Nilakkottai, Tamil Nadu. Discuss app features, device testing, integrations and launch requirements. |
| /blog/benefits-android-apps-business/ | Benefits of Android Apps for Businesses &#124; SURXTECH | Assess when an Android app can support customers or staff and what to consider before development. |
| /blog/benefits-custom-crm-software/ | Benefits of Custom CRM Software &#124; SURXTECH | Understand when a custom CRM can help organize leads, follow-ups and customer information. |
| /blog/choose-website-development-company/ | How to Choose a Website Development Company &#124; SURXTECH | Use these practical questions to compare website development proposals and choose a suitable partner. |
| /blog/ | Business Technology Guides &#124; SURXTECH | Read practical SURXTECH guides on website costs, web apps, Android development, e-commerce and custom CRM software. |
| /blog/start-ecommerce-website/ | How to Start an E-commerce Website &#124; SURXTECH | Plan an online store by preparing your catalog, payment options, shipping rules and order workflow. |
| /blog/website-development-cost-tamil-nadu/ | How Much Does Website Development Cost in Tamil Nadu? &#124; SURXTECH | Understand the factors that shape a website quote in Tamil Nadu, from page count and content to hosting and integrations. |
| /blog/website-vs-web-application/ | Website vs Web Application &#124; SURXTECH | Learn how websites and web applications differ and how to choose a suitable approach for your business. |
| /blog/why-businesses-need-a-website/ | Why Does Every Business Need a Website? &#124; SURXTECH | Explore how a business website can help customers find services, verify contact details and make enquiries. |
| /business-automation/ | Business Automation in Tamil Nadu &#124; SURXTECH | Explore business automation with SURXTECH in Nilakkottai. Identify repetitive tasks, approvals and integrations that can be streamlined. |
| /contact.html | Contact SURXTECH &#124; Nilakkottai, Dindigul | Contact SURXTECH in Nilakkottai for website, software, app and automation enquiries. Call, email or message us on WhatsApp. |
| /custom-software-development/ | Custom Software Development in Dindigul &#124; SURXTECH | Discuss custom software and CRM development with SURXTECH in Nilakkottai, Dindigul. Plan tools around your business workflows. |
| /ecommerce-development/ | E-commerce Development in Tamil Nadu &#124; SURXTECH | Explore e-commerce website development with SURXTECH in Tamil Nadu. Discuss product catalogs, checkout, payments and order management. |
| / | Software & Website Development in Tamil Nadu &#124; SURXTECH | SURXTECH builds business websites, web and Android apps, e-commerce stores and custom software in Nilakkottai, Dindigul, serving Tamil Nadu. |
| /projects.html | Web, Software & CAD Capabilities &#124; SURXTECH | Explore SURXTECH capabilities in websites, apps, business software, automation and 3D CAD design for businesses in Tamil Nadu. |
| /services.html | IT Services & Technical Training &#124; SURXTECH Tamil Nadu | Explore SURXTECH website, app, software, automation and CAD services, plus technical training in Nilakkottai, Dindigul. |
| /web-application-development/ | Web Application Development in Tamil Nadu &#124; SURXTECH | Discuss custom web applications with SURXTECH in Nilakkottai. Plan browser-based portals, dashboards and workflows for your business. |
| /website-development/ | Website Development in Nilakkottai &#124; SURXTECH | Business website development in Nilakkottai and Dindigul. Plan a responsive, search-friendly site with SURXTECH for clients across Tamil Nadu. |
| /privacy.html | Privacy Notice &#124; SURXTECH | Read how SURXTECH uses website analytics, handles enquiry links and lets visitors manage analytics preferences. |

## Implementation by file

- Original HTML pages — updated unique metadata, canonical URLs, social tags, page schema, visible breadcrumbs and navigation. The homepage and services page link to dedicated services.
- `website-development/`, `web-application-development/`, `android-app-development/`, `ecommerce-development/`, `custom-software-development/`, `business-automation/` — added static service pages with features, technology considerations, process, illustrative use cases, FAQs and enquiry links.
- `blog/` — added a guide index and seven original articles covering costs, business websites, web applications, choosing a provider, Android apps, e-commerce and CRM.
- `css/style.css` — added breadcrumb, reading and related-link styles, mobile grid fixes and a no-JavaScript navigation fallback.
- `js/main.js` — improved menu accessibility, current-page links, service preselection and optional analytics activation. Existing WhatsApp, email, phone and filter interactions remain.
- `privacy.html` — added a privacy notice and analytics preferences.
- `robots.txt` and `sitemap.xml` — maintained crawl access and listed all 20 canonical pages.
- `SEO-AUDIT.md` — records findings, validation and the action plan.

## Validation

Local checks passed for 20 HTML pages and 20 sitemap URLs. The checks covered HTML tag balance, unique titles, descriptions and canonicals, one H1 per page, JSON parsing, duplicate IDs and local links and fragments. JavaScript syntax passed Node validation.

Headless Chrome checked a 390px mobile viewport and 1440px desktop viewport. The homepage had no horizontal overflow after the fix. Mobile menu open and Escape close, Android enquiry preselection, the CAD project filter and a service page were tested without runtime exceptions. Third-party images, fonts and maps were blocked for this local test.

JSON-LD parses successfully and includes Organization/ProfessionalService, WebSite, WebPage, BreadcrumbList, Service and Article where applicable. Google Rich Results Test and Schema Markup Validator have not been run against the deployed site. No review rating schema was added. The address lacks a verified street address, so eligibility for Google LocalBusiness enhancements is unconfirmed.

Mobile field performance and Core Web Vitals have not been measured. Target LCP at or below 2.5 seconds, INP at or below 200 ms and CLS at or below 0.1 at the 75th percentile. Run PageSpeed Insights and review Search Console field data after deployment. Third-party image availability, actual compression and caching require production verification.

## Launch and measurement

1. Confirm the preferred host, business contact details, service offerings and verified Google Maps pin. Configure HTTPS and permanent redirects from alternate hosts and index.html to the preferred URLs at the host. Directory index pages require a static host that serves index.html for trailing-slash paths.
2. The existing domain property is accessible in Search Console. Recheck the submitted sitemap and inspect representative URLs after deployment.
3. The existing SURXTECH GA4 web stream is configured in each page. Analytics loads only after the visitor allows it. The footer provides a way to change the preference. Test events in DebugView after deployment.
4. Existing events include phone_click, email_click, whatsapp_click, enquiry_submit and project_filter_click. An enquiry_submit records the form opening WhatsApp. It cannot confirm that a message was sent or a lead qualified. Track qualified leads separately in your sales process.
5. Review the existing stock photography and replace it with licensed, relevant company imagery when available. Confirm image rights, optimize local copies and configure cache headers for static assets in the hosting platform. Confirm the form opens WhatsApp on real mobile devices.

## Local SEO and ethical links

Claim or verify the actual Google Business Profile, use the same business name, phone and address where appropriate, and confirm whether customers can visit the premises. If the business is service-area only, follow Google's address display rules. Request honest feedback from real customers without incentives or selective review gating. Restore testimonials only with verified permission and accurate attribution.

Build citations through relevant local chambers and business associations, credible business directories and genuine college or client partnerships. Offer useful technical guides or permission-based case studies to relevant publications. Avoid paid link schemes and automated directory submissions. No external listings or outreach were created.

## Competitor observations

- [MITA IT](https://mita.in/services/softwaredevelop) groups software offerings around Dindigul and describes web, mobile, CRM and ERP work.
- [M2 Technologies](https://www.m2technologies.in/) emphasizes Dindigul website development and local business needs.
- [Elancier](https://elancier.com/) separates Madurai web, mobile and business software capabilities and describes use cases.

These observations come from public page content. Competitor traffic, backlinks and performance were not independently measured. SURXTECH can differentiate through clear service scopes, useful planning guides and verified project examples.

## Next 90 days

- Days 1–15 — confirm DNS and hosting, deploy, verify Search Console and Business Profile, test redirects and forms, validate schema and establish mobile performance and enquiry baselines.
- Days 16–45 — review indexing and queries weekly, add genuine project case studies with permission, improve articles using customer questions and pursue relevant local citations.
- Days 46–90 — compare clicks, impressions, click-through rate and qualified enquiries by service page. Refresh pages with weak engagement, improve measured performance bottlenecks and seek relevant editorial links through real partnerships.

## Reference guidance

- [Google sitemap guidance](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview)
- [Google canonical URL guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- [Google LocalBusiness structured data guidance](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- [Core Web Vitals](https://web.dev/articles/vitals)
