"use client"

// Fuelplate Recipes Template: a landing page for a meal-planning app built for
// athletes. Warm paper background, light editorial serif, sage pills, real food
// photography, and a phone that actually works.
//
// - Hero: a full-bleed photo that folds into a rounded card as you scroll, a
//   headline that rises word by word, and a floating "today's plate" widget.
// - Features: three hand-drawn SVG illustrations (sneaker, beet, salmon).
// - Planner: a pinned scene. Scrolling walks the tabs (plan your week, grocery
//   list, swap recipes) and morphs the phone between three working screens.
// - Showcase: a coverflow of dishes you can drag, swipe, click or arrow through,
//   with a heart that saves to the nav.
// - Bento: live recipe search with filters, a nutrient marquee, diet toggles
//   that count matching recipes, and testimonials.
// - Cook: a step-by-step cooking mode with a real timer, a servings stepper
//   that rescales the ingredients, and a metric / imperial switch.
// - Categories, resources (filterable), a scroll-scrubbed call to action and
//   a footer.
//
// Motion is GSAP with ScrollTrigger. Under prefers-reduced-motion nothing is
// hidden, pinned or scrubbed: the page is simply there.
//
// The default photographs are from Unsplash (Unsplash License), served by its
// CDN at the width each slot needs. Every picture and every string is a prop.
import * as React from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger)

/** A photograph. */
export type FptShot = {
  /** Any image URL. Unsplash URLs get a responsive srcset automatically. */
  src: string
  alt?: string
  /** Shown while it loads, and if it fails. */
  tone?: string
  /** CSS object-position. */
  focus?: string
}

export type FptDish = {
  id: string
  name: string
  image: FptShot
  /** Minutes. */
  time: number
  kcal: number
  /** Grams. */
  protein: number
  carbs: number
  fat: number
  /** "Breakfast", "Lunch", "Dinner", "Snack", "Dessert". */
  course?: string
  /** "vegan", "vegetarian", "gluten-free", "dairy-free", "high-protein"... */
  tags?: string[]
}

export type FptTestimonial = { quote: string; name: string; role: string; image?: FptShot }

export type FptIngredient = {
  name: string
  /** For the recipe's base servings. */
  qty: number
  /** "g", "ml", "tbsp", "tsp" or "pc". Grams and millilitres convert to imperial. */
  unit: string
}

export type FptRecipe = {
  name: string
  image: FptShot
  time: number
  kcal: number
  servings: number
  ingredients: FptIngredient[]
  /** Cooking mode. `minutes` adds a timer to the step. */
  steps: { title: string; text: string; minutes?: number }[]
}

export type FptCategory = { name: string; count: number; image: FptShot; href?: string }

export type FptArticle = {
  id: string
  title: string
  kind: "Blog" | "Knowledge" | "Podcasts"
  date: string
  read: string
  image: FptShot
  href?: string
}

export type FptPlanTab = {
  tab: string
  eyebrow: string
  title: string
  text: string
  points: string[]
}

export type FptLink = { label: string; href?: string }

export type FptPalette = { accent: string; soft: string; ink?: string }

export type FptProps = {
  brand?: string
  tagline?: string
  nav?: FptLink[]
  hero?: { title: string; text: string; cta: string; image: FptShot; eyebrow?: string } | null
  features?: { title: string; text: string }[] | null
  planner?: FptPlanTab[] | null
  /** Daily calorie target shown on the planner phone. */
  target?: number
  showcase?: { title: string; text: string } | null
  dishes?: FptDish[]
  bento?: { title: string; text: string } | null
  nutrients?: string[]
  testimonials?: FptTestimonial[]
  cook?: { title: string } | null
  recipe?: FptRecipe
  categories?: { title: string; items: FptCategory[] } | null
  resources?: { title: string; items: FptArticle[] } | null
  cta?: { title: string; text: string; button: string } | null
  footer?: { columns: { title: string; links: FptLink[] }[]; social: FptLink[]; note: string } | null
  palette?: "sage" | "clay" | "ocean" | "plum" | FptPalette
  theme?: "system" | "light" | "dark"
  /** Instrument Serif + Inter from Google Fonts. `null` uses the system stacks. */
  fontHref?: string | null
  /** Links in the download sheet. */
  appStoreHref?: string
  playStoreHref?: string
  onDownload?: () => unknown
  /** Return or resolve `false`, or throw, to show an error. Without it, sending is simulated. */
  onRequestLink?: (email: string) => unknown
  onSave?: (dish: FptDish, saved: boolean) => unknown
  /** A definite floor for the hero. */
  height?: string
  className?: string
  onSubmitContact?: (data: { name: string; email: string; phone: string; service: string; message: string }) => unknown
}

// #region content
const U = "https://images.unsplash.com/photo-"

const shot = (id: string, alt: string, tone: string, focus?: string): FptShot => ({ src: U + id, alt, tone, focus })

const DEFAULT_DISHES: FptDish[] = [
  { id: "webdev", name: "Website Development", image: { src: "/website-development.jpg?v=purple", alt: "Website Development - Modern Websites for Modern Brands", tone: "#7c3aed" }, time: 14, kcal: 99, protein: 100, carbs: 95, fat: 98, course: "Frontend & Fullstack", tags: ["web", "high-performance", "responsive", "seo-optimized"] },
  { id: "appdev", name: "App Development", image: { src: "/app-development.jpg?v=purple", alt: "App Development - Native iOS & Android Solutions", tone: "#7c3aed" }, time: 21, kcal: 99, protein: 98, carbs: 90, fat: 96, course: "iOS & Android", tags: ["mobile", "native", "cross-platform", "flutter-react"] },
  { id: "webapp", name: "Business Applications", image: { src: "/business-application.jpg?v=purple", alt: "Business Applications - Enterprise Web Apps & SaaS Platforms", tone: "#7c3aed" }, time: 30, kcal: 99, protein: 100, carbs: 96, fat: 99, course: "Enterprise Cloud", tags: ["web", "custom", "scalable", "secure"] },
  { id: "ecommerce", name: "E-Commerce Website", image: { src: "/ecommerce-website.jpg?v=purple", alt: "E-Commerce Website - High-Converting Digital Stores", tone: "#7c3aed" }, time: 14, kcal: 99, protein: 96, carbs: 94, fat: 98, course: "Digital Commerce", tags: ["web", "custom", "payments", "high-conversion"] },
  { id: "custom", name: "CRM & ERP Systems", image: { src: "/crm-systems.jpg?v=purple", alt: "CRM & ERP Systems - Centralized Customer & Workflow Engine", tone: "#7c3aed" }, time: 28, kcal: 99, protein: 100, carbs: 98, fat: 100, course: "Workflow Systems", tags: ["custom", "cloud", "tailored", "microservices"] },
  { id: "uiux", name: "UI/UX Product Design", image: { src: "/ui-ux-design.jpg?v=purple", alt: "UI/UX Product Design - Intuitive Interfaces & Seamless Experiences", tone: "#7c3aed" }, time: 10, kcal: 100, protein: 95, carbs: 98, fat: 92, course: "Design Systems", tags: ["design", "figma", "mobile", "user-research"] },
  { id: "cloud", name: "Cloud Solutions & DevOps", image: { src: "/cloud-devops.jpg?v=purple", alt: "Cloud Solutions & DevOps - Scalable Infrastructure & 99.99% Uptime", tone: "#7c3aed" }, time: 7, kcal: 99, protein: 99, carbs: 99, fat: 99, course: "Infrastructure", tags: ["cloud", "aws", "docker", "ci-cd-pipelines"] },
  { id: "ai", name: "AI & Machine Learning", image: { src: "/ai-machine-learning.jpg?v=purple", alt: "AI & Machine Learning - Intelligent Automation & Neural Systems", tone: "#7c3aed" }, time: 21, kcal: 98, protein: 99, carbs: 97, fat: 95, course: "Intelligent Systems", tags: ["ai", "automation", "custom", "neural-networks"] },
]

const DEFAULT_TESTIMONIALS: FptTestimonial[] = [
  { quote: "surxtech transformed our digital workflow with a custom web application that reduced processing time by 60%. Outstanding engineering team!", name: "Daniel R.", role: "CTO, FinScale Technologies", image: shot("1500648767791-00dcc994a43e", "Portrait of Daniel R., CTO", "#1e293b") },
  { quote: "From our cross-platform mobile app to our cloud backend, surxtech delivered on time with unmatched code quality and precision.", name: "Mariana K.", role: "Founder, NovaHealth App", image: shot("1573496359142-b8d87734a5a2", "Portrait of Mariana K., Founder", "#1e293b") },
  { quote: "Working with surxtech was a game-changer. They built our modern e-commerce web platform and scaled it seamlessly through peak traffic.", name: "Samantha L.", role: "Head of Digital, RetailPrime", image: shot("1580489944761-15a19d654956", "Portrait of Samantha L., Head of Digital", "#1e293b") },
]

const DEFAULT_RECIPE: FptRecipe = {
  name: "Cloud Web Application Architecture",
  image: { src: "/business-application.jpg?v=purple", alt: "Business Applications & Cloud Architecture", tone: "#7c3aed" },
  time: 14,
  kcal: 100,
  servings: 1,
  ingredients: [
    { name: "React / Next.js Frontend", qty: 1, unit: "stack" },
    { name: "Node.js / Python API Backend", qty: 1, unit: "cluster" },
    { name: "PostgreSQL Database Model", qty: 1, unit: "cluster" },
    { name: "AWS Cloud & Docker DevOps", qty: 1, unit: "infra" },
    { name: "Tailwind & Design System", qty: 1, unit: "theme" },
  ],
  steps: [
    { title: "Discovery & Planning", text: "Analyze business requirements, core user journeys, and architectural roadmap." },
    { title: "UI/UX System Design", text: "Develop interactive wireframes, component design systems, and responsive prototypes." },
    { title: "Full-Stack Development", text: "Implement frontend interfaces, backend microservices, and secure API endpoints with CI/CD." },
    { title: "Automated QA & Security", text: "Run comprehensive regression tests, penetration testing, and performance load audits." },
    { title: "Production Deployment", text: "Deploy to scalable cloud infrastructure with automated monitoring, SSL, and 99.9% uptime." },
  ],
}

const DEFAULT_CATEGORIES: FptCategory[] = [
  { name: "Website Development", count: 48, href: "#service", image: { src: "/cat-webdev.jpg?v=purple", alt: "Website Development Services by SURXTECH in Dindigul, Tamil Nadu", tone: "#7c3aed" } },
  { name: "App Development", count: 35, href: "#project", image: { src: "/cat-appdev.jpg?v=purple", alt: "Android & iOS Mobile App Development by SURXTECH", tone: "#7c3aed" } },
  { name: "Business Applications", count: 24, href: "#project", image: { src: "/cat-webapp.jpg?v=purple", alt: "Custom Enterprise Business Applications & Web Portals", tone: "#7c3aed" } },
  { name: "E-Commerce Stores", count: 26, href: "#project", image: { src: "/cat-ecommerce.jpg?v=purple", alt: "E-Commerce Website & Online Store Development by SURXTECH", tone: "#7c3aed" } },
  { name: "CRM & ERP Systems", count: 31, href: "#project", image: { src: "/cat-crm.jpg?v=purple", alt: "Custom CRM & ERP Business Management Software", tone: "#7c3aed" } },
  { name: "UI/UX Product Design", count: 42, href: "#service", image: { src: "/cat-uiux.jpg?v=purple", alt: "UI/UX Product Design & Interactive Figma Systems", tone: "#7c3aed" } },
  { name: "Cloud & DevOps", count: 29, href: "#service", image: { src: "/cat-cloud.jpg?v=purple", alt: "Cloud Infrastructure & DevOps Architecture by SURXTECH", tone: "#7c3aed" } },
  { name: "AI & Machine Learning", count: 31, href: "#service", image: { src: "/cat-ai.jpg?v=purple", alt: "Artificial Intelligence & Business Automation Solutions", tone: "#7c3aed" } },
]

const DEFAULT_ARTICLES: FptArticle[] = [
  { id: "a1", title: "surxtech Cloud Architecture 2.0 Released", kind: "Blog", date: "2026-02-21", read: "3 min read", image: shot("1551288049-bebda4e38f71", "Cloud architecture dashboard", "#1e3a8a") },
  { id: "a2", title: "Microservices vs Modular Monoliths for High-Growth Startups", kind: "Knowledge", date: "2026-03-14", read: "7 min read", image: shot("1555066931-4365d14bab8c", "Software engineering code", "#0f172a") },
  { id: "a3", title: "Securing REST & GraphQL APIs Against Modern Cyber Threats", kind: "Knowledge", date: "2026-04-02", read: "5 min read", image: shot("1563986768609-322da13575f3", "Cybersecurity and encryption", "#064e3b") },
  { id: "a4", title: "Building Scalable Cross-Platform Mobile Apps with React Native & Flutter", kind: "Podcasts", date: "2026-05-09", read: "32 min listen", image: shot("1551650975-87deedd944c3", "Mobile development setup", "#0284c7") },
  { id: "a5", title: "10 DevOps Best Practices to Achieve 99.99% Uptime with Docker & AWS", kind: "Blog", date: "2026-06-18", read: "6 min read", image: shot("1451187580459-43490279c0fa", "DevOps cloud servers", "#0369a1") },
  { id: "a6", title: "Enterprise AI Integration: From LLM Prototyping to Production Workflows", kind: "Podcasts", date: "2026-07-01", read: "45 min listen", image: shot("1677442136019-21780ecad995", "AI neural network visual", "#7c3aed") },
]

const DEFAULT_PLANNER: FptPlanTab[] = [
  { tab: "Sprint Roadmap", eyebrow: "Agile Delivery", title: "Engineered with Precision", text: "Track your project sprints, monitor delivery velocity, and see exactly how your digital application evolves. Every milestone brings your software closer to production.", points: ["Track velocity and milestone deliverables sprint-by-sprint", "Align tech architecture with business release schedules"] },
  { tab: "Tech Deliverables", eyebrow: "Architecture Checklist", title: "Full-Stack Capabilities", text: "Every system module rolls into a clear architectural deliverable list, categorized by layer. Keep track of all completed components and security compliances.", points: ["Modular architecture organized across every layer", "Frontend, backend and cloud components tracked seamlessly"] },
  { tab: "Modular Integration", eyebrow: "Custom Integrations", title: "Flexible Tech Architecture", text: "Need a different cloud provider or database? Seamlessly adapt any service component without disrupting your core architecture or system performance.", points: ["Interchangeable microservices with zero downtime", "Your project timeline and scale stay rock-solid"] },
]

const DEFAULT_NUTRIENTS = [
  "React",
  "TypeScript",
  "Node.js",
  "Next.js",
  "Python",
  "Flutter",
  "AWS Cloud",
  "Docker",
  "PostgreSQL",
  "GraphQL",
  "Tailwind CSS",
  "Kubernetes",
  "MongoDB",
  "Redis",
  "Android SDK",
  "Swift iOS",
  "REST APIs",
  "Microservices",
  "CI/CD",
  "Cybersecurity"
]

const DEFAULT_PLAN = [
  { day: "Mon", training: "Sprint Planning & Scoping", meals: ["webdev", "appdev", "webapp"] },
  { day: "Tue", training: "UI/UX & Interactive Design", meals: ["uiux", "webdev", "custom"] },
  { day: "Wed", training: "Backend API & Database Setup", meals: ["cloud", "webapp", "ai"] },
  { day: "Thu", training: "Core Feature Development", meals: ["webdev", "appdev", "ecommerce"] },
  { day: "Fri", training: "Security Audit & Code Review", meals: ["cloud", "custom", "uiux"] },
  { day: "Sat", training: "CI/CD Pipeline & Staging", meals: ["cloud", "custom", "ecommerce"] },
  { day: "Sun", training: "Production Deployment & Uptime", meals: ["webapp", "cloud", "webdev"] },
]

const DEFAULT_GROCERIES = [
  { aisle: "Frontend & UI Layer", items: ["Responsive Next.js Interface", "Tailwind UI Design System", "Figma Interactive Prototypes", "Cross-Platform Flutter/React Native", "State Management & Optimistic UI"] },
  { aisle: "Backend & Microservices", items: ["Node.js / Python API Gateway", "PostgreSQL Relational DB Cluster", "Redis In-Memory Caching", "GraphQL & REST Endpoints", "Role-Based Auth & JWT Security"] },
  { aisle: "Cloud & DevOps Infrastructure", items: ["AWS Multi-AZ Cloud Hosting", "Docker Containerization", "Automated CI/CD Pipelines", "SSL & DDoS Enterprise Protection", "24/7 Health Monitoring & Alerts"] },
]

