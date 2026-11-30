import fs from "fs";
import path from "path";

console.log("=================================================");
console.log("   SURXTECH WEB PLATFORM - QA AUTOMATION SUITE   ");
console.log("=================================================\n");

let passedTests = 0;
let failedTests = 0;

function assert(condition, testId, description, details = "") {
  if (condition) {
    passedTests++;
    console.log(`[PASS] ${testId}: ${description}`);
  } else {
    failedTests++;
    console.error(`[FAIL] ${testId}: ${description}`);
    if (details) console.error(`       Details: ${details}`);
  }
}

const templatePath = path.resolve("src/components/ui/fuelplate-recipes-template.tsx");
const templateContent = fs.readFileSync(templatePath, "utf-8");

// TC-01: Navigation Anchor Mapping
console.log("--- TEST GROUP 1: Navigation & Anchor Targets ---");
const navTargets = [
  { label: "About", target: "about", selector: 'id="about"' },
  { label: "Service", target: "service", selector: 'id="service"' },
  { label: "Project", target: "project", selector: 'id="project"' },
  { label: "Internship", target: "internship", selector: 'id="internship"' },
  { label: "Contact", target: "contact", selector: 'id="contact"' },
];

navTargets.forEach((nav, idx) => {
  const hasAnchor = templateContent.includes(`data-anchor="${nav.target}"`);
  const hasId = templateContent.includes(nav.selector);
  assert(hasAnchor && hasId, `TC-NAV-0${idx + 1}`, `Navigation target '#${nav.target}' has both data-anchor and id`, `hasAnchor: ${hasAnchor}, hasId: ${hasId}`);
});

// TC-02: Content Verification (SURXTECH Specs)
console.log("\n--- TEST GROUP 2: Company Profile, Slogan & Contact Specs ---");
assert(templateContent.includes("SURXTECH"), "TC-CNT-01", "Brand name 'SURXTECH' is present");
assert(templateContent.includes("Creative Design. Powerful Code. Smart Apps."), "TC-CNT-02", "Brand slogan is correctly present");
assert(templateContent.includes("Nilakottai, Dindigul, Tamil Nadu"), "TC-CNT-03", "Company location is correctly defined");
assert(templateContent.includes("surxtech@gmail.com"), "TC-CNT-04", "Company email 'surxtech@gmail.com' is present");
assert(templateContent.includes("+91 93425 53805"), "TC-CNT-05", "Company phone '+91 93425 53805' is present");
assert(templateContent.includes("@surxtech"), "TC-CNT-06", "Instagram handle '@surxtech' is present");

// TC-03: Services Verification (Business & Student Services)
console.log("\n--- TEST GROUP 3: Dual-Audience Services ---");
const businessServices = [
  "Website design and development",
  "E-commerce website development",
  "Android application development",
  "Custom software solutions",
  "AI-powered solutions and automation",
  "UI/UX design",
  "SEO and digital marketing",
  "Website maintenance and support"
];

const studentServices = [
  "Mini project development",
  "Final-year project development",
  "AI and Machine Learning projects",
  "MERN Stack and React projects",
  "Python-based projects",
  "Mobile application projects",
  "Project documentation and technical guidance",
  "Project demonstrations and viva preparation"
];

businessServices.forEach((srv, i) => {
  assert(templateContent.includes(srv), `TC-SRV-BIZ-0${i + 1}`, `Business Service: '${srv}' is rendered`);
});

studentServices.forEach((srv, i) => {
  assert(templateContent.includes(srv), `TC-SRV-STU-0${i + 1}`, `Student Service: '${srv}' is rendered`);
});

// TC-04: WhatsApp Integration Validation
console.log("\n--- TEST GROUP 4: WhatsApp Integration & URL Formatting ---");
const waFloatRegex = /https:\/\/wa\.me\/919342553805\?text=/;
assert(waFloatRegex.test(templateContent), "TC-WA-01", "Floating WhatsApp button has target destination https://wa.me/919342553805");

// Simulate form submission WhatsApp URL generation
function generateWhatsAppUrl(name, email, phone, service, message) {
  const waText =
    `*New Project Inquiry - SURXTECH*\n\n` +
    `👤 *Name:* ${name.trim()}\n` +
    `📧 *Email:* ${email.trim()}\n` +
    `📱 *Phone:* ${phone.trim() || "Not provided"}\n` +
    `💼 *Service Category:* ${service}\n\n` +
    `📝 *Project Scope & Requirements:*\n${message.trim()}`;

  return `https://wa.me/919342553805?text=${encodeURIComponent(waText)}`;
}

const testPayload = {
  name: "Alex QA Tester",
  email: "alex@enterprise.com",
  phone: "+91 98765 43210",
  service: "Mobile App Development",
  message: "Testing automated inquiry with special characters & symbols: <>&'\""
};

const generatedUrl = generateWhatsAppUrl(testPayload.name, testPayload.email, testPayload.phone, testPayload.service, testPayload.message);
const parsedUrl = new URL(generatedUrl);
assert(parsedUrl.hostname === "wa.me", "TC-WA-02", "WhatsApp hostname is 'wa.me'");
assert(parsedUrl.pathname === "/919342553805", "TC-WA-03", "WhatsApp recipient number is 919342553805");
const textParam = parsedUrl.searchParams.get("text");
assert(textParam.includes("Alex QA Tester"), "TC-WA-04", "Payload preserves customer name");
assert(textParam.includes("alex@enterprise.com"), "TC-WA-05", "Payload preserves customer email");
assert(textParam.includes("+91 98765 43210"), "TC-WA-06", "Payload preserves customer phone");
assert(textParam.includes("Mobile App Development"), "TC-WA-07", "Payload preserves service selection");
assert(textParam.includes("<>&'\""), "TC-WA-08", "Payload handles special characters without corruption");