const DEFAULT_FOOTER = {
  columns: [
    {
      title: "Services",
      links: [
        { label: "Web Development", href: "#service" },
        { label: "Mobile Apps", href: "#project" },
        { label: "Cloud & DevOps", href: "#internship" },
        { label: "UI/UX Design", href: "#service" },
        { label: "CRM & ERP Software", href: "#project" },
        { label: "Custom Software", href: "#project" },
      ],
    },
    {
      title: "Platforms",
      links: [
        { label: "Web & SaaS", href: "#project" },
        { label: "iOS & Android", href: "#project" },
        { label: "Student Internships", href: "#internship" },
        { label: "AI & Machine Learning", href: "#service" },
      ],
    },
    {
      title: "Contact",
      links: [
        { label: "+91 93425 53805", href: "tel:+919342553805" },
        { label: "surxtech@gmail.com", href: "mailto:surxtech@gmail.com" },
        { label: "Nilakottai, Dindigul", href: "#contact" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About SURXTECH", href: "#about" },
        { label: "FAQ", href: "#faq" },
        { label: "Contact Us", href: "#contact" },
      ],
    },
  ],
  social: [
    { label: "Instagram", href: "https://instagram.com/surxtech" },
    { label: "GitHub", href: "https://github.com/Thirukarthikj" },
    { label: "WhatsApp", href: "https://wa.me/919342553805" },
  ],
  note: "SURXTECH · Main Road, Nilakottai, Dindigul, Tamil Nadu 624208 · +91 93425 53805 · surxtech@gmail.com",
}

const PALETTES = {
  sage: { accent: "#7c3aed", soft: "#ede9fe", ink: "#0f172a" },
  clay: { accent: "#9c4528", soft: "#f3d9c8", ink: "#1f1814" },
  ocean: { accent: "#1d4e7a", soft: "#d3e2f3", ink: "#141a22" },
  plum: { accent: "#6a2f5e", soft: "#ecd6e6", ink: "#1e151c" },
}

const DEFAULT_FONT = "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&display=swap"
// #endregion content

// #region logic
function resolvePalette(p: string | FptPalette | undefined): FptPalette {
  if (p && typeof p === "object") return { ink: "#1b1d18", ...p }
  const table = PALETTES as { [k: string]: FptPalette }
  return table[typeof p === "string" && p ? p : "sage"] || PALETTES.sage
}

/** Unsplash URLs sized for the slot; any other URL passes through. */
function sized(src: string, w: number, h?: number) {
  if (!src.startsWith("https://images.unsplash.com/")) return src
  const base = src.split("?")[0]
  return base + "?auto=format&fit=crop&q=75&w=" + w + (h ? "&h=" + h : "")
}

function srcSet(src: string, max: number) {
  if (!src.startsWith("https://images.unsplash.com/")) return ""
  return [480, 800, 1200, 1800, 2400].filter((w) => w <= max).map((w) => sized(src, w) + " " + w + "w").join(", ")
}

/** Shortest signed distance from `pos` to card `i` on a ring of `n`. */
function wrapOffset(i: number, pos: number, n: number) {
  if (n <= 0) return 0
  let d = (i - pos) % n
  if (d > n / 2) d -= n
  if (d < -n / 2) d += n
  return d
}

function mod(a: number, n: number) {
  return ((a % n) + n) % n
}

/** Where a coverflow card sits `d` steps from the centre. `unit` is the step in px. */
function cardPose(d: number, unit: number, spread = 1) {
  const a = Math.abs(d)
  const near = Math.max(0, 1 - a)
  const scale = 1 + 0.34 * near
  // the centre card is wider, so its neighbours make room for it
  const x = Math.sign(d) * (a * unit + Math.min(a, 1) * unit * 0.2) * spread
  const opacity = a > 3.6 ? 0 : Math.min(1, Math.max(0, 3.6 - a))
  return { x: Math.round(x * 10) / 10, y: Math.round(-18 * near * 10) / 10, scale: Math.round(scale * 1000) / 1000, opacity, zIndex: 100 - Math.round(a * 10) }
}

/** Which planner tab a pinned scroll progress (0..1) lands on. */
function tabAt(progress: number, n: number) {
  if (n <= 1) return 0
  return Math.min(n - 1, Math.max(0, Math.floor(progress * n)))
}

function fold(s: string) {
  return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
}

const FILTERS = {
  protein: (d: FptDish) => d.protein >= 30,
  quick: (d: FptDish) => d.time <= 20,
  lowcarb: (d: FptDish) => d.carbs <= 30,
  plant: (d: FptDish) => (d.tags || []).includes("vegetarian"),
}

/** Every word of the query (any order, any case, accents folded) and every active filter. */
function filterDishes(list: FptDish[], query: string, active: string[]) {
  const words = fold(query).split(/\s+/).filter(Boolean)
  const table = FILTERS as { [k: string]: (d: FptDish) => boolean }
  return list.filter((d) => {
    const hay = fold([d.name, d.course || "", ...(d.tags || [])].join(" "))
    return words.every((w) => hay.includes(w)) && active.every((k) => !table[k] || table[k](d))
  })
}

/** Dishes carrying every tag. */
function withTags(list: FptDish[], tags: string[]) {
  return list.filter((d) => tags.every((t) => (d.tags || []).includes(t)))
}

/** 0..100, how close two dishes' macros are, weighted towards protein. */
function macroMatch(a: FptDish, b: FptDish) {
  const rel = (x: number, y: number) => Math.min(1, Math.abs(x - y) / Math.max(x, y, 1))
  const miss = rel(a.kcal, b.kcal) * 0.3 + rel(a.protein, b.protein) * 0.4 + rel(a.carbs, b.carbs) * 0.15 + rel(a.fat, b.fat) * 0.15
  return Math.round((1 - miss) * 100)
}

function swapsFor(current: FptDish, list: FptDish[], count = 3) {
  return list
    .filter((d) => d.id !== current.id)
    .map((d) => ({ dish: d, match: macroMatch(current, d) }))
    .sort((a, b) => b.match - a.match || a.dish.name.localeCompare(b.dish.name))
    .slice(0, count)
}

function dayTotals(ids: string[], list: FptDish[]) {
  const t = { kcal: 0, protein: 0, carbs: 0, fat: 0 }
  for (const id of ids) {
    const d = list.find((x) => x.id === id)
    if (!d) continue
    t.kcal += d.kcal
    t.protein += d.protein
    t.carbs += d.carbs
    t.fat += d.fat
  }
  return t
}

const FRACTIONS = ["", "¼", "½", "¾"]

/** 1.5 -> "1½", 0.25 -> "¼", rounded to the nearest quarter. */
function quarter(n: number) {
  const q = Math.round(n * 4)
  const whole = Math.floor(q / 4)
  const frac = FRACTIONS[q % 4]
  if (!whole && !frac) return "0"
  return (whole ? String(whole) : "") + frac
}

function trim(n: number, digits: number) {
  return String(Number(n.toFixed(digits)))
}

/** An ingredient amount for `servings`, in metric or imperial. */
function amount(ing: FptIngredient, base: number, servings: number, system: "metric" | "imperial") {
  const q = (ing.qty * servings) / Math.max(1, base)
  if (ing.unit === "g") {
    if (system === "metric") return q >= 1000 ? trim(q / 1000, 2) + " kg" : Math.round(q) + " g"
    const oz = q / 28.349523125
    return oz >= 16 ? trim(oz / 16, 2) + " lb" : trim(oz, oz < 10 ? 2 : 1) + " oz"
  }
  if (ing.unit === "ml") {
    if (system === "metric") return q >= 1000 ? trim(q / 1000, 2) + " l" : Math.round(q) + " ml"
    const cups = q / 236.5882365
    return cups >= 0.25 ? quarter(cups) + (cups > 1.125 ? " cups" : " cup") : trim(q / 29.5735, 1) + " fl oz"
  }
  if (ing.unit === "pc") return quarter(q)
  return quarter(q) + " " + ing.unit
}

/** A stable, made-up % daily value for a nutrient in a dish (placeholder data). */
function dailyValue(nutrient: string, dishId: string) {
  let h = 2166136261
  for (const ch of nutrient + "/" + dishId) h = Math.imul(h ^ ch.charCodeAt(0), 16777619)
  return 12 + (Math.abs(h) % 128)
}

function mmss(sec: number) {
  const s = Math.max(0, Math.round(sec))
  return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0")
}

function fmtDate(iso: string, locale = "en-US") {
  const [y, m, d] = iso.split("-").map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(locale, { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })
}

function nextIndex(i: number, key: string, n: number) {
  if (key === "ArrowRight" || key === "ArrowDown") return (i + 1) % n
  if (key === "ArrowLeft" || key === "ArrowUp") return (i - 1 + n) % n
  if (key === "Home") return 0
  if (key === "End") return n - 1
  return -1
}
// #endregion logic

const FPT_CSS = `
.fpt-root{--fpt-bg:#f3f1eb;--fpt-surface:#ebe8df;--fpt-card:#fbfaf6;--fpt-ink:#1b1d18;--fpt-muted:#6a6c63;--fpt-line:rgba(27,29,24,.1);--fpt-peach:#f8e2d1;--fpt-sage:#f5f3ff;--fpt-sky:#dce6f9;--fpt-shadow:0 1px 2px rgba(27,29,24,.06),0 12px 32px -12px rgba(27,29,24,.18);--fpt-serif:"Instrument Serif","Iowan Old Style","Palatino Linotype",Palatino,Georgia,serif;--fpt-sans:Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;position:relative;min-height:var(--fpt-h);background:var(--fpt-bg);color:var(--fpt-ink);font-family:var(--fpt-sans);font-size:15px;line-height:1.5;overflow-x:clip;-webkit-font-smoothing:antialiased;color-scheme:light}
.fpt-root[data-theme="dark"]{--fpt-bg:#11130f;--fpt-surface:#191c16;--fpt-card:#1f231c;--fpt-ink:#efede4;--fpt-muted:#a4a698;--fpt-line:rgba(239,237,228,.1);--fpt-peach:#33251c;--fpt-sage:#26123f;--fpt-sky:#1a2334;--fpt-shadow:0 1px 2px rgba(0,0,0,.4),0 18px 40px -16px rgba(0,0,0,.6);color-scheme:dark}
.fpt-root *,.fpt-root *::before,.fpt-root *::after{box-sizing:border-box}
.fpt-root :where(svg,img,canvas){display:block;max-width:none}
.fpt-root :where(h1,h2,h3,h4,p,ul,ol,figure,blockquote){margin:0;padding:0}
.fpt-root :where(ul,ol){list-style:none}
.fpt-root :where(button,input){font:inherit;color:inherit}
.fpt-root :where(button){background:none;border:0;padding:0;cursor:pointer}
.fpt-root :where(a){color:inherit;text-decoration:none}
.fpt-root :where(button,a,input,[tabindex]):focus-visible{outline:2px solid var(--fpt-accent);outline-offset:3px;border-radius:999px}
.fpt-serif{font-family:var(--fpt-serif);font-weight:400;letter-spacing:-.01em}
.fpt-h2{font-family:var(--fpt-serif);font-weight:400;font-size:clamp(34px,5vw,58px);line-height:1.02;letter-spacing:-.02em;text-wrap:balance}
.fpt-lede{color:var(--fpt-muted);max-width:44ch;font-size:14px}
.fpt-w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.08em;margin-bottom:-.08em}
.fpt-wi{display:inline-block;will-change:transform}
.fpt-wrap{width:min(1180px,100% - 32px);margin-inline:auto}
.fpt-sec{padding-block:clamp(72px,11vw,140px)}
.fpt-center{text-align:center;display:grid;justify-items:center;gap:14px}
.fpt-btn{display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 18px 0 14px;border-radius:999px;font-size:13px;font-weight:500;white-space:nowrap;transition:transform .25s cubic-bezier(.2,.8,.2,1),background .25s,box-shadow .25s}
.fpt-btn:hover{transform:translateY(-1px)}
.fpt-btn:active{transform:translateY(0) scale(.97)}
.fpt-btn-accent{background:linear-gradient(135deg, #7c3aed 0%, #9333ea 50%, #a855f7 100%);color:#fff;box-shadow:0 8px 24px -6px rgba(124,58,237,.65),0 0 16px rgba(168,85,247,.35);border:1px solid rgba(255,255,255,.25)}
.fpt-btn-accent:hover{background:linear-gradient(135deg, #6d28d9 0%, #8b5cf6 50%, #c084fc 100%);box-shadow:0 10px 28px -4px rgba(147,51,234,.8),0 0 22px rgba(192,132,252,.5)}
.fpt-btn-light{background:#fff;color:#1b1d18}
.fpt-btn-ghost{background:var(--fpt-card);color:var(--fpt-ink);box-shadow:inset 0 0 0 1px var(--fpt-line)}
.fpt-dot{width:8px;height:8px;border-radius:50%;background:currentColor;opacity:.9}
.fpt-chip{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 10px;border-radius:999px;font-size:11.5px;background:var(--fpt-card);box-shadow:inset 0 0 0 1px var(--fpt-line);color:var(--fpt-ink);white-space:nowrap;transition:background .2s,color .2s,box-shadow .2s}
.fpt-chip[aria-pressed="true"]{background:var(--fpt-accent);color:#fff;box-shadow:none}
.fpt-pic{position:relative;overflow:hidden;background:var(--tone,#ccc)}
.fpt-pic img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .6s ease,transform .8s cubic-bezier(.2,.8,.2,1)}
.fpt-pic[data-state="ok"] img{opacity:1}
.fpt-pic[data-state="failed"] img{display:none}
/* nav */
.fpt-navwrap{position:sticky;top:0;z-index:60;height:0}
.fpt-nav{position:absolute;left:50%;top:14px;transform:translateX(-50%);width:min(1180px,100% - 32px);display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;height:52px;padding:0 8px 0 18px;border-radius:999px;color:#181a16;background:rgba(255,255,255,.65);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);border:1px solid rgba(255,255,255,.7);box-shadow:0 4px 20px rgba(0,0,0,.04);transition:width .6s cubic-bezier(.2,.8,.2,1),background .4s,color .4s,box-shadow .4s,backdrop-filter .4s}
.fpt-nav[data-compact="true"]{width:min(860px,100% - 24px);background:color-mix(in srgb,var(--fpt-bg) 78%,transparent);color:var(--fpt-ink);box-shadow:0 0 0 1px var(--fpt-line),0 10px 30px -14px rgba(0,0,0,.25);-webkit-backdrop-filter:blur(16px) saturate(1.4);backdrop-filter:blur(16px) saturate(1.4)}
.fpt-nav-links{display:flex;gap:4px}
.fpt-nav-links a,.fpt-nav-links button{font-size:12.5px;padding:7px 11px;border-radius:999px;opacity:.86;transition:background .2s,opacity .2s}
.fpt-nav-links a:hover,.fpt-nav-links button:hover{opacity:1;background:color-mix(in srgb,currentColor 12%,transparent)}
.fpt-logo{display:flex;align-items:center;gap:9px;font-weight:600;font-size:16px;letter-spacing:-.02em}
.fpt-brand-logo{border-radius:4px;transition:transform .2s ease}
.fpt-logo:hover .fpt-brand-logo{transform:scale(1.06)}
.fpt-root[data-theme="dark"] .fpt-brand-logo{filter:drop-shadow(0 0 3px rgba(255,255,255,.25))}
.fpt-nav-end{display:flex;justify-content:flex-end;align-items:center;gap:6px}
.fpt-iconbtn{position:relative;display:grid;place-items:center;width:36px;height:36px;border-radius:50%;transition:background .2s}
.fpt-iconbtn:hover{background:color-mix(in srgb,currentColor 12%,transparent)}
.fpt-badge{position:absolute;top:2px;right:0;min-width:16px;height:16px;padding:0 4px;border-radius:99px;background:var(--fpt-accent);color:#fff;font-size:10px;font-weight:600;display:grid;place-items:center}
.fpt-menu-btn{display:none}
.fpt-sheet{position:absolute;top:74px;left:50%;transform:translateX(-50%);width:calc(100% - 24px);padding:10px;border-radius:24px;background:var(--fpt-card);color:var(--fpt-ink);box-shadow:var(--fpt-shadow),0 0 0 1px var(--fpt-line);display:grid;gap:2px;animation:fpt-drop .35s cubic-bezier(.2,.8,.2,1)}
.fpt-sheet a,.fpt-sheet button{padding:12px 14px;border-radius:14px;text-align:left;font-size:15px}
.fpt-sheet a:hover,.fpt-sheet button:hover{background:var(--fpt-surface)}
@keyframes fpt-drop{from{opacity:0;transform:translate(-50%,-8px) scale(.98)}}
/* hero */
.fpt-hero{position:relative;min-height:var(--fpt-h);display:flex;align-items:center;justify-content:center}
.fpt-hero-frame{position:absolute;inset:0;overflow:hidden;background:#edf0f2;will-change:clip-path}
.fpt-hero-img{position:absolute;inset:-6% 0 0 0}
.fpt-hero-img .fpt-pic{position:absolute;inset:0}
.fpt-hero-frame::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,255,255,.2) 0%,rgba(255,255,255,0) 30%,rgba(255,255,255,.05) 60%,rgba(255,255,255,.4) 100%);pointer-events:none}
.fpt-hero-badge{display:inline-flex;align-items:center;gap:8px;padding:6px 18px;border-radius:999px;background:rgba(124,58,237,0.35);border:1px solid rgba(192,132,252,0.6);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);color:#ffffff;font-size:clamp(11px,1.1vw,13px);font-weight:700;text-transform:uppercase;letter-spacing:0.12em;box-shadow:0 0 30px rgba(139,92,246,0.45);margin:0 auto 2px auto}
.fpt-hero-copy{position:relative;z-index:2;align-self:center;justify-self:center;text-align:center;color:#181a16;padding:clamp(60px,10vh,110px) 16px clamp(40px,8vh,80px);display:grid;justify-items:center;gap:16px;max-width:960px;width:100%;margin:auto}
.fpt-hero h1{font-family:var(--fpt-serif);font-weight:400;font-size:clamp(44px,7.4vw,92px);line-height:.98;letter-spacing:-.025em;color:#181a16;text-shadow:0 2px 30px rgba(255,255,255,.9);text-align:center;width:100%;margin:0 auto}
.fpt-hero p{max-width:58ch;font-size:14px;color:#2c3027;opacity:.92;font-weight:500;text-shadow:0 1px 12px rgba(255,255,255,.85);text-align:center;margin:0 auto}
.fpt-plate{position:absolute;z-index:3;right:max(24px,6vw);top:28%;width:210px;padding:10px;border-radius:22px;color:#1b1d18;background:rgba(255,255,255,.72);-webkit-backdrop-filter:blur(18px) saturate(1.5);backdrop-filter:blur(18px) saturate(1.5);box-shadow:0 20px 50px -20px rgba(0,0,0,.5);display:grid;gap:8px}
.fpt-plate .fpt-pic{height:96px;border-radius:14px}
.fpt-plate b{font-size:12.5px;font-weight:600}
.fpt-plate small{font-size:10.5px;color:#55574f}
.fpt-plate-bars{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;font-size:9.5px;color:#55574f}
.fpt-bar{height:4px;border-radius:9px;background:rgba(27,29,24,.1);overflow:hidden;margin-top:3px}
.fpt-bar i{display:block;height:100%;border-radius:inherit;background:var(--fpt-accent);transform-origin:left}
.fpt-scrollcue{position:absolute;z-index:3;left:50%;bottom:20px;transform:translateX(-50%);width:22px;height:34px;border-radius:99px;box-shadow:inset 0 0 0 1.5px rgba(24,26,22,.5)}
.fpt-scrollcue::after{content:"";position:absolute;left:50%;top:7px;width:3px;height:7px;margin-left:-1.5px;border-radius:9px;background:#181a16;animation:fpt-cue 1.8s ease-in-out infinite}
@keyframes fpt-cue{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(12px)}}
/* features */
.fpt-feats{display:grid;grid-template-columns:repeat(3,1fr);gap:clamp(20px,4vw,56px);padding-block:clamp(64px,9vw,110px) clamp(40px,6vw,70px)}
.fpt-feat{display:grid;justify-items:center;text-align:center;gap:10px}
.fpt-feat-art{position:relative;width:150px;height:112px;display:grid;place-items:center}
.fpt-feat-art svg{transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.fpt-feat:hover .fpt-feat-art svg{transform:translateY(-6px) rotate(-4deg) scale(1.04)}
.fpt-feat h3{font-size:14px;font-weight:600}
.fpt-feat p{font-size:12.5px;color:var(--fpt-muted);max-width:30ch}
.fpt-tag{position:absolute;font-size:9.5px;font-weight:500;padding:3px 8px;border-radius:99px;background:var(--fpt-card);box-shadow:var(--fpt-shadow);white-space:nowrap}
/* planner */
.fpt-plan-outer{padding-inline:clamp(8px,1.4vw,18px)}
.fpt-plan{position:relative;border-radius:clamp(24px,3vw,40px);background:var(--fpt-surface);min-height:min(800px,calc(100svh - 88px));display:grid;align-content:center;padding:clamp(28px,4vw,48px) 0;overflow:hidden}
.fpt-tabs{position:relative;justify-self:center;display:inline-flex;gap:2px;padding:4px;border-radius:999px;background:var(--fpt-card);box-shadow:inset 0 0 0 1px var(--fpt-line);margin-bottom:clamp(24px,4vw,44px);max-width:calc(100% - 24px);overflow-x:auto;scrollbar-width:none}
.fpt-tab{position:relative;z-index:1;height:32px;padding:0 14px;border-radius:999px;font-size:12px;color:var(--fpt-muted);white-space:nowrap;transition:color .3s}
.fpt-tab[aria-selected="true"]{color:#fff}
.fpt-tab-ind{position:absolute;z-index:0;top:4px;height:32px;border-radius:999px;background:var(--fpt-accent);transition:left .5s cubic-bezier(.2,.8,.2,1),width .5s cubic-bezier(.2,.8,.2,1);overflow:hidden}
.fpt-tab-ind i{position:absolute;inset:0;background:rgba(255,255,255,.18);transform-origin:left;transform:scaleX(var(--fpt-tp,0))}
.fpt-plan-grid{display:grid;grid-template-columns:1fr auto;align-items:center;gap:clamp(24px,6vw,96px);padding-inline:clamp(20px,6vw,96px)}
.fpt-plan-copy{position:relative;display:grid}
.fpt-plan-pane{grid-area:1 / 1;display:grid;align-content:center;gap:14px;transition:opacity .5s,transform .6s cubic-bezier(.2,.8,.2,1),filter .5s}
.fpt-plan-pane[data-on="false"]{opacity:0;transform:translateY(18px);filter:blur(6px);pointer-events:none}
.fpt-eyebrow{display:flex;align-items:center;gap:8px;font-size:11.5px;color:var(--fpt-muted)}
.fpt-eyebrow i{width:3px;height:12px;border-radius:2px;background:var(--fpt-accent)}
.fpt-plan-copy h3{font-family:var(--fpt-serif);font-weight:400;font-size:clamp(32px,4vw,46px);line-height:1;letter-spacing:-.02em}
.fpt-plan-copy p{color:var(--fpt-muted);max-width:40ch;font-size:13.5px}
.fpt-points{display:grid;grid-template-columns:1fr 1fr;gap:18px;margin-top:22px;max-width:440px}
.fpt-points li{display:grid;gap:8px;font-size:12.5px}
.fpt-points svg{color:var(--fpt-accent)}
.fpt-plan-progress{display:flex;gap:6px;margin-top:10px}
.fpt-plan-progress span{height:3px;width:28px;border-radius:9px;background:var(--fpt-line);overflow:hidden}
.fpt-plan-progress span i{display:block;height:100%;background:var(--fpt-accent);transform-origin:left;transition:transform .3s}
/* phone */
.fpt-phone{position:relative;width:286px;height:584px;flex:none;border-radius:50px;padding:10px;background:linear-gradient(145deg,#2b2d2a,#0d0e0c);box-shadow:inset 0 0 0 1.5px #4a4c48,0 40px 80px -30px rgba(20,20,10,.55),0 10px 24px -12px rgba(0,0,0,.35)}
.fpt-phone::before{content:"";position:absolute;left:50%;top:20px;width:86px;height:24px;margin-left:-43px;border-radius:99px;background:#000;z-index:5}
.fpt-screen{position:relative;height:100%;border-radius:41px;overflow:hidden;background:#fbfaf6;color:#1b1d18;font-size:11px}
.fpt-root[data-theme="dark"] .fpt-screen{background:#181b15;color:#efede4}
.fpt-status{display:flex;justify-content:space-between;padding:16px 26px 0;font-size:11px;font-weight:600;height:44px}
.fpt-scr{position:absolute;inset:44px 0 0;padding:6px 14px 14px;display:grid;align-content:start;gap:10px;transition:opacity .45s,transform .6s cubic-bezier(.2,.8,.2,1),filter .45s}
.fpt-scr[data-on="false"]{opacity:0;transform:scale(.94) translateY(16px);filter:blur(4px);pointer-events:none;visibility:hidden;transition:opacity .45s,transform .6s cubic-bezier(.2,.8,.2,1),filter .45s,visibility 0s .6s}
.fpt-scr h4{font-size:17px;font-weight:600;letter-spacing:-.02em}
.fpt-days{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}
.fpt-day{display:grid;justify-items:center;gap:1px;padding:6px 0;border-radius:12px;font-size:9.5px;color:inherit;opacity:.7;transition:background .25s,color .25s,opacity .25s}
.fpt-day b{font-size:12px}
.fpt-day[aria-pressed="true"]{background:var(--fpt-accent);color:#fff;opacity:1}
.fpt-ring-row{display:grid;grid-template-columns:auto 1fr;gap:12px;align-items:center;padding:10px;border-radius:16px;background:var(--fpt-surface)}
.fpt-ring circle{transition:stroke-dashoffset .8s cubic-bezier(.2,.8,.2,1)}
.fpt-macros{display:grid;gap:5px;font-size:9.5px}
.fpt-macros .fpt-bar i{transition:transform .8s cubic-bezier(.2,.8,.2,1)}
.fpt-meal{display:grid;grid-template-columns:44px 1fr auto;gap:9px;align-items:center;padding:6px;border-radius:14px;background:var(--fpt-card);box-shadow:inset 0 0 0 1px var(--fpt-line)}
.fpt-meal .fpt-pic{width:44px;height:44px;border-radius:10px}
.fpt-meal small,.fpt-sub{font-size:9.5px;color:var(--fpt-muted)}
.fpt-train{display:flex;align-items:center;gap:6px;font-size:10px;padding:7px 10px;border-radius:12px;background:var(--fpt-soft-c);color:var(--fpt-ink)}
.fpt-check{display:flex;align-items:center;gap:9px;width:100%;padding:7px 2px;border-bottom:1px solid var(--fpt-line);text-align:left;font-size:11px}
.fpt-box{flex:none;width:17px;height:17px;border-radius:6px;box-shadow:inset 0 0 0 1.5px var(--fpt-line);display:grid;place-items:center;color:#fff;transition:background .25s,box-shadow .25s}
.fpt-check[aria-pressed="true"] .fpt-box{background:var(--fpt-accent);box-shadow:none}
.fpt-check[aria-pressed="true"] span{text-decoration:line-through;opacity:.5}
.fpt-box svg{transform:scale(0);transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.fpt-check[aria-pressed="true"] .fpt-box svg{transform:scale(1)}
.fpt-aisle{font-size:9.5px;font-weight:600;text-transform:uppercase;letter-spacing:.08em;color:var(--fpt-muted);margin-top:4px}
.fpt-swap-card{position:relative;border-radius:18px;overflow:hidden;background:var(--fpt-card);box-shadow:inset 0 0 0 1px var(--fpt-line)}
.fpt-swap-card .fpt-pic{height:150px}
.fpt-swap-body{padding:10px 12px;display:grid;gap:6px}
.fpt-macro-row{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;text-align:center;font-size:9px;color:var(--fpt-muted)}
.fpt-macro-row b{display:block;font-size:12px;color:var(--fpt-ink)}
.fpt-alt{display:grid;grid-template-columns:34px 1fr auto;gap:8px;align-items:center;width:100%;padding:5px;border-radius:12px;text-align:left;transition:background .2s}
.fpt-alt:hover{background:var(--fpt-surface)}
.fpt-alt .fpt-pic{width:34px;height:34px;border-radius:9px}
.fpt-match{font-size:9.5px;font-weight:600;color:var(--fpt-accent)}
.fpt-root[data-theme="dark"] .fpt-match{color:color-mix(in srgb,var(--fpt-accent) 40%,#fff)}
.fpt-tabbar{position:absolute;left:12px;right:12px;bottom:12px;height:46px;border-radius:99px;background:var(--fpt-card);box-shadow:0 6px 20px -8px rgba(0,0,0,.2),inset 0 0 0 1px var(--fpt-line);display:flex;justify-content:space-around;align-items:center;color:var(--fpt-muted)}
.fpt-tabbar span[data-on="true"]{color:var(--fpt-accent)}
@media (min-width:961px) and (max-height:860px){.fpt-plan .fpt-phone{scale:.84;margin-block:-46px}.fpt-tabs{margin-bottom:16px}}
/* showcase */
.fpt-flow{position:relative;height:clamp(330px,40vw,420px);margin-top:clamp(28px,5vw,56px);touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none;outline:none}
.fpt-flow:active{cursor:grabbing}
.fpt-card{position:absolute;left:50%;top:50%;width:var(--fpt-cw);height:calc(var(--fpt-cw) * 1.16);margin:calc(var(--fpt-cw) * -0.58) 0 0 calc(var(--fpt-cw) * -0.5);border-radius:18px;overflow:hidden;will-change:transform;box-shadow:0 18px 36px -22px rgba(30,25,10,.55)}
.fpt-card .fpt-pic{position:absolute;inset:0}
.fpt-card[data-center="true"]{box-shadow:0 30px 60px -26px rgba(30,25,10,.7)}
.fpt-card::after{content:"";position:absolute;inset:0;background:var(--fpt-bg);opacity:var(--fpt-fade,0);pointer-events:none}
.fpt-heart{position:absolute;top:8px;right:8px;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:rgba(255,255,255,.86);color:#1b1d18;transform:scale(0);transition:transform .35s cubic-bezier(.3,1.6,.5,1)}
.fpt-card[data-center="true"] .fpt-heart{transform:scale(1)}
.fpt-heart[aria-pressed="true"]{color:#d4413a}
.fpt-heart[aria-pressed="true"] svg{animation:fpt-pop .45s cubic-bezier(.3,1.6,.5,1)}
@keyframes fpt-pop{0%{transform:scale(.6)}60%{transform:scale(1.25)}100%{transform:scale(1)}}
.fpt-caption{display:grid;justify-items:center;gap:8px;margin-top:22px;min-height:64px}
.fpt-caption h3{font-size:15px;font-weight:500;animation:fpt-cap .5s cubic-bezier(.2,.8,.2,1)}
.fpt-caption div{display:flex;gap:6px;animation:fpt-cap .5s .05s cubic-bezier(.2,.8,.2,1) backwards}
@keyframes fpt-cap{from{opacity:0;transform:translateY(8px)}}
.fpt-pager{display:flex;justify-content:center;align-items:center;gap:10px;margin-top:18px}
.fpt-pager-dots{display:flex;align-items:center;gap:5px;padding:8px 10px;border-radius:99px;background:var(--fpt-surface)}
.fpt-pd{position:relative;width:6px;height:6px;border-radius:99px;background:color-mix(in srgb,var(--fpt-ink) 22%,transparent);overflow:hidden;transition:width .45s cubic-bezier(.2,.8,.2,1)}
.fpt-pd[aria-current="true"]{width:26px}
.fpt-pd[aria-current="true"] i{position:absolute;inset:0;background:var(--fpt-ink);transform-origin:left;animation:fpt-fill var(--fpt-dur,5s) linear forwards}
.fpt-pager[data-paused="true"] .fpt-pd i{animation-play-state:paused}
@keyframes fpt-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.fpt-round{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;background:var(--fpt-surface);transition:background .2s,transform .2s}
.fpt-round:hover{background:var(--fpt-line);transform:scale(1.06)}
/* internship */
.fpt-intern-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:24px}
@media (max-width:880px){.fpt-intern-grid{grid-template-columns:1fr}}
.fpt-intern-card{border-radius:24px;background:#ffffff;border:1px solid rgba(124,58,237,0.16);box-shadow:0 10px 30px -10px rgba(124,58,237,0.06);overflow:hidden;display:flex;flex-direction:column;transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s,border-color .3s}
.fpt-intern-card:hover{transform:translateY(-5px);box-shadow:0 24px 50px -12px rgba(124,58,237,0.18);border-color:rgba(124,58,237,0.4)}
.fpt-intern-img-box{position:relative;height:180px;width:100%;overflow:hidden;background:#0f172a}
.fpt-intern-img-box img{width:100%;height:100%;object-fit:cover;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.fpt-intern-card:hover .fpt-intern-img-box img{transform:scale(1.05)}
.fpt-intern-overlay{position:absolute;inset:0;background:linear-gradient(180deg,rgba(15,23,42,0.1) 0%,rgba(15,23,42,0.72) 100%)}
.fpt-intern-badge{position:absolute;top:16px;left:16px;display:flex;align-items:center;gap:8px}
.fpt-intern-track-tag{padding:5px 12px;border-radius:99px;background:rgba(124,58,237,0.92);backdrop-filter:blur(8px);color:#ffffff;font-size:11px;font-weight:700;letter-spacing:0.04em}
.fpt-intern-dur-tag{padding:5px 12px;border-radius:99px;background:rgba(255,255,255,0.22);backdrop-filter:blur(8px);color:#ffffff;font-size:11px;font-weight:600}
.fpt-intern-body{padding:26px;display:flex;flex-direction:column;flex-grow:1;gap:16px}
.fpt-intern-title{font-size:21px;font-weight:700;color:#0f172a;margin:0;line-height:1.3}
.fpt-intern-desc{font-size:13.5px;line-height:1.6;color:#475569;margin:0}
.fpt-intern-capstone{padding:12px 16px;border-radius:14px;background:rgba(124,58,237,0.05);border:1px dashed rgba(124,58,237,0.28);font-size:12.5px;color:#6d28d9;display:flex;align-items:center;gap:10px}
.fpt-intern-techs{display:flex;flex-wrap:wrap;gap:6px}
.fpt-intern-tech-pill{font-size:11px;font-weight:500;padding:4px 10px;border-radius:8px;background:#f8fafc;border:1px solid #e2e8f0;color:#334155}
.fpt-intern-footer{margin-top:auto;padding-top:18px;border-top:1px solid #f1f5f9;display:flex;justify-content:space-between;align-items:center}
.fpt-intern-btn{background:linear-gradient(135deg,#7c3aed,#9333ea);color:#ffffff;padding:9px 18px;border-radius:99px;font-size:12.5px;font-weight:600;border:none;cursor:pointer;box-shadow:0 6px 18px -4px rgba(124,58,237,0.45);transition:transform .2s,box-shadow .2s}
.fpt-intern-btn:hover{transform:translateY(-1px);box-shadow:0 8px 22px -3px rgba(124,58,237,0.6)}
.fpt-root[data-theme="dark"] .fpt-intern-card{background:var(--fpt-card);border-color:rgba(124,58,237,0.25);box-shadow:0 10px 30px -10px rgba(0,0,0,0.5)}
.fpt-root[data-theme="dark"] .fpt-intern-title{color:var(--fpt-ink)}
.fpt-root[data-theme="dark"] .fpt-intern-desc{color:var(--fpt-muted)}
.fpt-root[data-theme="dark"] .fpt-intern-capstone{background:rgba(124,58,237,0.12);border-color:rgba(124,58,237,0.35);color:#a855f7}
.fpt-root[data-theme="dark"] .fpt-intern-tech-pill{background:rgba(255,255,255,0.06);border-color:rgba(255,255,255,0.1);color:var(--fpt-ink)}
.fpt-root[data-theme="dark"] .fpt-intern-footer{border-top-color:var(--fpt-line)}
.fpt-root[data-theme="dark"] .fpt-intern-footer span{color:var(--fpt-muted)}
.fpt-root[data-theme="dark"] .fpt-intern-footer b{color:var(--fpt-ink)}
.fpt-root[data-theme="dark"] [data-anchor="internship"] > div{background:var(--fpt-surface) !important;border-color:var(--fpt-line) !important;box-shadow:0 30px 80px -20px rgba(0,0,0,0.6) !important}
.fpt-root[data-theme="dark"] [data-anchor="internship"] h2{color:var(--fpt-ink) !important}
.fpt-root[data-theme="dark"] [data-anchor="internship"] p{color:var(--fpt-muted) !important}
.fpt-root[data-theme="dark"] [data-anchor="brand"] > div{background:var(--fpt-surface) !important;border-color:var(--fpt-line) !important;box-shadow:0 25px 60px -15px rgba(0,0,0,0.6) !important}
.fpt-root[data-theme="dark"] [data-anchor="brand"] h2{color:var(--fpt-ink) !important}
.fpt-root[data-theme="dark"] [data-anchor="brand"] p{color:var(--fpt-muted) !important}
.fpt-root[data-theme="dark"] [data-anchor="brand"] div[style*="background: #ffffff"],
.fpt-root[data-theme="dark"] [data-anchor="brand"] div[style*="background:#ffffff"]{background:var(--fpt-card) !important;border-color:var(--fpt-line) !important;box-shadow:0 4px 20px -4px rgba(0,0,0,0.4) !important}
.fpt-root[data-theme="dark"] [data-anchor="brand"] b{color:var(--fpt-ink) !important}
/* whatsapp float */
.fpt-whatsapp-btn{position:fixed;bottom:clamp(20px,3.5vw,32px);right:clamp(20px,3.5vw,32px);z-index:9999;display:flex;align-items:center;justify-content:center;width:58px;height:58px;border-radius:50%;background:linear-gradient(135deg,#25D366 0%,#128C7E 100%);box-shadow:0 8px 24px -4px rgba(37,211,102,0.5),0 4px 12px rgba(0,0,0,0.18);color:#ffffff;text-decoration:none;transition:transform .25s cubic-bezier(.2,.8,.2,1),box-shadow .25s ease;cursor:pointer;animation:fpt-wa-pulse 3s infinite ease-in-out}
.fpt-whatsapp-btn:hover{transform:scale(1.1) translateY(-2px);box-shadow:0 12px 30px -4px rgba(37,211,102,0.7),0 6px 16px rgba(0,0,0,0.22) !important}
.fpt-whatsapp-btn:active{transform:scale(0.96) translateY(0) !important}
@keyframes fpt-wa-pulse{0%,100%{box-shadow:0 8px 24px -4px rgba(37,211,102,0.5),0 0 0 0 rgba(37,211,102,0.4)}50%{box-shadow:0 8px 24px -4px rgba(37,211,102,0.6),0 0 0 12px rgba(37,211,102,0)}}
.fpt-wa-tooltip{position:absolute;right:70px;background:#0f172a;color:#ffffff;font-size:12px;font-weight:600;padding:6px 12px;border-radius:8px;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,0.15);pointer-events:none;opacity:0;transform:translateX(8px);transition:opacity .2s,transform .2s}
.fpt-whatsapp-btn:hover .fpt-wa-tooltip{opacity:1;transform:translateX(0)}
/* bento */
.fpt-bento-head{display:flex;justify-content:space-between;align-items:end;gap:24px;flex-wrap:wrap;margin-bottom:clamp(24px,4vw,40px)}
.fpt-bento{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}
.fpt-tile{position:relative;min-width:0;border-radius:22px;background:var(--fpt-surface);padding:18px;overflow:hidden;display:grid;grid-template-columns:minmax(0,1fr);align-content:space-between;gap:14px;min-height:300px}
.fpt-tile-t{font-size:12.5px;color:var(--fpt-muted);max-width:38ch}
.fpt-tile-t b{color:var(--fpt-ink);font-weight:600}
.fpt-wide{grid-column:span 2}
.fpt-search{display:flex;align-items:center;gap:8px;height:38px;padding:0 12px;border-radius:12px;background:var(--fpt-card);box-shadow:inset 0 0 0 1px var(--fpt-line);color:var(--fpt-muted)}
.fpt-search input{flex:1;min-width:0;border:0;background:none;outline:none;font-size:13px;color:var(--fpt-ink)}
.fpt-filters{display:flex;flex-wrap:wrap;gap:5px}
.fpt-results{display:grid;gap:6px;height:154px;overflow-y:auto;scrollbar-width:thin;align-content:start}
.fpt-result{display:grid;grid-template-columns:40px 1fr auto;gap:10px;align-items:center;padding:5px;border-radius:12px;background:var(--fpt-card);animation:fpt-cap .4s cubic-bezier(.2,.8,.2,1) backwards}
.fpt-result .fpt-pic{width:40px;height:40px;border-radius:9px}
.fpt-result b{font-size:12px;font-weight:500;display:block}
.fpt-empty{display:grid;place-items:center;height:100%;font-size:12px;color:var(--fpt-muted);text-align:center}
.fpt-marquee{display:grid;gap:7px;mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);-webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);margin-inline:-18px}
.fpt-mrow{display:flex;gap:6px;width:max-content;animation:fpt-mq 38s linear infinite}
.fpt-mrow[data-rev="true"]{animation-direction:reverse;animation-duration:44s}
.fpt-marquee:hover .fpt-mrow,.fpt-marquee:focus-within .fpt-mrow{animation-play-state:paused}
@keyframes fpt-mq{to{transform:translateX(-50%)}}
.fpt-nutri{display:grid;gap:8px;padding:12px;border-radius:14px;background:var(--fpt-card)}
.fpt-nutri-row{display:grid;grid-template-columns:84px 1fr 38px;gap:10px;align-items:center;font-size:11.5px;animation:fpt-cap .4s cubic-bezier(.2,.8,.2,1)}
.fpt-nutri-row .fpt-bar{height:6px;margin:0}
.fpt-nutri-row .fpt-bar i{transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.fpt-nutri-row b{text-align:right;font-weight:600;font-variant-numeric:tabular-nums}
.fpt-quote{font-family:var(--fpt-serif);font-size:clamp(20px,2.1vw,25px);line-height:1.18;letter-spacing:-.01em}
.fpt-who{display:flex;align-items:center;gap:10px;font-size:11.5px}
.fpt-who .fpt-pic{width:34px;height:34px;border-radius:50%}
.fpt-who small{display:block;color:var(--fpt-muted);font-size:10.5px}
.fpt-peach{background:var(--fpt-peach)}
.fpt-sage{background:var(--fpt-sage)}
.fpt-sky{background:var(--fpt-sky)}
.fpt-story{grid-template-columns:minmax(150px,240px) 1fr;align-items:center;align-content:center;gap:clamp(16px,3vw,36px)}
.fpt-story .fpt-pic{height:100%;min-height:200px;border-radius:16px}
.fpt-diets{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.fpt-diet{position:relative;display:grid;justify-items:center;gap:6px;padding:12px 6px 10px;border-radius:16px;background:var(--fpt-card);font-size:11.5px;transition:box-shadow .25s,transform .25s}
.fpt-diet .fpt-pic{width:54px;height:54px;border-radius:50%;transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.fpt-diet:hover .fpt-pic{transform:rotate(-14deg) scale(1.05)}
.fpt-diet[aria-pressed="true"]{box-shadow:inset 0 0 0 2px var(--fpt-accent)}
.fpt-diet em{position:absolute;top:7px;right:7px;width:16px;height:16px;border-radius:50%;background:var(--fpt-accent);color:#fff;display:grid;place-items:center;transform:scale(0);transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
.fpt-diet[aria-pressed="true"] em{transform:scale(1)}
/* cook */
.fpt-cook{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:clamp(28px,4vw,44px)}
.fpt-cook-phone{grid-row:span 2;display:grid;justify-items:center;align-content:space-between;gap:18px;padding:28px 18px 18px;min-height:0}
.fpt-cook-phone .fpt-phone{width:250px;height:510px}
.fpt-step-list{display:grid;gap:4px}
.fpt-step{display:grid;grid-template-columns:20px 1fr;gap:8px;align-items:start;padding:7px 8px;border-radius:12px;text-align:left;width:100%;transition:background .3s,opacity .3s}
.fpt-step[aria-current="step"]{background:var(--fpt-surface)}
.fpt-step[data-done="true"]{opacity:.45}
.fpt-step i{width:20px;height:20px;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:9.5px;font-weight:600;box-shadow:inset 0 0 0 1.5px var(--fpt-line)}
.fpt-step[aria-current="step"] i,.fpt-step[data-done="true"] i{background:var(--fpt-accent);color:#fff;box-shadow:none}
.fpt-step b{font-size:11px}
.fpt-step p{font-size:9.5px;color:var(--fpt-muted);line-height:1.4}
.fpt-timer{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 8px 8px 12px;border-radius:14px;background:var(--fpt-accent);color:#fff}
.fpt-timer b{font-variant-numeric:tabular-nums;font-size:18px;font-weight:600;letter-spacing:-.02em}
.fpt-timer button{height:28px;padding:0 12px;border-radius:99px;background:rgba(255,255,255,.2);font-size:10.5px;font-weight:600}
.fpt-stepnav{display:flex;gap:6px}
.fpt-stepnav button{flex:1;height:34px;border-radius:99px;font-size:11px;font-weight:600;background:var(--fpt-surface)}
.fpt-stepnav button:last-child{background:var(--fpt-ink);color:var(--fpt-bg)}
.fpt-stepnav button:disabled{opacity:.4;cursor:default}
.fpt-recipe{justify-items:center;text-align:center;align-content:center}
.fpt-recipe .fpt-pic{width:92px;height:92px;border-radius:50%;box-shadow:0 14px 26px -14px rgba(0,0,0,.6)}
.fpt-stepper{display:inline-grid;grid-template-columns:34px 54px 34px;align-items:center;justify-items:center;padding:4px;border-radius:16px;background:var(--fpt-card)}
.fpt-stepper output{display:grid;justify-items:center;line-height:1.1}
.fpt-stepper output b{font-size:22px;font-weight:500;font-variant-numeric:tabular-nums}
.fpt-stepper output small{font-size:9.5px;color:var(--fpt-muted)}
.fpt-switch{display:inline-flex;align-items:center;gap:10px;font-size:12px;font-weight:500}
.fpt-switch button{position:relative;width:46px;height:26px;border-radius:99px;background:var(--fpt-accent)}
.fpt-switch button i{position:absolute;top:3px;left:3px;width:20px;height:20px;border-radius:50%;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25);transition:transform .4s cubic-bezier(.3,1.4,.5,1)}
.fpt-switch button[aria-checked="true"] i{transform:translateX(20px)}
.fpt-switch span{opacity:.5;transition:opacity .3s}
.fpt-switch span[data-on="true"]{opacity:1}
.fpt-ings{width:100%;display:grid;gap:4px}
.fpt-ing{display:flex;justify-content:space-between;gap:12px;padding:9px 12px;border-radius:12px;background:var(--fpt-card);font-size:12px}
.fpt-ing b{font-weight:600;font-variant-numeric:tabular-nums}
.fpt-ing b[data-tick]{animation:fpt-tick .45s cubic-bezier(.2,.8,.2,1)}
@keyframes fpt-tick{from{opacity:0;transform:translateY(-6px)}}
.fpt-cook .fpt-wide2{grid-column:1 / -1}
/* categories */
.fpt-cats{display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:clamp(28px,4vw,48px)}
.fpt-cat{position:relative;flex:0 0 calc((100% - 48px) / 5);aspect-ratio:1 / 1.02;border-radius:20px;background:var(--fpt-surface);display:grid;place-items:center;overflow:hidden;transition:background .35s}
.fpt-cat:hover{background:var(--fpt-sage)}
.fpt-cat-spin{display:grid;place-items:center;width:62%;aspect-ratio:1}
.fpt-cat .fpt-pic{width:100%;aspect-ratio:1;border-radius:50%;box-shadow:0 18px 30px -16px rgba(40,30,10,.6),inset 0 0 0 4px rgba(255,255,255,.9);transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.fpt-cat:hover .fpt-pic{transform:scale(1.08) translateY(-4px)}
.fpt-cat-l{position:absolute;left:12px;right:12px;bottom:10px;display:flex;justify-content:space-between;align-items:center;font-size:12px}
.fpt-cat-l small{font-size:10.5px;color:var(--fpt-muted);opacity:0;transform:translateX(-6px);transition:opacity .3s,transform .3s}
.fpt-cat:hover .fpt-cat-l small,.fpt-cat:focus-visible .fpt-cat-l small{opacity:1;transform:none}
/* resources */
.fpt-res{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(24px,6vw,80px);align-items:start}
.fpt-articles{display:grid;gap:4px;min-height:272px;align-content:start}
.fpt-article{display:grid;grid-template-columns:96px 1fr auto;gap:14px;align-items:center;padding:6px;border-radius:16px;transition:background .3s;animation:fpt-cap .45s cubic-bezier(.2,.8,.2,1) backwards}
.fpt-article:hover{background:var(--fpt-surface)}
.fpt-article .fpt-pic{height:64px;border-radius:10px}
.fpt-article:hover img{transform:scale(1.08)}
.fpt-article b{font-size:13px;font-weight:500;display:block;line-height:1.3}
.fpt-article small{font-size:10.5px;color:var(--fpt-muted)}
.fpt-article svg{opacity:0;transform:translateX(-6px);transition:opacity .3s,transform .3s}
.fpt-article:hover svg{opacity:1;transform:none}
.fpt-kinds{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:14px}
.fpt-kind{display:grid;gap:2px;padding:12px;border-radius:14px;text-align:left;font-size:12.5px;font-weight:500;transition:transform .3s,box-shadow .3s}
.fpt-kind small{font-weight:400;font-size:10.5px;color:var(--fpt-muted)}
.fpt-kind:hover{transform:translateY(-2px)}
.fpt-kind[aria-pressed="true"]{box-shadow:inset 0 0 0 2px var(--fpt-ink)}
.fpt-alltab{font-size:12px;color:var(--fpt-muted);margin-top:10px;text-decoration:underline;text-underline-offset:3px}
/* cta */
.fpt-cta{position:relative;text-align:center;display:grid;justify-items:center;gap:18px;padding-block:clamp(110px,15vw,190px)}
.fpt-cta .fpt-h2 .fpt-wi{color:color-mix(in srgb,var(--fpt-ink) var(--fpt-lit,100%),transparent)}
.fpt-orbit{position:absolute;border-radius:50%;box-shadow:0 20px 40px -18px rgba(40,30,10,.55),inset 0 0 0 3px rgba(255,255,255,.85);pointer-events:none}
/* footer */
.fpt-foot{margin:0 auto clamp(12px,2vw,24px);width:min(1180px,100% - 24px);border-radius:28px;background:var(--fpt-surface);padding:clamp(28px,4vw,44px)}
.fpt-foot-top{display:grid;grid-template-columns:1.2fr repeat(4,1fr);gap:24px}
.fpt-foot h3,.fpt-foot h4{font-size:11px;font-weight:500;color:var(--fpt-muted);margin-bottom:10px}
.fpt-foot li a,.fpt-foot li button{display:inline-block;font-size:12.5px;padding:3px 0;transition:opacity .2s,transform .2s}
.fpt-foot li a:hover,.fpt-foot li button:hover{opacity:.6;transform:translateX(2px)}
.fpt-foot-bot{display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:clamp(40px,7vw,90px);font-size:11px;color:var(--fpt-muted)}
.fpt-foot-bot div{display:flex;gap:14px;align-items:center}
.fpt-foot-word{font-family:var(--fpt-serif);font-size:clamp(64px,15vw,200px);line-height:.8;letter-spacing:-.04em;margin-top:clamp(28px,5vw,60px);color:color-mix(in srgb,var(--fpt-ink) 9%,transparent);user-select:none;white-space:nowrap;overflow:hidden}
/* download sheet */
.fpt-modal{position:fixed;inset:0;z-index:10000;display:grid;place-items:center;padding:16px;background:rgba(12,12,8,.42);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:fpt-fade .3s ease}
@keyframes fpt-fade{from{opacity:0}}
.fpt-dialog{position:relative;width:min(400px,100%);border-radius:28px;background:var(--fpt-bg);color:var(--fpt-ink);padding:26px;display:grid;gap:14px;box-shadow:0 40px 90px -30px rgba(0,0,0,.6);animation:fpt-rise .5s cubic-bezier(.2,.8,.2,1)}
@keyframes fpt-rise{from{opacity:0;transform:translateY(24px) scale(.96)}}
.fpt-dialog h3{font-family:var(--fpt-serif);font-weight:400;font-size:34px;line-height:1}
.fpt-dialog p{font-size:13px;color:var(--fpt-muted)}
.fpt-stores{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.fpt-store{display:flex;align-items:center;gap:8px;padding:10px 12px;border-radius:14px;background:var(--fpt-ink);color:var(--fpt-bg);font-size:12.5px;font-weight:600;line-height:1.1}
.fpt-store small{display:block;font-size:9.5px;font-weight:400;opacity:.7}
.fpt-form{display:flex;gap:6px;padding:4px;border-radius:99px;background:var(--fpt-card);box-shadow:inset 0 0 0 1px var(--fpt-line)}
.fpt-form input{flex:1;min-width:0;border:0;background:none;outline:none;padding:0 12px;font-size:13px}
.fpt-note{font-size:11.5px;min-height:18px;color:var(--fpt-muted)}
.fpt-note[data-tone="ok"]{color:var(--fpt-accent)}
.fpt-root[data-theme="dark"] .fpt-note[data-tone="ok"]{color:color-mix(in srgb,var(--fpt-accent) 40%,#fff)}
.fpt-note[data-tone="err"]{color:#c2412d}
.fpt-x{position:absolute;top:14px;right:14px}
.fpt-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
/* contact dialog */
.fpt-contact-dialog{position:relative;width:min(520px,100%);max-height:92vh;overflow-y:auto;border-radius:28px;background:var(--fpt-bg);color:var(--fpt-ink);padding:32px 28px;display:grid;gap:18px;box-shadow:0 40px 90px -30px rgba(0,0,0,.6);animation:fpt-rise .5s cubic-bezier(.2,.8,.2,1);box-sizing:border-box}
.fpt-contact-dialog h3{font-family:var(--fpt-serif);font-weight:400;font-size:32px;line-height:1.1;margin:0}
.fpt-contact-dialog p{font-size:13px;color:var(--fpt-muted);line-height:1.5;margin:0}
.fpt-contact-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
@media (max-width:520px){.fpt-contact-grid{grid-template-columns:1fr}}
.fpt-contact-field{display:grid;gap:5px}
.fpt-contact-field label{font-size:11px;font-weight:600;text-transform:uppercase;letter-spacing:0.04em;color:var(--fpt-muted)}
.fpt-contact-input{width:100%;padding:10px 14px;border-radius:14px;background:var(--fpt-card);border:1px solid var(--fpt-line);color:var(--fpt-ink);font-size:13px;font-family:inherit;outline:none;transition:border-color .2s,box-shadow .2s;box-sizing:border-box}
.fpt-contact-input:focus{border-color:var(--fpt-accent);box-shadow:0 0 0 3px color-mix(in srgb,var(--fpt-accent) 20%,transparent)}
.fpt-contact-pills{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.fpt-contact-pill{padding:6px 12px;border-radius:99px;font-size:11.5px;font-weight:500;cursor:pointer;border:1px solid var(--fpt-line);background:var(--fpt-card);color:var(--fpt-ink);transition:all .2s;font-family:inherit}
.fpt-contact-pill[data-selected="true"]{background:var(--fpt-accent);color:#fff;border-color:var(--fpt-accent)}
.fpt-contact-actions{display:flex;justify-content:flex-end;gap:10px;align-items:center;margin-top:6px}
/* responsive */
@media (max-width:960px){
.fpt-plan-grid{grid-template-columns:1fr;justify-items:center;text-align:left}
.fpt-plan-copy{width:100%;max-width:520px}
.fpt-bento{grid-template-columns:repeat(2,minmax(0,1fr))}
.fpt-wide{grid-column:1 / -1}
.fpt-cat{flex-basis:calc((100% - 24px) / 3)}
.fpt-res{grid-template-columns:1fr}
.fpt-foot-top{grid-template-columns:repeat(2,1fr)}
.fpt-foot-top>div:first-child{grid-column:1 / -1}
.fpt-plate{display:none}
}
@media (max-width:720px){
.fpt-nav{grid-template-columns:auto 1fr auto;padding-left:16px}
.fpt-nav-links{display:none}
.fpt-menu-btn{display:grid}
.fpt-logo{grid-column:1;grid-row:1}
.fpt-nav-end{grid-column:3}
.fpt-nav-end .fpt-btn{display:none}
.fpt-feats{grid-template-columns:1fr;gap:40px}
.fpt-bento,.fpt-cook{grid-template-columns:minmax(0,1fr)}
.fpt-cook-phone{grid-row:auto}
.fpt-story{grid-template-columns:1fr}
.fpt-story .fpt-pic{min-height:220px}
.fpt-cat{flex-basis:calc((100% - 12px) / 2)}
.fpt-kinds{grid-template-columns:1fr 1fr 1fr}
.fpt-article{grid-template-columns:76px 1fr}
.fpt-article svg{display:none}
.fpt-points{grid-template-columns:1fr}
.fpt-orbit{width:68px !important;height:68px !important}
.fpt-orbit:nth-child(1),.fpt-orbit:nth-child(2){top:5% !important;bottom:auto !important}
.fpt-orbit:nth-child(3),.fpt-orbit:nth-child(4){bottom:3% !important;top:auto !important}
.fpt-phone{transform:scale(.92);transform-origin:top center;margin-bottom:-46px}
}
@media (prefers-reduced-motion:reduce){
.fpt-root *,.fpt-root *::before,.fpt-root *::after{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important}
.fpt-mrow{animation:none !important;flex-wrap:wrap;width:auto}
.fpt-scrollcue{display:none}
}
`

/* ---------- small pieces ---------- */

function useIsoLayout(fn: () => void | (() => void), deps: unknown[]) {
  const hook = typeof window === "undefined" ? React.useEffect : React.useLayoutEffect
  // eslint-disable-next-line react-hooks/exhaustive-deps
  hook(fn, deps)
}
const useLayoutEffect = useIsoLayout

function prefersReduced() {
  return typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches
}

function useTheme(pref: "system" | "light" | "dark") {
  const [dark, setDark] = React.useState(pref === "dark")
  React.useEffect(() => {
    if (pref !== "system") {
      setDark(pref === "dark")
      return
    }
    const mq = typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null
    const read = () => {
      const el = document.documentElement
      if (el.classList.contains("dark")) return setDark(true)
      if (el.classList.contains("light")) return setDark(false)
      setDark(!!(mq && mq.matches))
    }
    read()
    const mo = new MutationObserver(read)
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] })
    if (mq) mq.addEventListener("change", read)
    return () => {
      mo.disconnect()
      if (mq) mq.removeEventListener("change", read)
    }
  }, [pref])
  return [dark, setDark] as const
}

function Pic({ shot: s, w, h, eager, className, style }: { shot: FptShot; w: number; h?: number; eager?: boolean; className?: string; style?: React.CSSProperties }) {
  const [state, setState] = React.useState("loading")
  const ref = React.useRef(null as HTMLImageElement | null)
  React.useEffect(() => {
    const img = ref.current
    if (img && img.complete && img.naturalWidth) setState("ok")
  }, [s.src])
  const set = h ? undefined : srcSet(s.src, w * 2) || undefined
  return (
    <div className={"fpt-pic " + (className || "")} data-state={state} style={{ ["--tone" as string]: s.tone || "#cbc6b9", ...style }}>
      <img
        ref={ref}
        src={sized(s.src, w, h)}
        srcSet={set}
        sizes={set ? w + "px" : undefined}
        alt={s.alt || "SURXTECH – Technology & Software Development"}
        aria-hidden={s.alt ? undefined : true}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        {...(eager ? ({ fetchpriority: "high" } as Record<string, string>) : {})}
        draggable={false}
        width={w}
        height={h}
        onLoad={() => setState("ok")}
        onError={() => setState("failed")}
        style={{ maxWidth: "none", objectPosition: s.focus }}
      />
    </div>
  )
}

/** Each word in its own mask, so GSAP can raise them one at a time. */
function Words({ text }: { text: string }) {
  const lines = text.split("\n")
  return (
    <>
      {lines.map((line, li) => (
        <React.Fragment key={li}>
          {li > 0 && <br />}
          {line.split(" ").map((w, wi) => (
            <React.Fragment key={wi}>
              {wi > 0 && " "}
              <span className="fpt-w">
                <span
                  className="fpt-wi"
                  style={
                    w.toUpperCase() === "SURXTECH"
                      ? {
                        color: "#ffffff",
                        fontWeight: 800,
                        letterSpacing: "0.04em",
                        display: "inline-block",
                        textShadow:
                          "0 0 30px #ffffff, 0 0 60px rgba(192, 132, 252, 0.95), 0 4px 20px rgba(0, 0, 0, 0.95)",
                      }
                      : undefined
                  }
                >
                  {w}
                </span>
              </span>
            </React.Fragment>
          ))}
        </React.Fragment>
      ))}
    </>
  )
}