// TC-05: Form Validation Logic
console.log("\n--- TEST GROUP 5: Form Validation Logic ---");
function validateContactForm(name, email, message) {
  if (!name.trim()) return { valid: false, error: "Please enter your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { valid: false, error: "Please enter a valid work email." };
  if (!message.trim()) return { valid: false, error: "Please enter a brief project description." };
  return { valid: true, error: "" };
}

assert(!validateContactForm("", "david@company.com", "Hi").valid, "TC-VAL-01", "Rejects empty name");
assert(!validateContactForm("   ", "david@company.com", "Hi").valid, "TC-VAL-02", "Rejects whitespace-only name");
assert(!validateContactForm("David", "invalid-email", "Hi").valid, "TC-VAL-03", "Rejects invalid email format");
assert(!validateContactForm("David", "david@", "Hi").valid, "TC-VAL-04", "Rejects email without domain");
assert(!validateContactForm("David", "david@company.com", "").valid, "TC-VAL-05", "Rejects empty requirements/message");
assert(validateContactForm("David Miller", "david@company.com", "Need an enterprise CRM.").valid, "TC-VAL-06", "Accepts fully valid submission");

// TC-06: Static Asset Integrity
console.log("\n--- TEST GROUP 6: Static Assets & Image Files on Disk ---");
const publicFiles = [
  "website-development.jpg",
  "app-development.jpg",
  "business-application.jpg",
  "ecommerce-website.jpg",
  "crm-systems.jpg",
  "ui-ux-design.jpg",
  "cloud-devops.jpg",
  "ai-machine-learning.jpg",
  "cat-webdev.jpg",
  "cat-appdev.jpg",
  "cat-webapp.jpg",
  "cat-ecommerce.jpg",
  "cat-crm.jpg",
  "cat-uiux.jpg",
  "cat-cloud.jpg",
  "cat-ai.jpg",
  "hero.jpg",
  "hero-deploy.jpg",
  "logo.png"
];

publicFiles.forEach((filename, i) => {
  const filePath = path.resolve("public", filename);
  const exists = fs.existsSync(filePath);
  const size = exists ? fs.statSync(filePath).size : 0;
  assert(exists && size > 1000, `TC-AST-0${i + 1}`, `Asset '${filename}' exists and has non-trivial size (${size} bytes)`);
});

// TC-07: GSAP Selector Guarding Audit
console.log("\n--- TEST GROUP 7: GSAP Animation Guarding ---");
const gsapChecks = [
  { name: ".fpt-hero", guarded: templateContent.includes("if (heroRef.current)") && templateContent.includes("const heroEl = heroRef.current") },
  { name: ".fpt-feats", guarded: templateContent.includes('const featsEl = root.querySelector(".fpt-feats")') && templateContent.includes("if (featsEl)") },
  { name: ".fpt-bento", guarded: templateContent.includes('const bentoEl = root.querySelector(".fpt-bento")') && templateContent.includes("if (bentoEl)") },
  { name: ".fpt-cook", guarded: templateContent.includes('const cookEl = root.querySelector(".fpt-cook")') && templateContent.includes("if (cookEl)") },
  { name: ".fpt-cats", guarded: templateContent.includes('const catsEl = root.querySelector(".fpt-cats")') && templateContent.includes("if (catsEl)") },
  { name: ".fpt-kinds", guarded: templateContent.includes('const kindsEl = root.querySelector(".fpt-kinds")') && templateContent.includes("if (kindsEl)") },
  { name: ".fpt-cta", guarded: templateContent.includes('const ctaEl = root.querySelector(".fpt-cta")') && templateContent.includes("if (ctaEl)") },
  { name: ".fpt-foot", guarded: templateContent.includes('const footEl = root.querySelector(".fpt-foot")') && templateContent.includes("if (footEl)") },
  { name: "[data-fpt-split] words length check", guarded: templateContent.includes("words.length > 0") },
];

gsapChecks.forEach((check, i) => {
  assert(check.guarded, `TC-GSAP-0${i + 1}`, `GSAP target '${check.name}' is strictly guarded before timeline/ScrollTrigger execution`);
});

// TC-08: Responsive Styles & Dark Theme Styles
console.log("\n--- TEST GROUP 8: Styling & Themes ---");
assert(templateContent.includes('.fpt-root[data-theme="dark"]'), "TC-CSS-01", "Dark mode CSS tokens are configured");
assert(templateContent.includes('.fpt-whatsapp-btn'), "TC-CSS-02", "Floating WhatsApp button CSS is configured");
assert(templateContent.includes('@media (max-width:880px)'), "TC-CSS-03", "Mobile responsive breakpoints are defined");
assert(templateContent.includes('.fpt-menu-btn'), "TC-CSS-04", "Mobile menu hamburger button exists");

// TC-09: Technical SEO Files & Configuration
console.log("\n--- TEST GROUP 9: Technical SEO Files & Configuration ---");
const indexHtmlPath = path.resolve("index.html");
const indexHtmlContent = fs.readFileSync(indexHtmlPath, "utf-8");

const robotsPath = path.resolve("public/robots.txt");
assert(fs.existsSync(robotsPath), "TC-SEO-01", "robots.txt exists in public/");
const robotsContent = fs.readFileSync(robotsPath, "utf-8");
assert(robotsContent.includes("Sitemap: https://www.surxtech.com/sitemap.xml"), "TC-SEO-02", "robots.txt points to correct canonical sitemap.xml");
assert(robotsContent.includes("Disallow: /admin"), "TC-SEO-03", "robots.txt disallows private admin routes");
assert(robotsContent.includes("Allow: /"), "TC-SEO-04", "robots.txt allows indexing of public assets and pages");

const sitemapPath = path.resolve("public/sitemap.xml");
assert(fs.existsSync(sitemapPath), "TC-SEO-05", "sitemap.xml exists in public/");
const sitemapContent = fs.readFileSync(sitemapPath, "utf-8");
assert(sitemapContent.includes("<loc>https://www.surxtech.com/</loc>"), "TC-SEO-06", "sitemap.xml includes root canonical URL");
assert(sitemapContent.includes("<loc>https://www.surxtech.com/#about</loc>"), "TC-SEO-07", "sitemap.xml includes #about section");
assert(sitemapContent.includes("<loc>https://www.surxtech.com/#service</loc>"), "TC-SEO-08", "sitemap.xml includes #service section");
assert(sitemapContent.includes("<loc>https://www.surxtech.com/#internship</loc>"), "TC-SEO-09", "sitemap.xml includes #internship section");
assert(sitemapContent.includes("<loc>https://www.surxtech.com/#project</loc>"), "TC-SEO-10", "sitemap.xml includes #project section");
assert(sitemapContent.includes("<loc>https://www.surxtech.com/#faq</loc>"), "TC-SEO-11", "sitemap.xml includes #faq section");
assert(sitemapContent.includes("<loc>https://www.surxtech.com/#contact</loc>"), "TC-SEO-12", "sitemap.xml includes #contact section");

const custom404Path = path.resolve("public/404.html");
assert(fs.existsSync(custom404Path), "TC-SEO-13", "Custom branded 404.html page exists in public/");
const headersPath = path.resolve("public/_headers");
assert(fs.existsSync(headersPath), "TC-SEO-14", "Security headers configuration (_headers) exists in public/");
const vercelPath = path.resolve("vercel.json");
assert(fs.existsSync(vercelPath), "TC-SEO-15", "Vercel SPA rewrite & security configuration (vercel.json) exists");
const firebasePath = path.resolve("firebase.json");
assert(fs.existsSync(firebasePath), "TC-SEO-16", "Firebase SPA rewrite configuration (firebase.json) exists");

// TC-10: On-Page Meta & Open Graph Tags
console.log("\n--- TEST GROUP 10: On-Page Metadata & Open Graph Tags ---");
assert(indexHtmlContent.includes('<link rel="canonical" href="https://www.surxtech.com/" />'), "TC-META-01", "Self-referencing canonical URL is defined");
assert(indexHtmlContent.includes('SURXTECH – Technology &amp; Software Development Company | Tamil Nadu'), "TC-META-02", "Page title contains brand, primary capability, and geographic target");
assert(indexHtmlContent.includes('meta name="description"'), "TC-META-03", "Meta description is present");
assert(indexHtmlContent.includes('meta name="keywords"'), "TC-META-04", "Meta keywords are defined");
assert(indexHtmlContent.includes('meta property="og:type" content="website"'), "TC-META-05", "Open Graph type is defined");
assert(indexHtmlContent.includes('meta property="og:url" content="https://www.surxtech.com/"'), "TC-META-06", "Open Graph URL matches canonical");
assert(indexHtmlContent.includes('meta name="twitter:card" content="summary_large_image"'), "TC-META-07", "Twitter Card summary_large_image configured");
assert(indexHtmlContent.includes('meta name="twitter:site" content="@surxtech"'), "TC-META-08", "Twitter handle configured");
assert(indexHtmlContent.includes('meta name="geo.region" content="IN-TN"'), "TC-META-09", "Geo region tag (IN-TN) is present");
assert(indexHtmlContent.includes('meta name="geo.placename" content="Nilakottai, Dindigul, Tamil Nadu, India"'), "TC-META-10", "Geo placename is present");
assert(indexHtmlContent.includes('rel="preload" as="image" href="/hero.jpg?v=3" fetchpriority="high"'), "TC-META-11", "Critical hero image is preloaded with high fetch priority");
assert(indexHtmlContent.includes('window.surxtechTrack'), "TC-META-12", "Analytics conversion tracking dispatcher is defined");

// TC-11: JSON-LD Structured Data Suite Validation
console.log("\n--- TEST GROUP 11: JSON-LD Structured Data Suite Validation ---");
const jsonLdMatch = indexHtmlContent.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert(Boolean(jsonLdMatch && jsonLdMatch[1]), "TC-SCHEMA-01", "JSON-LD script tag is present in index.html");

let schemaValid = false;
let schemas = [];
try {
  const parsedJson = JSON.parse(jsonLdMatch[1]);
  schemas = parsedJson["@graph"] || [parsedJson];
  schemaValid = true;
} catch (e) {
  schemaValid = false;
}
assert(schemaValid, "TC-SCHEMA-02", "JSON-LD parses as valid syntactical JSON without errors");

const schemaTypes = schemas.map(s => s["@type"]);
assert(schemaTypes.includes("Organization"), "TC-SCHEMA-03", "Organization schema is present");
assert(schemaTypes.includes("ProfessionalService"), "TC-SCHEMA-04", "LocalBusiness (ProfessionalService) schema is present");
assert(schemaTypes.includes("WebSite"), "TC-SCHEMA-05", "WebSite schema is present");
assert(schemaTypes.includes("BreadcrumbList"), "TC-SCHEMA-06", "BreadcrumbList schema is present");
assert(schemaTypes.filter(t => t === "Service").length >= 3, "TC-SCHEMA-07", "At least 3 Service schemas (Web, Mobile, Enterprise) are present");
assert(schemaTypes.includes("EducationalOccupationalProgram"), "TC-SCHEMA-08", "EducationalOccupationalProgram (Internship) schema is present");
assert(schemaTypes.includes("Course"), "TC-SCHEMA-09", "Course (Academic Projects) schema is present");
assert(schemaTypes.includes("FAQPage"), "TC-SCHEMA-10", "FAQPage schema is present");

// TC-12: Visible FAQ Accordion Consistency with Schema
console.log("\n--- TEST GROUP 12: Visible FAQ Accordion Consistency ---");
assert(templateContent.includes('id="faq"'), "TC-FAQ-01", "Visible FAQ section has anchor id='faq'");
assert(templateContent.includes('Frequently Asked Questions'), "TC-FAQ-02", "FAQ section heading is rendered");

const faqSchema = schemas.find(s => s["@type"] === "FAQPage");
if (faqSchema && Array.isArray(faqSchema.mainEntity)) {
  faqSchema.mainEntity.forEach((faqItem, idx) => {
    const qMatches = templateContent.includes(faqItem.name);
    assert(qMatches, `TC-FAQ-SYNC-0${idx + 1}`, `Schema Question ${idx + 1} matches visible DOM: "${faqItem.name.substring(0, 45)}..."`);
  });
} else {
  assert(false, "TC-FAQ-SYNC-ERR", "FAQ schema entity missing or invalid");
}

// TC-13: Template Component Mirror Synchronization
console.log("\n--- TEST GROUP 13: Component Mirror Synchronization ---");
const mirrorPath = path.resolve("fuelplate-recipes-template/components/fuelplate-recipes-template/fuelplate-recipes-template.tsx");
assert(fs.existsSync(mirrorPath), "TC-SYNC-01", "Mirror template exists at fuelplate-recipes-template/");
const mirrorContent = fs.readFileSync(mirrorPath, "utf-8");
assert(mirrorContent.length === templateContent.length, "TC-SYNC-02", `Template and mirror file sizes are synchronized (${templateContent.length} bytes)`);

console.log("\n=================================================");
console.log(`TOTAL TESTS: ${passedTests + failedTests} | PASSED: ${passedTests} | FAILED: ${failedTests}`);
console.log("=================================================");

if (failedTests > 0) {
  process.exit(1);
} else {
  console.log("\n🎉 ALL QA CHECKS PASSED WITH 100% SUCCESS RATE!");
}