type IconName = "arrow" | "left" | "right" | "heart" | "search" | "x" | "check" | "menu" | "moon" | "sun" | "bag" | "clock" | "flame" | "minus" | "plus" | "play" | "pause" | "chart" | "calendar" | "swap" | "home" | "book" | "user" | "bolt" | "leaf" | "phone"

function Icon({ name, size = 16 }: { name: IconName; size?: number }) {
  const p = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  }
  switch (name) {
    case "arrow": return <svg {...p}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
    case "left": return <svg {...p}><path d="M15 6l-6 6 6 6" /></svg>
    case "right": return <svg {...p}><path d="M9 6l6 6-6 6" /></svg>
    case "heart": return <svg {...p}><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" /></svg>
    case "search": return <svg {...p}><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></svg>
    case "x": return <svg {...p}><path d="M6 6l12 12M18 6L6 18" /></svg>
    case "check": return <svg {...p} strokeWidth={2.6}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
    case "menu": return <svg {...p}><path d="M4 8h16M4 16h16" /></svg>
    case "moon": return <svg {...p}><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" /></svg>
    case "sun": return <svg {...p}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
    case "bag": return <svg {...p}><path d="M5 8h14l-1 12H6L5 8z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /></svg>
    case "clock": return <svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>
    case "flame": return <svg {...p}><path d="M12 21c-3.9 0-6.5-2.6-6.5-6.2 0-3.3 2.6-5.3 3.9-8.3 1 1.9 1.6 2.6 2.6 3.3.4-2.2 1.3-4.1 2.6-5.8.6 3.3 3.9 5.6 3.9 10.2 0 4-2.6 6.8-6.5 6.8z" /></svg>
    case "minus": return <svg {...p}><path d="M6 12h12" /></svg>
    case "plus": return <svg {...p}><path d="M12 6v12M6 12h12" /></svg>
    case "play": return <svg {...p} fill="currentColor" stroke="none"><path d="M8 5.5v13l11-6.5z" /></svg>
    case "pause": return <svg {...p} fill="currentColor" stroke="none"><rect x="6.5" y="5" width="4" height="14" rx="1.2" /><rect x="13.5" y="5" width="4" height="14" rx="1.2" /></svg>
    case "chart": return <svg {...p}><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>
    case "calendar": return <svg {...p}><rect x="3.5" y="5" width="17" height="15" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" /></svg>
    case "swap": return <svg {...p}><path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7" /></svg>
    case "home": return <svg {...p}><path d="M4 11l8-7 8 7v9H4z" /></svg>
    case "book": return <svg {...p}><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h11" /></svg>
    case "user": return <svg {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>
    case "bolt": return <svg {...p}><path d="M13 2L4 14h7l-1 8 9-12h-7z" /></svg>
    case "leaf": return <svg {...p}><path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15" /><path d="M5 19c3-4 6-6 10-8" /></svg>
    case "phone": return <svg {...p}><rect x="6.5" y="2.5" width="11" height="19" rx="3" /><path d="M10.5 18.5h3" /></svg>
  }
}

function Logo({ size = 26, className }: { size?: number; className?: string }) {
  return (
    <img
      src="/logo.png"
      alt="SURXTECH – Software Development Company Logo"
      width={size}
      height={size}
      className={"fpt-brand-logo " + (className || "")}
      style={{
        width: size,
        height: size,
        objectFit: "contain",
        display: "inline-block",
        verticalAlign: "middle",
        flexShrink: 0,
      }}
    />
  )
}

/* ---------- the three feature illustrations ---------- */

function TechBusiness({ uid }: { uid: string }) {
  return (
    <svg width="120" height="90" viewBox="0 0 120 90" aria-hidden="true">
      <defs>
        <linearGradient id={uid + "tb"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f46e5" />
          <stop offset="1" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="84" rx="46" ry="5" fill="#000" opacity=".08" />
      <rect x="22" y="16" width="76" height="50" rx="6" fill="#1e293b" />
      <rect x="26" y="20" width="68" height="42" rx="3" fill="#0f172a" />
      <rect x="32" y="26" width="22" height="4" rx="2" fill={"url(#" + uid + "tb)"} />
      <rect x="32" y="34" width="38" height="3" rx="1.5" fill="#64748b" opacity=".7" />
      <rect x="32" y="40" width="28" height="3" rx="1.5" fill="#64748b" opacity=".5" />
      <rect x="32" y="46" width="34" height="3" rx="1.5" fill="#64748b" opacity=".6" />
      <circle cx="76" cy="41" r="10" fill="none" stroke={"url(#" + uid + "tb)"} strokeWidth="3" strokeDasharray="3 2" />
      <circle cx="76" cy="41" r="4" fill="#38bdf8" />
      <path d="M52 66h16l4 10H48l4-10z" fill="#475569" />
      <rect x="42" y="76" width="36" height="3" rx="1.5" fill="#64748b" />
    </svg>
  )
}

function TechSolutions({ uid }: { uid: string }) {
  return (
    <svg width="120" height="90" viewBox="0 0 120 90" aria-hidden="true">
      <defs>
        <linearGradient id={uid + "ts"} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#3b82f6" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="84" rx="48" ry="5" fill="#000" opacity=".08" />
      <rect x="18" y="20" width="64" height="48" rx="6" fill="#1e293b" />
      <rect x="21" y="28" width="58" height="37" rx="3" fill="#f8fafc" />
      <circle cx="26" cy="24" r="1.5" fill="#ef4444" />
      <circle cx="31" cy="24" r="1.5" fill="#eab308" />
      <circle cx="36" cy="24" r="1.5" fill="#8b5cf6" />
      <rect x="25" y="32" width="22" height="14" rx="2" fill={"url(#" + uid + "ts)"} opacity=".3" />
      <rect x="50" y="32" width="25" height="4" rx="2" fill="#94a3b8" />
      <rect x="50" y="39" width="20" height="3" rx="1.5" fill="#cbd5e1" />
      <rect x="25" y="49" width="50" height="12" rx="2" fill="#f1f5f9" />
      <rect x="68" y="32" width="34" height="50" rx="6" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
      <rect x="71" y="36" width="28" height="40" rx="3" fill="#1e293b" />
      <rect x="74" y="40" width="22" height="12" rx="2" fill={"url(#" + uid + "ts)"} />
      <circle cx="85" cy="46" r="3" fill="#fff" />
      <rect x="74" y="55" width="22" height="3" rx="1.5" fill="#64748b" />
      <rect x="74" y="60" width="16" height="3" rx="1.5" fill="#64748b" opacity=".7" />
      <circle cx="85" cy="79" r="1.5" fill="#94a3b8" />
    </svg>
  )
}

function TechGrowth({ uid }: { uid: string }) {
  return (
    <svg width="120" height="90" viewBox="0 0 120 90" aria-hidden="true">
      <defs>
        <linearGradient id={uid + "tg"} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#f59e0b" />
          <stop offset="1" stopColor="#ec4899" />
        </linearGradient>
      </defs>
      <ellipse cx="60" cy="84" rx="46" ry="5" fill="#000" opacity=".08" />
      <rect x="26" y="52" width="68" height="14" rx="3" fill="#1e293b" />
      <circle cx="34" cy="59" r="2" fill="#8b5cf6" />
      <line x1="42" y1="59" x2="68" y2="59" stroke="#475569" strokeWidth="2" strokeLinecap="round" />
      <circle cx="86" cy="59" r="2" fill="#38bdf8" />
      <rect x="26" y="68" width="68" height="13" rx="3" fill="#0f172a" />
      <circle cx="34" cy="74" r="2" fill="#3b82f6" />
      <line x1="42" y1="74" x2="68" y2="74" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
      <rect x="36" y="38" width="10" height="12" rx="2" fill="#e2e8f0" />
      <rect x="50" y="28" width="10" height="22" rx="2" fill="#cbd5e1" />
      <rect x="64" y="18" width="10" height="32" rx="2" fill={"url(#" + uid + "tg)"} />
      <path d="M30 44L46 34L60 38L78 12" fill="none" stroke={"url(#" + uid + "tg)"} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="78" cy="12" r="4.5" fill="#f43f5e" />
      <circle cx="78" cy="12" r="2" fill="#fff" />
    </svg>
  )
}

/* ---------- planner phone screens ---------- */

function Ring({ value, max }: { value: number; max: number }) {
  const r = 26
  const c = 2 * Math.PI * r
  const p = Math.min(1, value / Math.max(1, max))
  return (
    <svg className="fpt-ring" width="64" height="64" viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r={r} fill="none" stroke="var(--fpt-line)" strokeWidth="6" />
      <circle cx="32" cy="32" r={r} fill="none" stroke="var(--fpt-accent)" strokeWidth="6" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - p)} transform="rotate(-90 32 32)" />
      <text x="32" y="31" textAnchor="middle" fontSize="12" fontWeight="600" fill="currentColor">{Math.round(p * 100)}%</text>
      <text x="32" y="42" textAnchor="middle" fontSize="7" fill="currentColor" opacity=".55">of goal</text>
    </svg>
  )
}

function Bar({ value, max }: { value: number; max: number }) {
  return (
    <div className="fpt-bar">
      <i style={{ transform: "scaleX(" + Math.min(1, value / Math.max(1, max)) + ")" }} />
    </div>
  )
}

function StatusBar() {
  return (
    <div className="fpt-status" aria-hidden="true">
      <span>9:41</span>
      <span style={{ display: "flex", gap: 4, alignItems: "center" }}>
        <svg width="16" height="10" viewBox="0 0 16 10"><path d="M1 9h2V7H1zM5 9h2V5H5zM9 9h2V3H9zM13 9h2V1h-2z" fill="currentColor" /></svg>
        <svg width="22" height="11" viewBox="0 0 22 11"><rect x=".5" y=".5" width="18" height="10" rx="3" fill="none" stroke="currentColor" opacity=".5" /><rect x="2" y="2" width="13" height="7" rx="1.6" fill="currentColor" /><rect x="19.5" y="3.5" width="1.6" height="4" rx=".8" fill="currentColor" opacity=".5" /></svg>
      </span>
    </div>
  )
}

function PlannerPhone({ tab, dishes, target, brand }: { tab: number; dishes: FptDish[]; target: number; brand: string }) {
  const [day, setDay] = React.useState(0)
  const [checked, setChecked] = React.useState([] as string[])
  const [current, setCurrent] = React.useState(dishes[1] || dishes[0])
  const plan = DEFAULT_PLAN.map((d) => ({ ...d, meals: d.meals.filter((id) => dishes.some((x) => x.id === id)) }))
  const today = plan[day]
  const mealsToday = today.meals.map((id) => dishes.find((d) => d.id === id)).filter(Boolean) as FptDish[]
  const fallback = mealsToday.length ? mealsToday : dishes.slice(day % Math.max(1, dishes.length - 2), (day % Math.max(1, dishes.length - 2)) + 3)
  const allItems = DEFAULT_GROCERIES.flatMap((g) => g.items)
  const swaps = current ? swapsFor(current, dishes, 3) : []
  const slots = ["Frontend Module", "Backend Service", "Cloud Infrastructure"]
  const toggle = (item: string) => setChecked((c) => (c.includes(item) ? c.filter((x) => x !== item) : c.concat(item)))

  return (
    <div className="fpt-phone">
      <div className="fpt-screen">
        <StatusBar />
        <div className="fpt-scr" data-on={tab === 0} aria-hidden={tab !== 0}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end" }}>
            <h4>Sprint Plan</h4>
            <span className="fpt-sub">{brand} roadmap</span>
          </div>
          <div className="fpt-days">
            {plan.map((d, i) => (
              <button key={d.day} className="fpt-day" aria-pressed={day === i} onClick={() => setDay(i)} tabIndex={tab === 0 ? 0 : -1}>
                <span>{d.day.charAt(0)}</span>
                <b>{12 + i}</b>
              </button>
            ))}
          </div>
          <div className="fpt-train" style={{ ["--fpt-soft-c" as string]: "var(--fpt-sage)" }}>
            <Icon name="bolt" size={12} /> {today.training}
          </div>
          <div className="fpt-ring-row">
            <Ring value={99} max={100} />
            <div className="fpt-macros">
              <div style={{ fontSize: 11, fontWeight: 600 }}>Sprint Velocity: 99.4%</div>
              {[["Code Quality", 98, 100], ["Test Coverage", 96, 100], ["SLA Uptime", 99, 100]].map(([k, v, m]) => (
                <div key={k as string}>
                  <div style={{ display: "flex", justifyContent: "space-between" }}><span>{k}</span><span>{v}%</span></div>
                  <Bar value={v as number} max={m as number} />
                </div>
              ))}
            </div>
          </div>
          {fallback.slice(0, 3).map((d, i) => (
            <div className="fpt-meal" key={day + d.id}>
              <Pic shot={d.image} w={88} h={88} />
              <div>
                <small>{slots[i]}</small>
                <div style={{ fontWeight: 600, fontSize: 11 }}>{d.name}</div>
              </div>
              <small>{d.time}d sprint</small>
            </div>
          ))}
        </div>

        <div className="fpt-scr" data-on={tab === 1} aria-hidden={tab !== 1}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "end" }}>
            <h4>Deliverables Checklist</h4>
            <span className="fpt-sub">{checked.length} of {allItems.length} done</span>
          </div>
          <Bar value={checked.length} max={allItems.length} />
          <div>
            {DEFAULT_GROCERIES.map((g) => (
              <div key={g.aisle}>
                <div className="fpt-aisle">{g.aisle}</div>
                {g.items.map((it) => (
                  <button key={it} className="fpt-check" aria-pressed={checked.includes(it)} onClick={() => toggle(it)} tabIndex={tab === 1 ? 0 : -1}>
                    <span className="fpt-box"><Icon name="check" size={11} /></span>
                    <span>{it}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="fpt-scr" data-on={tab === 2} aria-hidden={tab !== 2}>
          <h4>Modular Architecture</h4>
          {current && (
            <div className="fpt-swap-card" key={current.id} style={{ animation: "fpt-cap .5s cubic-bezier(.2,.8,.2,1)" }}>
              <Pic shot={current.image} w={520} h={300} />
              <div className="fpt-swap-body">
                <b style={{ fontSize: 13 }}>{current.name}</b>
                <div className="fpt-macro-row">
                  <span><b>{current.time}d</b>sprint</span>
                  <span><b>99%</b>uptime</span>
                  <span><b>98%</b>quality</span>
                  <span><b>100%</b>security</span>
                </div>
              </div>
            </div>
          )}
          <div className="fpt-sub" style={{ display: "flex", alignItems: "center", gap: 5 }}><Icon name="swap" size={11} /> Compatible Tech Modules</div>
          {swaps.map(({ dish, match }) => (
            <button key={dish.id} className="fpt-alt" onClick={() => setCurrent(dish)} tabIndex={tab === 2 ? 0 : -1} aria-label={"Select " + dish.name + ", " + match + "% architecture match"}>
              <Pic shot={dish.image} w={68} h={68} />
              <span style={{ fontSize: 11, fontWeight: 500 }}>{dish.name}</span>
              <span className="fpt-match">{match}%</span>
            </button>
          ))}
        </div>

        <div className="fpt-tabbar" aria-hidden="true">
          <span data-on={tab === 0}><Icon name="calendar" size={18} /></span>
          <span data-on={tab === 1}><Icon name="bag" size={18} /></span>
          <span data-on={tab === 2}><Icon name="swap" size={18} /></span>
          <span><Icon name="user" size={18} /></span>
        </div>
      </div>
    </div>
  )
}

/* ---------- cooking mode ---------- */

function CookPhone({ recipe }: { recipe: FptRecipe }) {
  const [step, setStep] = React.useState(0)
  const listRef = React.useRef(null as HTMLDivElement | null)
  React.useEffect(() => {
    const el = listRef.current && (listRef.current.querySelector('[aria-current="step"]') as HTMLElement | null)
    const box = listRef.current
    if (el && box) box.scrollTo({ top: el.offsetTop - box.offsetTop - 30, behavior: prefersReduced() ? "auto" : "smooth" })
  }, [step])

  return (
    <div className="fpt-phone">
      <div className="fpt-screen">
        <StatusBar />
        <div className="fpt-scr" data-on="true" style={{ bottom: 0 }}>
          <div className="fpt-sub" style={{ textAlign: "center" }}>Agile Delivery Roadmap</div>
          <h4 style={{ fontSize: 14 }}>{recipe.name}</h4>
          <Bar value={step + 1} max={recipe.steps.length} />
          <div ref={listRef} className="fpt-step-list" style={{ maxHeight: 290, overflowY: "auto", scrollbarWidth: "none" }}>
            {recipe.steps.map((st, i) => (
              <button key={i} className="fpt-step" aria-current={i === step ? "step" : undefined} data-done={i < step} onClick={() => setStep(i)}>
                <i>{i < step ? <Icon name="check" size={10} /> : i + 1}</i>
                <span>
                  <b>{st.title}</b>
                  <p>{st.text}</p>
                </span>
              </button>
            ))}
          </div>
          <div className="fpt-stepnav">
            <button onClick={() => setStep((x) => Math.max(0, x - 1))} disabled={step === 0}>Back</button>
            <button onClick={() => setStep((x) => (x + 1) % recipe.steps.length)}>{step === recipe.steps.length - 1 ? "Start over" : "Next step"}</button>
          </div>
        </div>
      </div>
    </div>
  )
}

/* ---------- the coverflow ---------- */

function Showcase({ dishes, saved, onSave, uid }: { dishes: FptDish[]; saved: string[]; onSave: (d: FptDish) => void; uid: string }) {
  const n = dishes.length
  const [idx, setIdx] = React.useState(0)
  const [hold, setHold] = React.useState(false)
  const [playing, setPlaying] = React.useState(true)
  const [onScreen, setOnScreen] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)
  const flowRef = React.useRef(null as HTMLDivElement | null)
  const cards = React.useRef([] as (HTMLDivElement | null)[])
  const st = React.useRef({ pos: 0, spread: 1, unit: 200, tween: null as gsap.core.Tween | null, drag: null as null | { x: number; pos: number; moved: boolean; t: number; vx: number }, dragged: 0 })

  const layout = React.useCallback(() => {
    const s = st.current
    cards.current.forEach((el, i) => {
      if (!el) return
      const d = wrapOffset(i, s.pos, n)
      const p = cardPose(d, s.unit, s.spread)
      gsap.set(el, { x: p.x, y: p.y, scale: p.scale, opacity: p.opacity, zIndex: p.zIndex })
      el.style.setProperty("--fpt-fade", String(Math.min(0.55, Math.max(0, Math.abs(d) - 1) * 0.22)))
      el.dataset.center = String(Math.abs(d) < 0.5)
    })
  }, [n])

  const goTo = React.useCallback(
    (target: number) => {
      const s = st.current
      if (s.tween) s.tween.kill()
      const r = prefersReduced()
      setIdx(mod(Math.round(target), n))
      s.tween = gsap.to(s, {
        pos: target,
        duration: r ? 0 : 0.9,
        ease: "expo.out",
        onUpdate: layout,
        onComplete: () => {
          s.pos = mod(s.pos, n)
          layout()
        },
      })
    },
    [layout, n],
  )

  const step = (dir: number) => goTo(Math.round(st.current.pos) + dir)

  React.useEffect(() => {
    const el = flowRef.current
    if (!el) return
    const measure = () => {
      const w = el.clientWidth
      const cw = Math.round(Math.min(200, Math.max(128, w / 6.2)))
      el.style.setProperty("--fpt-cw", cw + "px")
      st.current.unit = cw * 1.08
      layout()
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 })
    io.observe(el)
    setReduced(prefersReduced())
    // the cards fan out from the middle the first time it comes into view
    let trig: ScrollTrigger | null = null
    if (!prefersReduced()) {
      st.current.spread = 0.08
      layout()
      trig = ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        once: true,
        onEnter: () => gsap.to(st.current, { spread: 1, duration: 1.4, ease: "expo.out", onUpdate: layout }),
      })
    }
    return () => {
      ro.disconnect()
      io.disconnect()
      if (trig) trig.kill()
      if (st.current.tween) st.current.tween.kill()
    }
  }, [layout])

  const auto = playing && !hold && onScreen && !reduced && n > 1

  const down = (e: React.PointerEvent) => {
    if (e.button !== 0) return
    const s = st.current
    if (s.tween) s.tween.kill()
    s.drag = { x: e.clientX, pos: s.pos, moved: false, t: performance.now(), vx: 0 }
  }
  const move = (e: React.PointerEvent) => {
    const s = st.current
    if (!s.drag) return
    const dx = e.clientX - s.drag.x
    if (Math.abs(dx) > 5 && !s.drag.moved) {
      s.drag.moved = true
        ; (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    }
    if (!s.drag.moved) return
    const now = performance.now()
    const next = s.drag.pos - dx / s.unit
    s.drag.vx = (next - s.pos) / Math.max(1, now - s.drag.t)
    s.drag.t = now
    s.pos = next
    layout()
  }
  const up = () => {
    const s = st.current
    const d = s.drag
    s.drag = null
    if (d && d.moved) s.dragged = performance.now()
    if (d && d.moved) goTo(Math.round(s.pos + Math.max(-2, Math.min(2, d.vx * 180))))
  }
  const clickCard = (i: number) => {
    const s = st.current
    if (performance.now() - s.dragged < 300) return
    const d = wrapOffset(i, s.pos, n)
    if (Math.abs(d) > 0.5) goTo(s.pos + d)
  }

  const dish = dishes[idx]
  const isSaved = dish ? saved.includes(dish.id) : false

  return (
    <>
      <div
        ref={flowRef}
        className="fpt-flow"
        role="region"
        aria-roledescription="carousel"
        aria-label="Recipes"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") (e.preventDefault(), step(-1))
          if (e.key === "ArrowRight") (e.preventDefault(), step(1))
        }}
        onPointerDown={down}
        onPointerMove={move}
        onPointerUp={up}
        onPointerCancel={up}
        onMouseEnter={() => setHold(true)}
        onMouseLeave={() => setHold(false)}
        onFocus={() => setHold(true)}
        onBlur={() => setHold(false)}
      >
        {dishes.map((d, i) => (
          <div
            key={d.id}
            ref={(el) => {
              cards.current[i] = el
            }}
            className="fpt-card"
            role="group"
            aria-roledescription="slide"
            aria-label={i + 1 + " of " + n + ": " + d.name}
            aria-hidden={i !== idx}
            onClick={() => clickCard(i)}
          >
            <Pic shot={d.image} w={420} h={490} eager={i < 3 || i > n - 3} />
            <button
              className="fpt-heart"
              aria-pressed={saved.includes(d.id)}
              aria-label={(saved.includes(d.id) ? "Unsave " : "Save ") + d.name}
              tabIndex={i === idx ? 0 : -1}
              onClick={(e) => {
                e.stopPropagation()
                onSave(d)
              }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill={saved.includes(d.id) ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </button>
          </div>
        ))}
      </div>
      {dish && (
        <div className="fpt-caption" aria-live="polite" key={dish.id}>
          <h3>{dish.name}{isSaved ? " ♥" : ""}</h3>
          <div>
            <span className="fpt-chip"><Icon name="clock" size={12} /> {dish.time}d delivery</span>
            <span className="fpt-chip"><Icon name="flame" size={12} /> {dish.course || "Service"}</span>
            <span className="fpt-chip">{dish.tags?.[0] || "Scalable"}</span>
          </div>
        </div>
      )}
      <div className="fpt-pager" data-paused={!auto}>
        <button className="fpt-round" onClick={() => step(-1)} aria-label="Previous recipe"><Icon name="left" /></button>
        <div className="fpt-pager-dots" id={uid + "dots"}>
          {dishes.map((d, i) => (
            <span
              key={d.id + (i === idx ? "on" : "")}
              className="fpt-pd"
              aria-current={i === idx}
              style={{ ["--fpt-dur" as string]: "5s" }}
              onAnimationEnd={() => auto && step(1)}
            >
              {i === idx && <i style={auto ? undefined : { animationPlayState: "paused" }} />}
            </span>
          ))}
        </div>
        <button className="fpt-round" onClick={() => step(1)} aria-label="Next recipe"><Icon name="right" /></button>
        {!reduced && (
          <button className="fpt-round" onClick={() => setPlaying((p) => !p)} aria-label={playing ? "Pause autoplay" : "Play autoplay"}>
            <Icon name={playing ? "pause" : "play"} size={12} />
          </button>
        )}
      </div>
    </>
  )
}

/* ---------- contact sheet ---------- */

function ContactSheet({
  brand,
  onClose,
  onSubmitContact,
  defaultService = "Student Internship",
}: {
  brand: string
  appStoreHref?: string
  playStoreHref?: string
  onRequestLink?: (email: string) => unknown
  onClose: () => void
  onSubmitContact?: (data: { name: string; email: string; phone: string; service: string; message: string }) => unknown
  defaultService?: string
}) {
  const [name, setName] = React.useState("")
  const [email, setEmail] = React.useState("")
  const [phone, setPhone] = React.useState("")
  const [message, setMessage] = React.useState("")
  const [submitted, setSubmitted] = React.useState(false)
  const [busy, setBusy] = React.useState(false)
  const [error, setError] = React.useState("")
  const [waLink, setWaLink] = React.useState("")
  const boxRef = React.useRef<HTMLDivElement>(null)
  const baseServices = [
    "Business Application Development",
    "CRM & ERP Systems",
    "Mobile App Development",
    "E-Commerce & SaaS Platforms",
    "Student Projects & Guidance",
    "Student Internship",
    "Full-Stack Web Development",
    "Cloud & DevOps Architecture",
    "UI/UX Design & AI Systems",
  ]

  const services = React.useMemo(() => {
    if (defaultService && !baseServices.includes(defaultService)) {
      return [defaultService, ...baseServices]
    }
    return baseServices
  }, [defaultService])

  const [service, setService] = React.useState(defaultService || baseServices[0])

  React.useEffect(() => {
    if (defaultService) setService(defaultService)
  }, [defaultService])

  React.useEffect(() => {
    const back = document.activeElement as HTMLElement | null
    const box = boxRef.current
    const first = box && (box.querySelector("input,textarea,button,a") as HTMLElement | null)
    if (first) first.focus()
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
    }
    document.addEventListener("keydown", key)
    return () => {
      document.removeEventListener("keydown", key)
      if (back) back.focus()
    }
  }, [onClose])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return setError("Please enter your name.")
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setError("Please enter a valid work email.")
    if (!message.trim()) return setError("Please enter a brief project description.")

    setError("")
    setBusy(true)

    const waText =
      `*New Project Inquiry - SURXTECH*\n\n` +
      `👤 *Name:* ${name.trim()}\n` +
      `📧 *Email:* ${email.trim()}\n` +
      `📱 *Phone:* ${phone.trim() || "Not provided"}\n` +
      `💼 *Service Category:* ${service}\n\n` +
      `📝 *Project Scope & Requirements:*\n${message.trim()}`

    const waUrl = `https://wa.me/919342553805?text=${encodeURIComponent(waText)}`
    setWaLink(waUrl)

    try {
      // Send details directly to WhatsApp
      window.open(waUrl, "_blank", "noopener,noreferrer")

      // Track lead conversion in Google Analytics
      if (typeof window !== "undefined" && typeof (window as any).surxtechTrack === "function") {
        (window as any).surxtechTrack("generate_lead", "Contact Form", service)
      }

      if (onSubmitContact) {
        await onSubmitContact({ name, email, phone, service, message })
      } else {
        await new Promise((resolve) => setTimeout(resolve, 400))
      }
      setBusy(false)
      setSubmitted(true)
    } catch {
      setBusy(false)
      setError("Unable to submit message. Please try again.")
    }
  }

  return (
    <div className="fpt-modal" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div ref={boxRef} className="fpt-contact-dialog" role="dialog" aria-modal="true" aria-labelledby="fpt-contact-title">
        <button className="fpt-iconbtn fpt-x" onClick={onClose} aria-label="Close">
          <Icon name="x" />
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Logo />
          <span style={{ fontWeight: 600, fontSize: 16, letterSpacing: "-0.01em" }}>{brand}</span>
        </div>

        {submitted ? (
          <div style={{ padding: "24px 0", textAlign: "center", display: "grid", gap: 14 }}>
            <div style={{ width: 56, height: 56, borderRadius: "50%", background: "#25D366", color: "#fff", display: "grid", placeItems: "center", margin: "0 auto", boxShadow: "0 10px 25px -5px rgba(37, 211, 102, 0.45)" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.585 1.761.884 2.791.884h.005c3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.77-5.764-5.77zm6.989 5.765c-.001 3.855-3.138 6.992-6.992 6.992-1.22 0-2.387-.317-3.414-.903l-4.614 1.21 1.232-4.496c-.672-1.074-1.026-2.316-1.026-3.799 0-3.855 3.137-6.993 6.991-6.993 3.855.001 6.992 3.139 6.992 6.993zm-4.321 2.274c-.183-.092-1.082-.534-1.25-.595-.168-.061-.29-.092-.412.092-.122.183-.473.595-.58.717-.107.122-.214.137-.397.046-.183-.092-.772-.285-1.47-.907-.544-.485-.912-1.084-1.019-1.267-.107-.183-.011-.282.08-.373.082-.082.183-.214.275-.32.092-.107.122-.183.183-.305.061-.122.03-.229-.015-.32-.046-.092-.412-.992-.565-1.359-.148-.358-.299-.309-.412-.315l-.351-.006c-.122 0-.32.046-.488.229-.168.183-.641.626-.641 1.527 0 .901.656 1.771.748 1.893.092.122 1.29 1.97 3.125 2.76.437.188.777.3 1.043.385.439.14.838.12 1.154.073.352-.053 1.082-.442 1.235-.869.153-.427.153-.793.107-.87-.046-.076-.168-.122-.351-.214z" />
              </svg>
            </div>
            <h3 style={{ fontSize: 24, margin: 0 }}>Opening WhatsApp...</h3>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: "var(--fpt-muted)" }}>
              Thank you, <b>{name}</b>! Your project inquiry for <b>{service}</b> has been directed to our WhatsApp (<b>+91 93425 53805</b>).
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: 10, marginTop: 8 }}>
              {waLink && (
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="fpt-btn"
                  style={{
                    background: "#25D366",
                    color: "#ffffff",
                    fontWeight: 600,
                    textDecoration: "none",
                    boxShadow: "0 6px 18px -4px rgba(37, 211, 102, 0.45)",
                  }}
                >
                  Reopen in WhatsApp →
                </a>
              )}
              <button className="fpt-btn fpt-btn-ghost" onClick={onClose}>Done</button>
            </div>
          </div>
        ) : (
          <>
            <div>
              <h3 id="fpt-contact-title">Start a Project</h3>
              <p>Ready to build or scale your digital solution? Tell us about your goals and our team will get in touch with a custom proposal.</p>
            </div>

            <div style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px 14px",
              padding: "10px 14px",
              borderRadius: 14,
              background: "var(--fpt-card)",
              border: "1px solid var(--fpt-line)",
              fontSize: 12,
              alignItems: "center"
            }}>
              <a href="tel:9342553805" style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "var(--fpt-ink)", textDecoration: "none", fontWeight: 600 }}>
                <Icon name="phone" size={13} /> +91 93425 53805
              </a>
              <span style={{ color: "var(--fpt-line)" }}>•</span>
              <a href="mailto:surxtech@gmail.com" style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "var(--fpt-ink)", textDecoration: "none", fontWeight: 600 }}>
                surxtech@gmail.com
              </a>
              <span style={{ color: "var(--fpt-line)" }}>•</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 5, color: "var(--fpt-muted)" }}>
                Nilakottai, Dindigul
              </span>
            </div>

            <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14 }}>
              <div className="fpt-contact-grid">
                <div className="fpt-contact-field">
                  <label htmlFor="fpt-c-name">Your Name *</label>
                  <input
                    id="fpt-c-name"
                    className="fpt-contact-input"
                    type="text"
                    placeholder="e.g. David Miller"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
                <div className="fpt-contact-field">
                  <label htmlFor="fpt-c-email">Work Email *</label>
                  <input
                    id="fpt-c-email"
                    className="fpt-contact-input"
                    type="email"
                    placeholder="david@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="fpt-contact-field">
                <label htmlFor="fpt-c-phone">Phone Number (Optional)</label>
                <input
                  id="fpt-c-phone"
                  className="fpt-contact-input"
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="fpt-contact-field">
                <label>Service Category</label>
                <div className="fpt-contact-pills" role="radiogroup">
                  {services.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className="fpt-contact-pill"
                      data-selected={service === s}
                      onClick={() => setService(s)}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="fpt-contact-field">
                <label htmlFor="fpt-c-msg">Project Scope & Requirements *</label>
                <textarea
                  id="fpt-c-msg"
                  className="fpt-contact-input"
                  rows={3}
                  placeholder="Tell us about your project, target launch timeline, or key feature requirements..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  style={{ resize: "vertical", minHeight: 70 }}
                  required
                />
              </div>

              {error && <div style={{ color: "#c2412d", fontSize: 12 }}>{error}</div>}

              <div className="fpt-contact-actions">
                <button type="button" className="fpt-btn" onClick={onClose} style={{ background: "transparent", border: "1px solid var(--fpt-line)" }}>
                  Cancel
                </button>
                <button
                  type="submit"
                  className="fpt-btn fpt-btn-accent"
                  disabled={busy}
                  style={{ display: "inline-flex", alignItems: "center", gap: 8 }}
                >
                  {busy ? "Opening WhatsApp..." : (
                    <>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.598 2.669-.699c.969.585 1.761.884 2.791.884h.005c3.18 0 5.767-2.587 5.768-5.766.001-3.182-2.585-5.77-5.764-5.77zm6.989 5.765c-.001 3.855-3.138 6.992-6.992 6.992-1.22 0-2.387-.317-3.414-.903l-4.614 1.21 1.232-4.496c-.672-1.074-1.026-2.316-1.026-3.799 0-3.855 3.137-6.993 6.991-6.993 3.855.001 6.992 3.139 6.992 6.993zm-4.321 2.274c-.183-.092-1.082-.534-1.25-.595-.168-.061-.29-.092-.412.092-.122.183-.473.595-.58.717-.107.122-.214.137-.397.046-.183-.092-.772-.285-1.47-.907-.544-.485-.912-1.084-1.019-1.267-.107-.183-.011-.282.08-.373.082-.082.183-.214.275-.32.092-.107.122-.183.183-.305.061-.122.03-.229-.015-.32-.046-.092-.412-.992-.565-1.359-.148-.358-.299-.309-.412-.315l-.351-.006c-.122 0-.32.046-.488.229-.168.183-.641.626-.641 1.527 0 .901.656 1.771.748 1.893.092.122 1.29 1.97 3.125 2.76.437.188.777.3 1.043.385.439.14.838.12 1.154.073.352-.053 1.082-.442 1.235-.869.153-.427.153-.793.107-.87-.046-.076-.168-.122-.351-.214z" />
                      </svg>
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  )
}
const DownloadSheet = ContactSheet

/* ---------- the page ---------- */

export default function FuelplateRecipesTemplate({
  brand = "SURXTECH",
  tagline = "Creative Design. Powerful Code. Smart Apps.",
  nav = [{ label: "About", href: "#about" }, { label: "Service", href: "#service" }, { label: "Project", href: "#project" }, { label: "Internship", href: "#internship" }, { label: "FAQ", href: "#faq" }, { label: "Contact", href: "#contact" }],
  hero = { eyebrow: "✦ SURXTECH · Technology & Software Development Company", title: "SURXTECH\nCreative Design. Powerful Code.", text: "We build modern digital solutions, enterprise business applications, and scalable mobile apps. Empowering businesses to grow and students to excel.", cta: "Start Your Project →", image: { src: "/hero.jpg", alt: "SURXTECH Technology Background", tone: "#0f051d", focus: "50% 50%" } },
  features = [
    {
      title: "01. Built Around Your Business",
      text: "Every business is unique. We create custom digital solutions that match your goals, brand identity, and business requirements.",
    },
    {
      title: "02. Complete Digital Solutions",
      text: "From professional websites to Android apps and web applications, we bring all your digital needs together.",
    },
    {
      title: "03. Technology That Grows With You",
      text: "We build modern, responsive, and scalable solutions designed to support your business as it grows.",
    },
  ],
  planner = DEFAULT_PLANNER,
  target = 2600,
  showcase = { title: "Innovative IT Services\nEngineered to Scale.", text: "From responsive web development to mobile apps and enterprise SaaS, discover the complete digital solutions we deliver." },
  dishes = DEFAULT_DISHES,
  bento = { title: "End-to-End Digital\nSolutions for Modern Enterprises.", text: "Explore our comprehensive suite of IT capabilities, custom software services, and modern development frameworks." },
  nutrients = DEFAULT_NUTRIENTS,
  testimonials = DEFAULT_TESTIMONIALS,
  cook = { title: "From Concept to Code,\nEngineered with Precision." },
  recipe = DEFAULT_RECIPE,
  categories = { title: "Explore Our Capabilities.", items: DEFAULT_CATEGORIES },
  resources = { title: "Resources & Insights", items: DEFAULT_ARTICLES },
  cta = { title: "Build faster. Scale smarter.\nGrow your business.", text: "Partner with surxtech for custom web applications, mobile apps, and robust cloud engineering.", button: "Contact Us" },
  footer = DEFAULT_FOOTER,
  palette = "sage",
  theme = "system",
  fontHref = DEFAULT_FONT,
  appStoreHref,
  playStoreHref,
  onDownload,
  onRequestLink,
  onSubmitContact,
  onSave,
  height = "100svh",
  className,
}: FptProps) {
  const uid = "fpt" + React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const rootRef = React.useRef(null as HTMLDivElement | null)
  const heroRef = React.useRef(null as HTMLElement | null)
  const planRef = React.useRef(null as HTMLDivElement | null)
  const planTrig = React.useRef(null as ScrollTrigger | null)
  const tabsRef = React.useRef(null as HTMLDivElement | null)
  const [dark, setDark] = useTheme(theme)
  const pal = resolvePalette(palette)
  const [compact, setCompact] = React.useState(!hero)
  const [menu, setMenu] = React.useState(false)
  const [sheet, setSheet] = React.useState(false)
  const [tab, setTab] = React.useState(0)
  const [saved, setSaved] = React.useState(["webapp"] as string[])
  const [bump, setBump] = React.useState(0)
  const [query, setQuery] = React.useState("")
  const [filters, setFilters] = React.useState([] as string[])
  const [tracked, setTracked] = React.useState(["React", "TypeScript", "Node.js"] as string[])
  const [diets, setDiets] = React.useState(["web"] as string[])
  const [servings, setServings] = React.useState(recipe.servings)
  const [system, setSystem] = React.useState("imperial" as "metric" | "imperial")
  const [kind, setKind] = React.useState("" as string)
  const [ind, setInd] = React.useState({ left: 4, width: 0 })
  const [openFaq, setOpenFaq] = React.useState<number | null>(0)

  const plannerTabs = planner || []
  const results = filterDishes(dishes, query, filters)
  const dietMatches = withTags(dishes, diets)
  const articles = resources ? resources.items.filter((a) => !kind || a.kind === kind).slice(0, 4) : []

  const [contactService, setContactService] = React.useState("Business Application Development")
  const openContact = (srv?: string) => {
    setContactService(srv && typeof srv === "string" ? srv : "Business Application Development")
    setMenu(false)
    if (onDownload) onDownload()
    setSheet(true)
  }
  const openDownload = () => openContact()
  const closeSheet = React.useCallback(() => setSheet(false), [])

  const toggleSave = (d: FptDish) => {
    const on = !saved.includes(d.id)
    setSaved((s) => (on ? s.concat(d.id) : s.filter((x) => x !== d.id)))
    setBump((b) => b + 1)
    if (onSave) onSave(d, on)
  }

  const scrollTo = (href?: string) => {
    setMenu(false)
    if (!href || !href.startsWith("#") || !rootRef.current) return false
    const target = href.slice(1)
    const el = (rootRef.current.querySelector('[data-anchor="' + target + '"]') ||
      rootRef.current.querySelector(href) ||
      document.getElementById(target)) as HTMLElement | null
    if (!el) return false
    el.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth", block: "start" })
    return true
  }

  /** A tab click scrolls the pinned scene to that tab's slice, or just switches when nothing is pinned. */
  const pickTab = (i: number) => {
    const t = planTrig.current
    if (t) {
      const y = t.start + ((i + 0.5) / plannerTabs.length) * (t.end - t.start)
      window.scrollTo({ top: y, behavior: prefersReduced() ? "auto" : "smooth" })
    }
    setTab(i)
  }

  // the tab indicator slides to the active pill
  useIsoLayout(() => {
    const box = tabsRef.current
    if (!box) return
    const place = () => {
      const b = box.querySelectorAll(".fpt-tab")[tab] as HTMLElement | undefined
      if (b) setInd({ left: b.offsetLeft, width: b.offsetWidth })
    }
    place()
    const ro = new ResizeObserver(place)
    ro.observe(box)
    return () => ro.disconnect()
  }, [tab, plannerTabs.length])

  // every scroll-driven motion on the page
  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    let mm: gsap.MatchMedia | null = null

    const ctx = gsap.context(() => {
      // the nav compacts once the hero is behind it (motion or not)
      if (heroRef.current) {
        ScrollTrigger.create({
          trigger: heroRef.current,
          start: "bottom 90px",
          onEnter: () => setCompact(true),
          onLeaveBack: () => setCompact(false),
        })
      }

      mm = gsap.matchMedia()
      mm.add({ motion: "(prefers-reduced-motion: no-preference)", desk: "(min-width: 961px)" }, (c) => {
        const { motion, desk } = c.conditions as { motion: boolean; desk: boolean }

        // planner: pinned on desktop, scroll walks the tabs
        if (planRef.current && plannerTabs.length > 1 && desk && motion) {
          planTrig.current = ScrollTrigger.create({
            trigger: planRef.current,
            start: "top top+=8",
            end: "+=" + plannerTabs.length * 70 + "%",
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            snap: { snapTo: (v) => (Math.floor(v * plannerTabs.length) + 0.5) / plannerTabs.length, duration: { min: 0.2, max: 0.6 }, delay: 0.15, ease: "power2.inOut" },
            onUpdate: (self) => {
              const n = plannerTabs.length
              setTab(tabAt(self.progress, n))
              const local = Math.min(1, Math.max(0, self.progress * n - tabAt(self.progress, n)))
              root.style.setProperty("--fpt-tp", String(local))
            },
          })
        }
        if (!motion) return () => {
          planTrig.current = null
        }

        // hero: photo settles, words rise, the plate widget pops
        if (heroRef.current) {
          const heroEl = heroRef.current
          const heroPic = heroEl.querySelector(".fpt-hero-img .fpt-pic")
          const heroFrame = heroEl.querySelector(".fpt-hero-frame")
          const navEl = root.querySelector(".fpt-nav")
          const heroWords = heroEl.querySelectorAll("h1 .fpt-wi")
          const heroCopyRest = heroEl.querySelectorAll(".fpt-hero-copy > :not(h1)")
          const plate = heroEl.querySelector(".fpt-plate")
          const plateBars = heroEl.querySelectorAll(".fpt-plate .fpt-bar i")

          const intro = gsap.timeline({ defaults: { ease: "expo.out" } })
          if (heroPic) intro.from(heroPic, { scale: 1.18, duration: 2.2, ease: "power3.out" }, 0)
          if (heroFrame) intro.fromTo(heroFrame, { clipPath: "inset(14% 10% 14% 10% round 48px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.6, ease: "expo.inOut" }, 0)
          if (navEl) intro.from(navEl, { y: -30, autoAlpha: 0, duration: 1 }, 0.7)
          if (heroWords.length) intro.from(heroWords, { yPercent: 115, rotate: 4, duration: 1.3, stagger: 0.06 }, 0.8)
          if (heroCopyRest.length) intro.from(heroCopyRest, { y: 20, autoAlpha: 0, duration: 1, stagger: 0.1 }, 1.2)
          if (plate) {
            intro.from(plate, { y: 40, scale: 0.85, rotate: -6, autoAlpha: 0, duration: 1.2, ease: "back.out(1.6)" }, 1.4)
            if (plateBars.length) intro.from(plateBars, { scaleX: 0, duration: 1.2, stagger: 0.12 }, 1.8)
          }

          // hero: as it scrolls away the photo folds into a rounded card
          const heroImg = heroEl.querySelector(".fpt-hero-img")
          const heroCopy = heroEl.querySelector(".fpt-hero-copy")
          const out = gsap.timeline({ scrollTrigger: { trigger: heroEl, start: "top top", end: "bottom top", scrub: 0.6 } })
          if (heroFrame) out.fromTo(heroFrame, { clipPath: "inset(0% 0% 0% 0% round 0px)" }, { clipPath: "inset(6% 3% 4% 3% round 40px)", ease: "none", immediateRender: false }, 0)
          if (heroImg) out.to(heroImg, { yPercent: 14, scale: 1.08, ease: "none" }, 0)
          if (heroCopy) out.to(heroCopy, { yPercent: -40, autoAlpha: 0.1, ease: "none" }, 0)
          if (plate) out.to(plate, { yPercent: -120, ease: "none" }, 0)
        }

        // section titles: words rise as they enter
        const splitEls = root.querySelectorAll("[data-fpt-split]")
        splitEls.forEach((el) => {
          const words = el.querySelectorAll(".fpt-wi")
          if (words.length > 0) {
            gsap.from(words, {
              yPercent: 115,
              rotate: 3,
              duration: 1.1,
              ease: "expo.out",
              stagger: 0.05,
              scrollTrigger: { trigger: el as HTMLElement, start: "top 86%" }
            })
          }
        })

        // anything marked to reveal
        const revealEls = root.querySelectorAll("[data-fpt-reveal]")
        revealEls.forEach((el) => {
          gsap.from(el as HTMLElement, {
            y: 36,
            autoAlpha: 0,
            duration: 1,
            ease: "expo.out",
            scrollTrigger: { trigger: el as HTMLElement, start: "top 90%" }
          })
        })

        // features: the illustrations drop in and the tags float
        const featsEl = root.querySelector(".fpt-feats")
        if (featsEl) {
          const feats = featsEl.querySelectorAll(".fpt-feat")
          const featArts = featsEl.querySelectorAll(".fpt-feat-art")
          const tags = featsEl.querySelectorAll(".fpt-tag")
          if (feats.length) gsap.from(feats, { y: 50, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.12, scrollTrigger: { trigger: featsEl, start: "top 82%" } })
          if (featArts.length) gsap.from(featArts, { scale: 0.4, rotate: -25, duration: 1.4, ease: "elastic.out(1,.6)", stagger: 0.12, scrollTrigger: { trigger: featsEl, start: "top 82%" } })
          if (tags.length) gsap.to(tags, { y: -6, duration: 1.8, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.4 })
        }

        // planner card opens from a narrower rounded shape
        if (planRef.current) {
          const planEl = planRef.current
          const fptPlan = planEl.querySelector(".fpt-plan")
          const fptPhone = planEl.querySelector(".fpt-phone")
          if (fptPlan) {
            gsap.fromTo(fptPlan, { clipPath: "inset(8% 6% 8% 6% round 60px)" }, { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: fptPlan, start: "top 85%" } })
          }
          if (fptPhone) {
            gsap.from(fptPhone, { y: 120, rotate: 6, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: fptPlan || planEl, start: "top 75%" } })
          }
        }

        // bento: tiles unfold one by one
        const bentoEl = root.querySelector(".fpt-bento")
        if (bentoEl) {
          const bentoTiles = bentoEl.querySelectorAll(".fpt-tile")
          if (bentoTiles.length) {
            gsap.from(bentoTiles, { y: 60, scale: 0.94, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: { each: 0.08, from: "start" }, scrollTrigger: { trigger: bentoEl, start: "top 82%" } })
          }
        }

        // cook: the phone swings in from the left, the cards from the right
        const cookEl = root.querySelector(".fpt-cook")
        if (cookEl) {
          const cookPhone = cookEl.querySelector(".fpt-cook-phone .fpt-phone")
          const cookTiles = cookEl.querySelectorAll(".fpt-tile:not(.fpt-cook-phone)")
          if (cookPhone) {
            gsap.from(cookPhone, { x: -60, rotate: -8, autoAlpha: 0, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: cookEl, start: "top 80%" } })
          }
          if (cookTiles.length) {
            gsap.from(cookTiles, { x: 60, autoAlpha: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, scrollTrigger: { trigger: cookEl, start: "top 80%" } })
          }
        }

        // categories: clean scale & fade onto their tiles
        const catsEl = root.querySelector(".fpt-cats")
        if (catsEl) {
          const cats = catsEl.querySelectorAll(".fpt-cat")
          const catSpins = catsEl.querySelectorAll(".fpt-cat-spin")
          if (cats.length) {
            gsap.from(cats, { y: 30, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: catsEl, start: "top 85%" } })
          }
          if (catSpins.length) {
            gsap.from(catSpins, { scale: 0.7, autoAlpha: 0, duration: 1.1, ease: "expo.out", stagger: 0.05, scrollTrigger: { trigger: catsEl, start: "top 85%" } })
          }
        }

        // resources slide in
        const kindsEl = root.querySelector(".fpt-kinds")
        if (kindsEl) {
          const kinds = kindsEl.querySelectorAll(".fpt-kind")
          if (kinds.length) {
            gsap.from(kinds, { y: 30, autoAlpha: 0, duration: 0.9, ease: "expo.out", stagger: 0.08, scrollTrigger: { trigger: kindsEl, start: "top 92%" } })
          }
        }

        // call to action: the words light up as you read down, the plates drift
        const ctaEl = root.querySelector(".fpt-cta")
        if (ctaEl) {
          const words = ctaEl.querySelectorAll(".fpt-wi")
          if (words.length) {
            gsap.fromTo(words, { "--fpt-lit": "18%" }, { "--fpt-lit": "100%", ease: "none", stagger: 0.3, scrollTrigger: { trigger: ctaEl, start: "top 75%", end: "center 45%", scrub: 0.5 } })
          }
          const orbits = ctaEl.querySelectorAll(".fpt-orbit")
          if (orbits.length) {
            orbits.forEach((o, i) => {
              gsap.fromTo(o as HTMLElement, { yPercent: 40 + i * 15 }, { yPercent: -40 - i * 15, ease: "none", scrollTrigger: { trigger: ctaEl, start: "top bottom", end: "bottom top", scrub: 1 } })
            })
          }
        }

        // footer
        const footEl = root.querySelector(".fpt-foot")
        if (footEl) {
          gsap.from(footEl, { y: 60, autoAlpha: 0, duration: 1.2, ease: "expo.out", scrollTrigger: { trigger: footEl, start: "top 95%" } })
          const footWord = footEl.querySelector(".fpt-foot-word")
          if (footWord) {
            gsap.from(footWord, { yPercent: 60, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: footEl, start: "top 80%" } })
          }
        }

        return () => {
          planTrig.current = null
        }
      })
    }, rootRef)

    // fonts and late images change heights; let the triggers re-measure
    if (document.fonts) document.fonts.ready.then(() => ScrollTrigger.refresh()).catch(() => { })
    const late = window.setTimeout(() => ScrollTrigger.refresh(), 1200)
    return () => {
      window.clearTimeout(late)
      if (mm) mm.revert()
      ctx.revert()
    }
  }, [!!hero, !!planner, !!showcase, !!bento, !!cook, !!categories, !!resources, !!cta, !!footer, plannerTabs.length])

  const vars = {
    "--fpt-h": height,
    "--fpt-accent": pal.accent,
    "--fpt-soft": pal.soft,
  } as React.CSSProperties

  const t = testimonials
  const nutrientRows = [nutrients.slice(0, Math.ceil(nutrients.length / 2)), nutrients.slice(Math.ceil(nutrients.length / 2))]
  const dietCards = [
    { tag: "web", label: "Website Dev", image: { src: "/cat-webdev.jpg?v=purple", alt: "Website Development", tone: "#7c3aed" } },
    { tag: "mobile", label: "App Dev", image: { src: "/cat-appdev.jpg?v=purple", alt: "App Development", tone: "#7c3aed" } },
    { tag: "business", label: "Business Apps", image: { src: "/cat-webapp.jpg?v=purple", alt: "Business Applications", tone: "#7c3aed" } },
    { tag: "crm", label: "CRM & ERP", image: { src: "/cat-crm.jpg?v=purple", alt: "CRM & ERP Systems", tone: "#7c3aed" } },
  ]
  const orbitShots = [
    { id: "o1", image: { src: "/cat-webdev.jpg?v=purple", alt: "Website Development", tone: "#7c3aed" } },
    { id: "o2", image: { src: "/cat-appdev.jpg?v=purple", alt: "App Development", tone: "#7c3aed" } },
    { id: "o3", image: { src: "/cat-ecommerce.jpg?v=purple", alt: "E-Commerce", tone: "#7c3aed" } },
    { id: "o4", image: { src: "/cat-ai.jpg?v=purple", alt: "AI & Neural Tech", tone: "#7c3aed" } },
  ]
  const orbitPlaces: { size: number; at: React.CSSProperties }[] = [
    { size: 120, at: { left: "6%", top: "18%" } },
    { size: 96, at: { right: "7%", top: "10%" } },
    { size: 84, at: { left: "14%", bottom: "8%" } },
    { size: 132, at: { right: "12%", bottom: "14%" } },
  ]

  return (
    <div ref={rootRef} className={"fpt-root " + (className || "")} data-theme={dark ? "dark" : "light"} style={vars}>
      <style>{FPT_CSS}</style>
      {fontHref && <link rel="stylesheet" href={fontHref} />}

      {/* nav */}
      <div className="fpt-navwrap">
        <nav className="fpt-nav" data-compact={compact || menu} aria-label="Main">
          <div className="fpt-nav-links">
            {nav.map((l) => (
              <a key={l.label} href={l.href || "#"} onClick={(e) => (scrollTo(l.href) || !l.href) && e.preventDefault()}>
                {l.label}
              </a>
            ))}
          </div>
          <a className="fpt-logo" href="#" onClick={(e) => (e.preventDefault(), rootRef.current && rootRef.current.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth" }))}>
            <Logo size={28} />
            {brand}
          </a>
          <div className="fpt-nav-end">
            <button className="fpt-iconbtn" aria-label={dark ? "Switch to light theme" : "Switch to dark theme"} onClick={() => setDark(!dark)}>
              <Icon name={dark ? "sun" : "moon"} size={17} />
            </button>
            <button className="fpt-btn fpt-btn-accent" onClick={() => openContact()}>
              <span className="fpt-dot" style={{ background: pal.soft }} /> {hero ? hero.cta : "Contact Us"}
            </button>
            <button className="fpt-iconbtn fpt-menu-btn" aria-expanded={menu} aria-label="Menu" onClick={() => setMenu((m) => !m)}>
              <Icon name={menu ? "x" : "menu"} size={18} />
            </button>
          </div>
        </nav>
        {menu && (
          <div className="fpt-sheet" role="menu">
            {nav.map((l) => (
              <a key={l.label} role="menuitem" href={l.href || "#"} onClick={(e) => (scrollTo(l.href) || !l.href) && e.preventDefault()}>{l.label}</a>
            ))}
            <button role="menuitem" onClick={() => openContact()} style={{ color: "var(--fpt-accent)", fontWeight: 600 }}>Contact Us</button>
          </div>
        )}
      </div>

      {/* hero */}
      {hero && (
        <header ref={heroRef} className="fpt-hero">
          <div className="fpt-hero-frame">
            <div className="fpt-hero-img">
              <Pic shot={hero.image} w={2400} eager />
            </div>
          </div>
          {dishes[0] && (
            <div className="fpt-plate" aria-hidden="true">
              <Pic shot={{ src: "/hero-deploy.jpg?v=purple", alt: "Active Deployment", tone: "#7c3aed" }} w={420} h={200} eager />
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                <b>{(dishes[0] || dishes[1]).name}</b>
              </div>
              <small>Active Deployment · 99.9% Uptime</small>
              <div className="fpt-plate-bars">
                {[["Speed", 99, 100], ["Security", 99, 100], ["Scale", 98, 100]].map(([k, v, m]) => (
                  <div key={k as string}>
                    {k} {v}%
                    <Bar value={v as number} max={m as number} />
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="fpt-hero-copy">
            <div className="fpt-hero-badge">
              <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#a855f7", boxShadow: "0 0 10px #c084fc" }} />
              {hero.eyebrow || (brand ? `✦ ${brand.toUpperCase()} · TECHNOLOGY & SOFTWARE DEVELOPMENT` : "✦ SURXTECH")}
            </div>
            <h1><Words text={hero.title} /></h1>
            <p>{hero.text}</p>
            <button className="fpt-btn fpt-btn-light" onClick={openDownload}>
              <span className="fpt-dot" style={{ background: pal.accent }} /> {hero.cta}
            </button>
          </div>
          <div className="fpt-scrollcue" aria-hidden="true" />
        </header>
      )}

      <main>
        {/* About SURXTECH - Company Profile, Services, Vision & Mission */}
        <section className="fpt-wrap" id="about" data-anchor="about" style={{ paddingBlock: "clamp(60px, 8vw, 100px)", display: "grid", gap: "clamp(36px, 5vw, 56px)", scrollMarginTop: 80 }} aria-labelledby={uid + "about"}>
          {/* Top Company Profile & Executive Overview Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))",
            gap: "clamp(24px, 4vw, 44px)",
            alignItems: "center",
          }}>
            {/* Left Column: Brand Story & Slogan */}
            <div style={{ display: "grid", gap: 16 }}>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 14px",
                borderRadius: 999,
                background: "rgba(124, 58, 237, 0.08)",
                border: "1px solid rgba(124, 58, 237, 0.22)",
                color: "#7c3aed",
                fontSize: 12,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                width: "fit-content",
              }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#a855f7", boxShadow: "0 0 8px #a855f7" }} />
                IT Startup Company · Tamil Nadu, India
              </div>

              <div>
                <h2 id={uid + "about"} style={{ fontSize: "clamp(34px, 4.6vw, 54px)", fontWeight: 800, lineHeight: 1.1, color: "var(--fpt-ink)", margin: "0 0 10px 0", letterSpacing: "-0.025em" }}>
                  SURXTECH
                </h2>
                <div style={{
                  fontSize: "clamp(18px, 2.2vw, 24px)",
                  fontWeight: 700,
                  background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #6366f1 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  letterSpacing: "-0.01em",
                }}>
                  Creative Design. Powerful Code. Smart Apps.
                </div>
              </div>

              <p style={{ fontSize: "clamp(15px, 1.25vw, 17px)", lineHeight: 1.65, color: "var(--fpt-muted)", margin: 0 }}>
                SURXTECH is an IT startup focused on building modern digital solutions for businesses, entrepreneurs, college students, and organizations. Its core mission is to help businesses grow through technology and help students develop practical technical skills through real-world projects.
              </p>

              <div style={{ display: "flex", flexWrap: "wrap", gap: 12, paddingTop: 6 }}>
                <button
                  onClick={() => openContact("Business Application Development")}
                  className="fpt-btn fpt-btn-accent"
                  style={{
                    padding: "12px 24px",
                    borderRadius: 99,
                    fontWeight: 600,
                    fontSize: 14,
                    border: "none",
                    cursor: "pointer",
                    height: "auto",
                  }}
                >
                  For Businesses →
                </button>
                <button
                  onClick={() => openContact("Student Projects & Guidance")}
                  className="fpt-btn"
                  style={{
                    padding: "12px 24px",
                    borderRadius: 99,
                    fontWeight: 600,
                    fontSize: 14,
                    background: "var(--fpt-card)",
                    border: "1px solid rgba(124, 58, 237, 0.25)",
                    color: "#7c3aed",
                    cursor: "pointer",
                    height: "auto",
                  }}
                >
                  For Students →
                </button>
              </div>
            </div>

            {/* Right Column: Company Overview Structured Passport Card */}
            <div style={{
              borderRadius: 24,
              background: "var(--fpt-card)",
              border: "1px solid rgba(124, 58, 237, 0.16)",
              boxShadow: "0 20px 50px -15px rgba(124, 58, 237, 0.1), 0 0 0 1px rgba(124, 58, 237, 0.05)",
              padding: "clamp(24px, 3.5vw, 32px)",
              display: "grid",
              gap: 16,
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingBottom: 12, borderBottom: "1px solid var(--fpt-line)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e" }} />
                  <span style={{ fontSize: 12, fontWeight: 700, color: "var(--fpt-ink)", textTransform: "uppercase", letterSpacing: "0.06em" }}>Company Overview</span>
                </div>
                <span style={{ fontSize: 11, fontWeight: 600, padding: "3px 10px", borderRadius: 99, background: "rgba(124, 58, 237, 0.08)", color: "#7c3aed" }}>
                  IT Startup
                </span>
              </div>

              <div style={{ display: "grid", gap: 12 }}>
                {[
                  { label: "Company", val: "SURXTECH", isBold: true },
                  { label: "Industry", val: "Information Technology & Software Development" },
                  { label: "Business Type", val: "IT Startup" },
                  { label: "Location", val: "Nilakottai, Dindigul, Tamil Nadu, India" },
                  { label: "Email", val: "surxtech@gmail.com", isLink: true, href: "mailto:surxtech@gmail.com" },
                  { label: "Instagram", val: "@surxtech", isLink: true, href: "https://instagram.com/surxtech" },
                ].map((row, i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, fontSize: 13 }}>
                    <span style={{ color: "var(--fpt-muted)", fontWeight: 500, minWidth: 100 }}>{row.label}</span>
                    {row.isLink ? (
                      <a href={row.href} target={row.href?.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" style={{ color: "#7c3aed", fontWeight: 600, textDecoration: "none", textAlign: "right" }}>
                        {row.val}
                      </a>
                    ) : (
                      <span style={{ color: "var(--fpt-ink)", fontWeight: row.isBold ? 700 : 500, textAlign: "right" }}>
                        {row.val}
                      </span>
                    )}
                  </div>
                ))}
              </div>

              <div style={{
                marginTop: 4,
                padding: "10px 14px",
                borderRadius: 12,
                background: "rgba(124, 58, 237, 0.05)",
                border: "1px dashed rgba(124, 58, 237, 0.25)",
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 12,
                color: "#6d28d9",
                fontWeight: 600,
              }}>
                <span>📍</span>
                <span>Headquarters: Nilakottai, Dindigul · Serving Global Clients</span>
              </div>
            </div>
          </div>

          {/* Our Services - Dual Category Grid (For Businesses vs For College Students) */}
          <div>
            <div style={{ marginBottom: 20 }}>
              <span style={{ fontSize: 12, fontWeight: 700, color: "#7c3aed", textTransform: "uppercase", letterSpacing: "0.08em" }}>Our Services</span>
              <h3 style={{ fontSize: "clamp(24px, 3vw, 32px)", fontWeight: 700, color: "var(--fpt-ink)", margin: "4px 0 0 0" }}>Tailored Digital Solutions for Businesses & Students</h3>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))", gap: 24 }}>
              {/* For Businesses Card */}
              <div style={{
                borderRadius: 24,
                background: "var(--fpt-card)",
                border: "1px solid rgba(124, 58, 237, 0.16)",
                boxShadow: "0 10px 30px -10px rgba(124, 58, 237, 0.06)",
                padding: "clamp(24px, 3.5vw, 36px)",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)",
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 6px 16px -4px rgba(124, 58, 237, 0.45)",
                  }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                  </div>
                  <span style={{
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "5px 12px",
                    borderRadius: 99,
                    background: "rgba(124, 58, 237, 0.08)",
                    color: "#7c3aed",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}>
                    For Businesses
                  </span>
                </div>

                <div>
                  <h4 style={{ fontSize: 21, fontWeight: 700, color: "var(--fpt-ink)", margin: "0 0 8px 0" }}>Enterprise & Business Services</h4>
                  <p style={{ fontSize: 13.5, lineHeight: 1.6, color: "var(--fpt-muted)", margin: 0 }}>
                    Scalable, conversion-focused software engineering and digital transformation to power modern commercial enterprises.
                  </p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
                  {[
                    "Website design and development",
                    "E-commerce website development",
                    "Android application development",
                    "Custom software solutions",
                    "AI-powered solutions and automation",
                    "UI/UX design",
                    "SEO and digital marketing",
                    "Website maintenance and support",
                  ].map((srv) => (
                    <div key={srv} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      <span style={{ color: "#7c3aed", fontWeight: 700, fontSize: 14 }}>✓</span>
                      <span style={{ fontSize: 13, color: "var(--fpt-ink)", fontWeight: 500, lineHeight: 1.4 }}>{srv}</span>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid var(--fpt-line)" }}>
                  <button
                    onClick={() => openContact("Business Application Development")}
                    className="fpt-btn fpt-btn-accent"
                    style={{ width: "100%", justifyContent: "center", borderRadius: 12 }}
                  >
                    Inquire for Business Solutions →
                  </button>
                </div>
              </div>

              {/* For College Students Card */}
              <div style={{
                borderRadius: 24,
                background: "var(--fpt-card)",
                border: "1px solid rgba(124, 58, 237, 0.16)",
                boxShadow: "0 10px 30px -10px rgba(124, 58, 237, 0.06)",
                padding: "clamp(24px, 3.5vw, 36px)",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    background: "linear-gradient(135deg, #7c3aed 0%, #9333ea 100%)",
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 6px 16px -4px rgba(124, 58, 237, 0.45)",
                  }}>
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                      <path d="M6 12v5c3 3 9 3 12 0v-5" />
                    </svg>
                  </div>
                  <span style={{
                    fontSize: 11,
                    fontWeight: 700,
                    padding: "5px 12px",
                    borderRadius: 99,
                    background: "rgba(124, 58, 237, 0.08)",
                    color: "#7c3aed",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}>
                    For College Students
                  </span>
                </div>

                <div>
                  <h4 style={{ fontSize: 21, fontWeight: 700, color: "var(--fpt-ink)", margin: "0 0 8px 0" }}>Student Projects & Guidance</h4>
                  <p style={{ fontSize: 13.5, lineHeight: 1.6, color: "var(--fpt-muted)", margin: 0 }}>
                    Real-world hands-on project engineering, source code mentorship, and viva preparation for engineering and computer science students.
                  </p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 12 }}>
                  {[
                    "Mini project development",
                    "Final-year project development",
                    "AI and Machine Learning projects",
                    "MERN Stack and React projects",
                    "Python-based projects",
                    "Mobile application projects",
                    "Project documentation and technical guidance",
                    "Project demonstrations and viva preparation",
                  ].map((srv) => (
                    <div key={srv} style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                      <span style={{ color: "#7c3aed", fontWeight: 700, fontSize: 14 }}>✓</span>
                      <span style={{ fontSize: 13, color: "var(--fpt-ink)", fontWeight: 500, lineHeight: 1.4 }}>{srv}</span>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: "auto", paddingTop: 16, borderTop: "1px solid var(--fpt-line)" }}>
                  <button
                    onClick={() => openContact("Student Projects & Guidance")}
                    className="fpt-btn fpt-btn-accent"
                    style={{ width: "100%", justifyContent: "center", borderRadius: 12 }}
                  >
                    Inquire for Student Projects →
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Company Vision & Mission Banner */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))",
            gap: 24,
          }}>
            {/* Vision Card */}
            <div style={{
              borderRadius: 24,
              background: "linear-gradient(135deg, rgba(124, 58, 237, 0.06) 0%, rgba(168, 85, 247, 0.1) 100%)",
              border: "1px solid rgba(124, 58, 237, 0.2)",
              padding: "clamp(24px, 3.5vw, 36px)",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 10px",
                borderRadius: 99,
                background: "rgba(124, 58, 237, 0.12)",
                color: "#7c3aed",
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                width: "fit-content",
              }}>
                ✦ Company Vision
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: "var(--fpt-ink)", margin: 0 }}>Vision</h3>
              <blockquote style={{
                margin: 0,
                fontSize: "clamp(16px, 1.4vw, 19px)",
                fontWeight: 600,
                color: "var(--fpt-ink)",
                lineHeight: 1.5,
                fontStyle: "italic",
              }}>
                &ldquo;To become a trusted technology company that empowers businesses and individuals through innovative digital solutions.&rdquo;
              </blockquote>
              <p style={{ fontSize: 13, lineHeight: 1.6, color: "var(--fpt-muted)", margin: "auto 0 0 0" }}>
                Committed to delivering future-ready software architecture, empowering local and global businesses, and inspiring the next generation of engineers.
              </p>
            </div>

            {/* Mission Card */}
            <div style={{
              borderRadius: 24,
              background: "var(--fpt-card)",
              border: "1px solid rgba(124, 58, 237, 0.16)",
              boxShadow: "0 10px 30px -10px rgba(124, 58, 237, 0.06)",
              padding: "clamp(24px, 3.5vw, 36px)",
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "4px 10px",
                borderRadius: 99,
                background: "rgba(124, 58, 237, 0.12)",
                color: "#7c3aed",
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                width: "fit-content",
              }}>
                ✦ Company Mission
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: "var(--fpt-ink)", margin: 0 }}>Mission</h3>
              <div style={{ display: "grid", gap: 10 }}>
                {[
                  "Deliver reliable and affordable software solutions.",
                  "Help small and medium businesses establish a strong digital presence.",
                  "Provide students with practical technical project experience.",
                  "Encourage innovation and continuous learning.",
                  "Build long-term relationships with clients.",
                ].map((item) => (
                  <div key={item} style={{ display: "flex", alignItems: "flex-start", gap: 10 }}>
                    <div style={{
                      width: 20,
                      height: 20,
                      borderRadius: "50%",
                      background: "#7c3aed",
                      color: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 11,
                      flexShrink: 0,
                      marginTop: 2,
                    }}>
                      ✓
                    </div>
                    <span style={{ fontSize: 13, color: "var(--fpt-ink)", fontWeight: 500, lineHeight: 1.5 }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Our Services Showcase Carousel */}
        {showcase && dishes.length > 2 && (
          <section className="fpt-sec" id="service" data-anchor="service" style={{ scrollMarginTop: 60 }} aria-labelledby={uid + "sc"}>
            <div className="fpt-wrap fpt-center">
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 16px",
                borderRadius: 999,
                background: "rgba(124, 58, 237, 0.08)",
                border: "1px solid rgba(124, 58, 237, 0.22)",
                color: "#7c3aed",
                fontSize: 12,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                marginBottom: 6,
              }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#a855f7", boxShadow: "0 0 8px #a855f7" }} />
                Our Services
              </div>
              <h2 className="fpt-h2" id={uid + "sc"} data-fpt-split=""><Words text={showcase.title} /></h2>
              <p className="fpt-lede" data-fpt-reveal="">{showcase.text}</p>
            </div>
            <Showcase dishes={dishes} saved={saved} onSave={toggleSave} uid={uid} />
          </section>
        )}

        {/* Student Internship Program */}
        <section className="fpt-wrap" id="internship" data-anchor="internship" style={{ paddingBottom: "clamp(72px,10vw,130px)", scrollMarginTop: 80 }} aria-labelledby={uid + "internship"}>
          <div style={{
            borderRadius: "clamp(28px, 4vw, 40px)",
            background: "#ffffff",
            border: "1px solid rgba(124, 58, 237, 0.16)",
            boxShadow: "0 30px 80px -20px rgba(124, 58, 237, 0.12), 0 0 0 1px rgba(124, 58, 237, 0.05)",
            padding: "clamp(32px, 5vw, 64px)",
            position: "relative",
            overflow: "hidden",
          }}>
            {/* Ambient purple ambient glows */}
            <div style={{
              position: "absolute",
              top: "-15%",
              right: "-10%",
              width: 520,
              height: 520,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(168, 85, 247, 0.12) 0%, transparent 70%)",
              pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute",
              bottom: "-20%",
              left: "-10%",
              width: 440,
              height: 440,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(99, 102, 241, 0.08) 0%, transparent 70%)",
              pointerEvents: "none",
            }} />

            <div style={{ position: "relative", zIndex: 1, display: "grid", gap: "clamp(28px, 4vw, 44px)" }}>
              {/* Header Row */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}>
                <div style={{ display: "grid", gap: 14, maxWidth: 740 }}>
                  <div style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    padding: "6px 14px",
                    borderRadius: 999,
                    background: "rgba(124, 58, 237, 0.08)",
                    border: "1px solid rgba(124, 58, 237, 0.22)",
                    color: "#7c3aed",
                    fontSize: 12,
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    width: "fit-content",
                  }}>
                    <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#a855f7", boxShadow: "0 0 8px #a855f7" }} />
                    Student Career Accelerator · Industry Internship Program
                  </div>
                  <h2 id={uid + "internship"} style={{ fontSize: "clamp(32px, 4.4vw, 50px)", fontWeight: 800, lineHeight: 1.15, color: "#0f172a", margin: 0, letterSpacing: "-0.025em" }}>
                    We Provide <span style={{ background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #6366f1 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Internships for Students</span>
                  </h2>
                  <p style={{ fontSize: "clamp(15px, 1.25vw, 17px)", lineHeight: 1.65, color: "#475569", margin: 0 }}>
                    Fast-track your software engineering career with real-world industry experience. We provide intensive, project-based internship training for college students and aspiring developers across modern digital disciplines.
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 10, paddingTop: 4 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#6d28d9", background: "rgba(124, 58, 237, 0.08)", padding: "4px 12px", borderRadius: 99 }}>⚡ 100% Project-Based</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#6d28d9", background: "rgba(124, 58, 237, 0.08)", padding: "4px 12px", borderRadius: 99 }}>👨‍💻 1-on-1 Mentorship</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#6d28d9", background: "rgba(124, 58, 237, 0.08)", padding: "4px 12px", borderRadius: 99 }}>📜 Verified Certificate</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: "#6d28d9", background: "rgba(124, 58, 237, 0.08)", padding: "4px 12px", borderRadius: 99 }}>🎯 Placement Support</span>
                  </div>
                </div>
                <button
                  onClick={() => openContact("Student Internship")}
                  className="fpt-btn fpt-btn-accent"
                  style={{
                    padding: "14px 28px",
                    borderRadius: 99,
                    fontWeight: 600,
                    fontSize: 15,
                    border: "none",
                    cursor: "pointer",
                    height: "auto",
                    boxShadow: "0 10px 28px -6px rgba(124, 58, 237, 0.6)",
                  }}
                >
                  Apply for Internship →
                </button>
              </div>

              {/* 4 Core Internship Tracks (Balanced 2x2 Grid) */}
              <div className="fpt-intern-grid">
                {[
                  {
                    track: "Track 01",
                    duration: "8–12 Weeks",
                    title: "Full-Stack Web Development",
                    image: "/website-development.jpg?v=purple",
                    desc: "Architect and build modern web applications from frontend to backend. Master scalable component systems, secure authentication, relational databases, and high-performance server APIs.",
                    project: "Enterprise SaaS Web Platform with RBAC, PostgreSQL & REST APIs",
                    tags: ["React / Next.js", "Node.js & Express", "TypeScript", "PostgreSQL", "REST & GraphQL", "Tailwind CSS"],
                  },
                  {
                    track: "Track 02",
                    duration: "8–12 Weeks",
                    title: "Mobile Application Development",
                    image: "/app-development.jpg?v=purple",
                    desc: "Engineer native-performance cross-platform mobile apps for iOS and Android. Master fluid touch interactions, device sensors, offline caching, and real-time cloud data synchronization.",
                    project: "On-Demand Delivery App with Live GPS Tracking & Push Notifications",
                    tags: ["Flutter", "React Native", "iOS & Android", "Firebase Sync", "State Management", "Push APIs"],
                  },
                  {
                    track: "Track 03",
                    duration: "8–12 Weeks",
                    title: "Cloud & DevOps Architecture",
                    image: "/cloud-devops.jpg?v=purple",
                    desc: "Deploy, automate, and scale modern containerized applications. Master Docker containerization, automated CI/CD pipelines, cloud networking, and production Linux management.",
                    project: "Multi-Stage Automated CI/CD Cloud Pipeline on AWS with Docker & K8s",
                    tags: ["AWS Cloud", "Docker & Containers", "Kubernetes", "CI/CD Pipelines", "Linux Admin", "Terraform"],
                  },
                  {
                    track: "Track 04",
                    duration: "8–12 Weeks",
                    title: "UI/UX Design & AI Systems",
                    image: "/ui-ux-design.jpg?v=purple",
                    desc: "Design intuitive, conversion-focused user interfaces in Figma and supercharge applications by integrating modern generative AI models and automated workflow agents.",
                    project: "Complete Design System in Figma with AI-Assisted Interactive Prototype",
                    tags: ["Figma Design", "UI/UX Systems", "Prototyping", "AI APIs & Agents", "User Journey", "Design Tokens"],
                  },
                ].map((item, idx) => (
                  <div key={idx} className="fpt-intern-card">
                    {/* Visual Card Image Banner */}
                    <div className="fpt-intern-img-box">
                      <img src={item.image} alt={`${item.title} Internship — SURXTECH in Dindigul, Tamil Nadu`} width={640} height={360} loading="lazy" decoding="async" />
                      <div className="fpt-intern-overlay" />
                      <div className="fpt-intern-badge">
                        <span className="fpt-intern-track-tag">{item.track}</span>
                        <span className="fpt-intern-dur-tag">{item.duration}</span>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="fpt-intern-body">
                      <div>
                        <h3 className="fpt-intern-title">{item.title}</h3>
                        <p className="fpt-intern-desc" style={{ marginTop: 8 }}>{item.desc}</p>
                      </div>

                      {/* Capstone Deliverable */}
                      <div className="fpt-intern-capstone">
                        <span style={{ fontSize: 16 }}>🚀</span>
                        <span><b>Live Capstone:</b> {item.project}</span>
                      </div>

                      {/* Key Tech Stack */}
                      <div>
                        <div style={{ fontSize: 11, fontWeight: 700, color: "#6d28d9", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
                          Core Stack & Tools:
                        </div>
                        <div className="fpt-intern-techs">
                          {item.tags.map((tag) => (
                            <span key={tag} className="fpt-intern-tech-pill">{tag}</span>
                          ))}
                        </div>
                      </div>

                      {/* Footer Apply Bar */}
                      <div className="fpt-intern-footer">
                        <span style={{ fontSize: 12, color: "#64748b", fontWeight: 500 }}>
                          Next Batch: <b style={{ color: "#0f172a" }}>Enrolling Now</b>
                        </span>
                        <button
                          onClick={() => openContact(`${item.title} Internship`)}
                          className="fpt-intern-btn"
                        >
                          Apply for Track →
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* What You Get / Program Highlights Bar */}
              <div style={{
                borderRadius: 22,
                background: "linear-gradient(135deg, rgba(124, 58, 237, 0.05) 0%, rgba(168, 85, 247, 0.08) 100%)",
                border: "1px solid rgba(124, 58, 237, 0.16)",
                padding: "24px 28px",
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
                gap: 20,
              }}>
                {[
                  { icon: "⚡", title: "1-on-1 Mentorship", desc: "Weekly code reviews & guidance from working senior tech leads" },
                  { icon: "🛠", title: "Live Real-World Projects", desc: "Build deployable production apps to showcase on GitHub" },
                  { icon: "📜", title: "Verified Certificate & LoR", desc: "Official digital credential and personalized recommendation letter" },
                  { icon: "🎯", title: "Career & Placement Help", desc: "Technical interview prep, resume reviews, and direct referrals" },
                ].map((perk, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                    <div style={{
                      width: 28,
                      height: 28,
                      borderRadius: "50%",
                      background: "linear-gradient(135deg, #7c3aed, #9333ea)",
                      color: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 13,
                      flexShrink: 0,
                      boxShadow: "0 4px 10px -2px rgba(124, 58, 237, 0.4)",
                    }}>
                      {perk.icon}
                    </div>
                    <div>
                      <b style={{ fontSize: 14, color: "#0f172a", display: "block", marginBottom: 2 }}>{perk.title}</b>
                      <span style={{ fontSize: 12.5, color: "#64748b", lineHeight: 1.45 }}>{perk.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer CTA Line */}
              <div style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 16,
                paddingTop: 16,
                borderTop: "1px solid rgba(124, 58, 237, 0.12)",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#475569" }}>
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e" }} />
                  <span><b>Spring & Summer Cohorts Open:</b> Available for College Students, Fresh Graduates & Junior Developers.</span>
                </div>
                <button
                  onClick={() => openContact("Student Internship Inquiry")}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "#7c3aed",
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: 0,
                  }}
                >
                  Have Questions? Contact Admissions Team →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Business Applications, CRM & Mobile Application Development */}
        <section className="fpt-wrap" id="project" data-anchor="project" style={{ paddingBottom: "clamp(72px,10vw,130px)", scrollMarginTop: 60 }} aria-labelledby={uid + "biz"}>
          <div style={{ display: "grid", gap: "clamp(28px, 4vw, 44px)" }}>
            {/* Header Row */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 24 }}>
              <div style={{ display: "grid", gap: 14, maxWidth: 740 }}>
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 14px",
                  borderRadius: 999,
                  background: "rgba(124, 58, 237, 0.08)",
                  border: "1px solid rgba(124, 58, 237, 0.22)",
                  color: "#7c3aed",
                  fontSize: 12,
                  fontWeight: 600,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                  width: "fit-content",
                }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#a855f7", boxShadow: "0 0 8px #a855f7" }} />
                  Custom Enterprise Software & Engineering
                </div>
                <h2 id={uid + "biz"} style={{ fontSize: "clamp(32px, 4.4vw, 50px)", fontWeight: 800, lineHeight: 1.15, color: "var(--fpt-ink)", margin: 0, letterSpacing: "-0.025em" }}>
                  We Develop <span style={{ background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #6366f1 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Business Applications, CRM</span> & Mobile Apps
                </h2>
                <p style={{ fontSize: "clamp(15px, 1.25vw, 17px)", lineHeight: 1.65, color: "#475569", margin: 0 }}>
                  We engineer high-performance digital platforms tailored for your company's operational growth. From end-to-end business applications and centralized CRM/ERP workflows to fluid iOS & Android mobile platforms.
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, paddingTop: 4 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#6d28d9", background: "rgba(124, 58, 237, 0.08)", padding: "4px 12px", borderRadius: 99 }}>⚡ Custom Business Apps</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#6d28d9", background: "rgba(124, 58, 237, 0.08)", padding: "4px 12px", borderRadius: 99 }}>📊 Enterprise CRM & ERP</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#6d28d9", background: "rgba(124, 58, 237, 0.08)", padding: "4px 12px", borderRadius: 99 }}>📱 Native & Hybrid Mobile Apps</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#6d28d9", background: "rgba(124, 58, 237, 0.08)", padding: "4px 12px", borderRadius: 99 }}>☁️ Scalable Cloud Infrastructure</span>
                </div>
              </div>
              <button
                onClick={() => openContact("Business Application Development")}
                className="fpt-btn fpt-btn-accent"
                style={{
                  padding: "14px 28px",
                  borderRadius: 99,
                  fontWeight: 600,
                  fontSize: 15,
                  border: "none",
                  cursor: "pointer",
                  height: "auto",
                  boxShadow: "0 10px 28px -6px rgba(124, 58, 237, 0.6)",
                }}
              >
                Start Your Project →
              </button>
            </div>

            {/* 4 Core Solutions (Balanced 2x2 Grid) */}
            <div className="fpt-intern-grid">
              {[
                {
                  category: "Enterprise Suite",
                  badge: "Custom SaaS & Portals",
                  title: "Business Application Development",
                  image: "/business-application.jpg?v=purple",
                  desc: "Automate complex internal processes, employee portals, customer management dashboards, inventory tracking, and financial analytics with custom software tailored to your workflows.",
                  highlights: "Multi-Tenant SaaS Dashboards · RBAC Security · Real-Time Analytics · Automated Workflows",
                  tags: ["React / Next.js", "Node.js & Express", "TypeScript", "PostgreSQL", "Docker", "AWS Cloud"],
                },
                {
                  category: "Sales & Operations",
                  badge: "Lead & Deal Automation",
                  title: "CRM & ERP Management Systems",
                  image: "/crm-systems.jpg?v=purple",
                  desc: "Centralize customer lifecycles, automated sales pipelines, lead qualification, communication logging, and end-to-end supply chain visibility built for high-performing teams.",
                  highlights: "Lead Pipeline Automation · WhatsApp & Email APIs · Ticketing & Helpdesk · Revenue Forecasting",
                  tags: ["FastAPI / Python", "GraphQL", "PostgreSQL", "Redis Cache", "Cloud SQL", "Automated Webhooks"],
                },
                {
                  category: "iOS & Android",
                  badge: "60fps Fluid Performance",
                  title: "Mobile Application Development",
                  image: "/app-development.jpg?v=purple",
                  desc: "Deliver intuitive, blazing-fast mobile experiences on App Store and Google Play. Engineered with smooth gestures, offline-first data caching, live maps, and instant push notifications.",
                  highlights: "Cross-Platform Flutter & React Native · Biometric Auth · Live GPS & Maps · Push Notifications",
                  tags: ["Flutter", "React Native", "iOS (Swift)", "Android (Kotlin)", "Firebase Sync", "REST APIs"],
                },
                {
                  category: "Cloud & Commerce",
                  badge: "High-Traffic Scalability",
                  title: "E-Commerce & Digital Commerce Platforms",
                  image: "/ecommerce-website.jpg?v=purple",
                  desc: "Sub-second digital storefronts, multi-currency checkouts, automated inventory sync, and custom customer loyalty programs engineered to maximize conversion rates.",
                  highlights: "Sub-Second Edge Rendering · Multi-Warehouse Inventory · Stripe & Global Payments · 99.99% Uptime",
                  tags: ["Next.js SSR", "Tailwind CSS", "Redis", "Stripe Connect", "Cloudflare CDN", "PostgreSQL"],
                },
              ].map((item, idx) => (
                <div key={idx} className="fpt-intern-card">
                  {/* Visual Card Image Banner */}
                  <div className="fpt-intern-img-box">
                    <img src={item.image} alt={`${item.title} — SURXTECH Software Development in Dindigul, Tamil Nadu`} width={640} height={360} loading="lazy" decoding="async" />
                    <div className="fpt-intern-overlay" />
                    <div className="fpt-intern-badge">
                      <span className="fpt-intern-track-tag">{item.category}</span>
                      <span className="fpt-intern-dur-tag">{item.badge}</span>
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="fpt-intern-body">
                    <div>
                      <h3 className="fpt-intern-title">{item.title}</h3>
                      <p className="fpt-intern-desc" style={{ marginTop: 8 }}>{item.desc}</p>
                    </div>

                    {/* Key Capabilities Deliverable */}
                    <div className="fpt-intern-capstone">
                      <span style={{ fontSize: 16 }}>⚡</span>
                      <span><b>Core Features:</b> {item.highlights}</span>
                    </div>

                    {/* Key Tech Stack */}
                    <div>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "#6d28d9", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 8 }}>
                        Production Stack & Technologies:
                      </div>
                      <div className="fpt-intern-techs">
                        {item.tags.map((tag) => (
                          <span key={tag} className="fpt-intern-tech-pill">{tag}</span>
                        ))}
                      </div>
                    </div>

                    {/* Footer Action Bar */}
                    <div className="fpt-intern-footer">
                      <span style={{ fontSize: 12, color: "#64748b", fontWeight: 500 }}>
                        Delivery: <b style={{ color: "#0f172a" }}>Agile Sprints & Milestone Reviews</b>
                      </span>
                      <button
                        onClick={() => openContact(`${item.title} Consultation`)}
                        className="fpt-intern-btn"
                      >
                        Discuss Solution →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* What You Get / Engineering Standards Bar */}
            <div style={{
              borderRadius: 22,
              background: "linear-gradient(135deg, rgba(124, 58, 237, 0.05) 0%, rgba(168, 85, 247, 0.08) 100%)",
              border: "1px solid rgba(124, 58, 237, 0.16)",
              padding: "24px 28px",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))",
              gap: 20,
            }}>
              {[
                { icon: "🔒", title: "Enterprise-Grade Security", desc: "Role-based access control, data encryption at rest and in transit, and GDPR compliance" },
                { icon: "⚡", title: "Sub-Second Performance", desc: "Optimized database indexing, Redis edge caching, and guaranteed 99.99% high availability" },
                { icon: "🔄", title: "Agile CI/CD Pipelines", desc: "Transparent bi-weekly sprint reviews, automated regression testing, and zero-downtime releases" },
                { icon: "🤝", title: "Dedicated Support & SLA", desc: "Ongoing maintenance, continuous feature expansion, and 24/7 technical monitoring" },
              ].map((perk, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                  <div style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #7c3aed, #9333ea)",
                    color: "#ffffff",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 13,
                    flexShrink: 0,
                    boxShadow: "0 4px 10px -2px rgba(124, 58, 237, 0.4)",
                  }}>
                    {perk.icon}
                  </div>
                  <div>
                    <b style={{ fontSize: 14, color: "#0f172a", display: "block", marginBottom: 2 }}>{perk.title}</b>
                    <span style={{ fontSize: 12.5, color: "#64748b", lineHeight: 1.45 }}>{perk.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer CTA Line */}
            <div style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 16,
              paddingTop: 16,
              borderTop: "1px solid rgba(124, 58, 237, 0.12)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: "#475569" }}>
                <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e" }} />
                <span><b>Now Booking Q1/Q2 Sprints:</b> Direct access to senior architects and engineering leads.</span>
              </div>
              <button
                onClick={() => openContact("Architecture Consultation")}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#7c3aed",
                  fontWeight: 700,
                  fontSize: 13,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  padding: 0,
                }}
              >
                Schedule Technical Architecture Consultation →
              </button>
            </div>
          </div>
        </section>

        {/* categories */}
        {categories && (
          <section className="fpt-wrap" style={{ paddingBottom: "clamp(72px,10vw,130px)" }} aria-labelledby={uid + "ct"}>
            <div className="fpt-center">
              <h2 className="fpt-h2" id={uid + "ct"} data-fpt-split="" style={{ fontSize: "clamp(30px,4vw,44px)" }}><Words text={categories.title} /></h2>
            </div>
            <div className="fpt-cats">
              {categories.items.map((c) => (
                <a key={c.name} className="fpt-cat" href={c.href || "#service"} onClick={(e) => (scrollTo(c.href || "#service") || !c.href) && e.preventDefault()} aria-label={c.name + ", " + c.count + " projects"}>
                  <span className="fpt-cat-spin">
                    <Pic shot={c.image} w={260} h={260} />
                  </span>
                  <span className="fpt-cat-l">
                    <span>{c.name}</span>
                    <small>{c.count} projects</small>
                  </span>
                </a>
              ))}
            </div>
          </section>
        )}

        {/* brand manifesto: We Not Just Code, We Build Brands */}
        <section className="fpt-wrap" data-anchor="brand" style={{ paddingBottom: "clamp(50px,7vw,100px)" }} aria-labelledby={uid + "brand"}>
          <div style={{
            position: "relative",
            overflow: "hidden",
            borderRadius: 32,
            background: "#ffffff",
            border: "1px solid rgba(124, 58, 237, 0.15)",
            boxShadow: "0 25px 60px -15px rgba(124, 58, 237, 0.08), 0 0 0 1px rgba(124, 58, 237, 0.05)",
            padding: "clamp(36px, 5vw, 64px)",
          }}>
            {/* Ambient background glow */}
            <div style={{
              position: "absolute",
              top: "-20%",
              right: "-10%",
              width: "450px",
              height: "450px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)",
              filter: "blur(40px)",
              pointerEvents: "none",
            }} />
            <div style={{
              position: "absolute",
              bottom: "-20%",
              left: "-10%",
              width: "380px",
              height: "380px",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(99, 102, 241, 0.06) 0%, transparent 70%)",
              filter: "blur(40px)",
              pointerEvents: "none",
            }} />

            <div style={{
              position: "relative",
              zIndex: 1,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "clamp(32px, 5vw, 60px)",
              alignItems: "center",
            }}>
              {/* Left Column: Headline and Ethos */}
              <div style={{ display: "grid", gap: 18 }}>
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "6px 14px",
                  borderRadius: 999,
                  background: "rgba(124, 58, 237, 0.08)",
                  border: "1px solid rgba(124, 58, 237, 0.2)",
                  color: "#7c3aed",
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  width: "fit-content",
                }}>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#a855f7", boxShadow: "0 0 8px #a855f7" }} />
                  Our Core Philosophy
                </div>

                <h2 id={uid + "brand"} style={{
                  fontSize: "clamp(32px, 4.2vw, 54px)",
                  fontWeight: 700,
                  lineHeight: 1.15,
                  letterSpacing: "-0.025em",
                  color: "#111827",
                  margin: 0,
                }}>
                  We Not Just Code, <br />
                  <span style={{
                    background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #4f46e5 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}>
                    We Build Brands.
                  </span>
                </h2>

                <p style={{
                  fontSize: "clamp(15px, 1.2vw, 17px)",
                  lineHeight: 1.65,
                  color: "#4b5563",
                  margin: 0,
                  maxWidth: "520px",
                }}>
                  Great technology should never exist in a silo. We fuse enterprise-grade software engineering with iconic visual identity, bespoke design systems, and conversion-focused UX — turning digital platforms into market-dominating brands.
                </p>

                {/* Quick feature pills */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 8 }}>
                  {["Brand Identity", "Full-Stack Code", "UI/UX Systems", "Market Scalability"].map((tag) => (
                    <span key={tag} style={{
                      padding: "6px 12px",
                      borderRadius: 99,
                      background: "#f9fafb",
                      border: "1px solid #e5e7eb",
                      fontSize: 12,
                      color: "#374151",
                      fontWeight: 500,
                    }}>
                      ✦ {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: 3 Brand Pillars Cards */}
              <div style={{ display: "grid", gap: 16 }}>
                {[
                  {
                    num: "01",
                    title: "Brand Identity & Design Systems",
                    desc: "From typography and cohesive color palettes to 3D graphics and UI guidelines, we engineer an unforgettable visual footprint.",
                    tag: "Visual Presence"
                  },
                  {
                    num: "02",
                    title: "High-Performance Engineering",
                    desc: "Ultra-fast, fault-tolerant web and mobile platforms built with clean architectures that support your brand's explosive growth.",
                    tag: "Robust Execution"
                  },
                  {
                    num: "03",
                    title: "Conversion & Brand Growth",
                    desc: "Every interaction, animation, and customer touchpoint is engineered to foster deep trust and turn visitors into brand advocates.",
                    tag: "Measurable Impact"
                  },
                ].map((card) => (
                  <div key={card.num} style={{
                    padding: "20px 24px",
                    borderRadius: 20,
                    background: "#ffffff",
                    border: "1px solid rgba(124, 58, 237, 0.12)",
                    boxShadow: "0 4px 20px -4px rgba(124, 58, 237, 0.06)",
                    transition: "all 0.3s ease",
                    display: "grid",
                    gap: 6,
                  }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 4 }}>
                      <span style={{ fontSize: 13, fontWeight: 700, color: "#7c3aed", letterSpacing: "0.05em" }}>{card.num}</span>
                      <span style={{ fontSize: 10.5, fontWeight: 600, padding: "2px 8px", borderRadius: 99, background: "rgba(124, 58, 237, 0.08)", color: "#7c3aed" }}>{card.tag}</span>
                    </div>
                    <b style={{ fontSize: 16, fontWeight: 600, color: "#111827" }}>{card.title}</b>
                    <p style={{ fontSize: 13, lineHeight: 1.5, color: "#4b5563", margin: 0 }}>{card.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions (FAQ Section for SEO & Search Intent) */}
        <section className="fpt-wrap" id="faq" data-anchor="faq" style={{ paddingBottom: "clamp(70px, 9vw, 120px)", scrollMarginTop: 80 }} aria-labelledby={uid + "faq"}>
          <div style={{ maxWidth: 840, margin: "0 auto", display: "grid", gap: "clamp(24px, 3.5vw, 40px)" }}>
            <div style={{ textAlign: "center", display: "grid", gap: 12 }}>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                padding: "6px 16px",
                borderRadius: 999,
                background: "rgba(124, 58, 237, 0.08)",
                border: "1px solid rgba(124, 58, 237, 0.22)",
                color: "#7c3aed",
                fontSize: 12,
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                margin: "0 auto",
                width: "fit-content",
              }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#a855f7", boxShadow: "0 0 8px #a855f7" }} />
                Got Questions? We Have Answers
              </div>
              <h2 id={uid + "faq"} style={{
                fontSize: "clamp(28px, 4vw, 44px)",
                fontWeight: 800,
                color: "var(--fpt-ink)",
                lineHeight: 1.15,
                margin: 0,
                letterSpacing: "-0.02em"
              }}>
                Frequently Asked <span style={{ background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 50%, #6366f1 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Questions</span>
              </h2>
              <p style={{ fontSize: "clamp(14px, 1.2vw, 16px)", color: "var(--fpt-muted)", lineHeight: 1.6, margin: 0, maxWidth: 640, marginInline: "auto" }}>
                Find clear answers regarding our custom enterprise software engineering, mobile app development, and academic college project guidance in Tamil Nadu.
              </p>
            </div>

            <div style={{ display: "grid", gap: 14 }}>
              {[
                {
                  q: "What services does SURXTECH provide for businesses in Tamil Nadu?",
                  a: "SURXTECH delivers end-to-end digital solutions including responsive website design, e-commerce platforms, Android and iOS mobile app development, custom enterprise software, centralized CRM/ERP workflows, UI/UX design, and AI-powered automation."
                },
                {
                  q: "Does SURXTECH provide college final year projects and mini projects for students?",
                  a: "Yes, SURXTECH provides real-world academic project development and guidance for college students pursuing MCA, BCA, BSc Computer Science, BE, and BTech degrees across MERN Stack, Python, Artificial Intelligence, Machine Learning, and Mobile Applications, complete with documentation and viva preparation."
                },
                {
                  q: "How does the SURXTECH student internship program work?",
                  a: "Our 8–12 week internship programs are 100% project-based with 1-on-1 mentorship from working software leads. Students build production-ready applications, participate in live code reviews, and receive an official verified certificate, recommendation letter, and placement preparation assistance."
                },
                {
                  q: "Where is SURXTECH located and how can I start a project?",
                  a: "SURXTECH is headquartered in Nilakottai, Dindigul district, Tamil Nadu, India, serving clients across Tamil Nadu and globally. You can start a project by clicking 'Start Your Project' on the website, emailing surxtech@gmail.com, or contacting via WhatsApp at +91 93425 53805."
                },
                {
                  q: "Can SURXTECH build custom CRM or ERP software tailored to our specific business workflow?",
                  a: "Yes, we specialize in building custom CRM and ERP systems engineered around your exact company operational workflow, including automated lead pipelines, customer support ticketing, inventory tracking, role-based access control, and WhatsApp/email notification integrations."
                },
                {
                  q: "Does SURXTECH develop mobile applications for both Android and iOS?",
                  a: "Yes, we build high-performance mobile applications using Flutter and React Native as well as native Android and iOS architectures, complete with fluid 60fps animations, biometric authentication, live maps, offline sync, and push notifications."
                }
              ].map((faq, idx) => {
                const isOpen = openFaq === idx
                return (
                  <div
                    key={idx}
                    style={{
                      borderRadius: 18,
                      background: "var(--fpt-card)",
                      border: isOpen ? "1px solid rgba(124, 58, 237, 0.4)" : "1px solid var(--fpt-line)",
                      overflow: "hidden",
                      transition: "all 0.25s ease",
                      boxShadow: isOpen ? "0 10px 25px -8px rgba(124, 58, 237, 0.12)" : "none",
                    }}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      style={{
                        width: "100%",
                        padding: "18px 22px",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        textAlign: "left",
                        gap: 16,
                        background: "transparent",
                        border: "none",
                        cursor: "pointer",
                        color: "var(--fpt-ink)",
                        fontWeight: 600,
                        fontSize: "clamp(14px, 1.15vw, 16px)",
                        lineHeight: 1.4,
                      }}
                    >
                      <span>{faq.q}</span>
                      <div
                        style={{
                          width: 28,
                          height: 28,
                          borderRadius: "50%",
                          background: isOpen ? "#7c3aed" : "rgba(124, 58, 237, 0.08)",
                          color: isOpen ? "#ffffff" : "#7c3aed",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          fontSize: 16,
                          flexShrink: 0,
                          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                          transition: "transform 0.25s ease, background 0.25s ease",
                        }}
                      >
                        ↓
                      </div>
                    </button>
                    {isOpen && (
                      <div
                        style={{
                          padding: "0 22px 20px 22px",
                          color: "var(--fpt-muted)",
                          fontSize: "clamp(13px, 1vw, 14.5px)",
                          lineHeight: 1.65,
                          borderTop: "1px solid rgba(124, 58, 237, 0.1)",
                          paddingTop: 14,
                        }}
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* call to action */}
        {cta && (
          <section className="fpt-cta" id="contact" data-anchor="contact" style={{ scrollMarginTop: 60 }} aria-labelledby={uid + "cta"}>
            {orbitShots.map((d, i) => {
              const { size, at } = orbitPlaces[i]
              return <Pic key={d.id + i} shot={d.image} w={size * 2} h={size * 2} className="fpt-orbit" style={{ ...at, width: size, height: size }} />
            })}
            <h2 className="fpt-h2 fpt-wrap" id={uid + "cta"} style={{ position: "relative" }}><Words text={cta.title} /></h2>
            <p className="fpt-lede" style={{ position: "relative" }}>{cta.text}</p>
            <div style={{
              position: "relative",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: "12px 20px",
              margin: "12px 0 24px",
              fontSize: 14,
              color: "var(--fpt-ink)",
            }}>
              <a href="tel:9342553805" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--fpt-ink)", textDecoration: "none", fontWeight: 600 }}>
                <Icon name="phone" size={15} /> +91 93425 53805
              </a>
              <span style={{ opacity: 0.3 }}>•</span>
              <a href="mailto:surxtech@gmail.com" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--fpt-ink)", textDecoration: "none", fontWeight: 600 }}>
                surxtech@gmail.com
              </a>
              <span style={{ opacity: 0.3 }}>•</span>
              <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--fpt-muted)" }}>
                Nilakottai, Dindigul
              </span>
            </div>
            <button className="fpt-btn fpt-btn-accent" style={{ position: "relative" }} onClick={() => openContact()}>
              <span className="fpt-dot" style={{ background: pal.soft }} /> {cta.button}
            </button>
          </section>
        )}
      </main>

      {/* footer */}
      {footer && (
        <footer className="fpt-foot">
          <div className="fpt-foot-top">
            <div>
              <div className="fpt-logo"><Logo size={28} /> {brand}</div>
              <p style={{ fontSize: 12.5, color: "var(--fpt-muted)", marginTop: 6 }}>{tagline}</p>
            </div>
            {footer.columns.map((col) => (
              <div key={col.title}>
                <h3>{col.title}</h3>
                <ul>
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <a
                        href={l.href || "#service"}
                        onClick={(e) => {
                          if (l.label === "Contact Us" || l.label === "Contact" || l.href === "#contact") {
                            e.preventDefault()
                            openContact()
                          } else if (l.href && l.href.startsWith("#")) {
                            if (scrollTo(l.href)) e.preventDefault()
                          } else if (!l.href) {
                            e.preventDefault()
                          }
                        }}
                      >
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="fpt-foot-word" aria-hidden="true">{brand}</div>
          <div className="fpt-foot-bot">
            <div>
              <span>&copy; {brand} {new Date().getFullYear()}</span>
              {footer.social.map((s) => (
                <a
                  key={s.label}
                  href={s.href || "#contact"}
                  target={s.href && s.href.startsWith("http") ? "_blank" : undefined}
                  rel={s.href && s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  onClick={(e) => !s.href && e.preventDefault()}
                >
                  {s.label}
                </a>
              ))}
            </div>
            <span>{footer.note}</span>
          </div>
        </footer>
      )}

      {sheet && <ContactSheet brand={brand} onClose={closeSheet} onSubmitContact={onSubmitContact} defaultService={contactService} />}

      {/* Floating WhatsApp Action Button in Right Bottom */}
      <a
        href="https://wa.me/919342553805?text=Hello%20surxtech%2C%20I'd%20like%20to%20inquire%20about%20your%20services"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with surxtech on WhatsApp"
        className="fpt-whatsapp-btn"
        onClick={() => {
          if (typeof window !== "undefined" && typeof (window as any).surxtechTrack === "function") {
            (window as any).surxtechTrack("whatsapp_click", "Engagement", "Floating Button")
          }
        }}
      >
        <span className="fpt-wa-tooltip">Chat with us on WhatsApp</span>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="#ffffff">
          <path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2zm.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24zm4.52 11.45c-.25-.13-1.47-.72-1.7-.81-.23-.08-.39-.13-.56.13-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.13-1.06-.39-2.02-1.25-.75-.67-1.25-1.5-1.4-1.75-.14-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.47c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1 0 1.24.9 2.44 1.03 2.61.13.17 1.78 2.72 4.31 3.81.6.26 1.07.41 1.44.53.61.19 1.16.17 1.6.1.49-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.11-.2-.18-.45-.3z" />
        </svg>
      </a>
    </div>
  )
}
