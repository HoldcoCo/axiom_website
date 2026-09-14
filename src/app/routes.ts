/** Production site origin for canonical URLs, sitemap, and structured data. */
export const SITE_ORIGIN = "https://axiomerp.co";

export const PAGE_ROUTES = {
  home: "/",
  solutions: "/solutions",
  services: "/services",
  sectors: "/sectors",
  pricing: "/pricing",
  resources: "/resources",
  contact: "/contact",
  privacy: "/privacy",
  terms: "/terms",
  cookies: "/cookies",
  solutionsExpress: "/solutions/express",
  solutionsSbe: "/solutions/sbe",
  solutionsEnterprise: "/solutions/enterprise",
} as const;

export type Page = keyof typeof PAGE_ROUTES;

export const PAGE_TITLES: Record<Page, string> = {
  home: "Home | Axiom ERP",
  solutions: "Solutions | Axiom ERP",
  services: "Services | Axiom ERP",
  sectors: "Business Sectors | Axiom ERP",
  pricing: "Pricing | Axiom ERP",
  resources: "Resources | Axiom ERP",
  contact: "Contact Us | Axiom ERP",
  privacy: "Privacy Policy | Axiom ERP",
  terms: "Terms of Service | Axiom ERP",
  cookies: "Cookie Policy | Axiom ERP",
  solutionsExpress: "Axiom Express | Axiom ERP",
  solutionsSbe: "Axiom SBE | Axiom ERP",
  solutionsEnterprise: "Axiom Enterprise | Axiom ERP",
};

/** Meta descriptions (140–160 chars) derived from on-page marketing copy. */
export const PAGE_DESCRIPTIONS: Record<Page, string> = {
  home:
    "Axiom ERP is a next-generation platform for growing businesses. Unify finance, HR, sales, manufacturing, and inventory with secure, scalable digital solutions.",
  solutions:
    "Compare Axiom ERP plans — Express, SBE, and Enterprise. Explore integrated modules for finance, CRM, inventory, manufacturing, HR, e-commerce, and automation.",
  services:
    "AXIOM transforms businesses through digital change. Strategy, implementation, training, and ongoing support services to help your organisation succeed with ERP.",
  sectors:
    "Axiom ERP ships with pre-configured workflows for 10+ business sectors including trading, retail, manufacturing, and services. Less setup, faster go-live.",
  pricing:
    "Axiom ERP offers competitive, transparent pricing with no hidden fees. Plans tailored to your business needs — start with a 30-day free trial on any plan.",
  resources:
    "Learn about Axiom ERP — your partner in digital transformation. We empower organisations with intelligent ERP solutions that are accessible and impactful.",
  contact:
    "Contact Axiom ERP to discuss your business goals. Ready to start or still exploring your options — our team responds within one business day to every inquiry.",
  privacy:
    "Axiom ERP Privacy Policy: how we collect, use, store, and protect your personal information when you use our website, products, and related services.",
  terms:
    "Axiom ERP Terms of Service define the rules and conditions for using our ERP platform and website. Please review these terms before using our products.",
  cookies:
    "Axiom ERP Cookie Policy explains how we use cookies and similar technologies on axiomerp.co to improve your browsing experience and understand site usage.",
  solutionsExpress:
    "Axiom Express: finance, accounting, and basic CRM for up to 2 users. The fastest way to get your business on a real ERP system with no implementation cost.",
  solutionsSbe:
    "Axiom SBE bundles Accounting, Stock, Sales, and Purchase in one integrated ERP platform. Four core modules for growing small businesses, from order to fulfilment.",
  solutionsEnterprise:
    "Axiom Enterprise delivers the complete platform: unlimited users, all 24+ modules, advanced automation, and enterprise security built for organisations at scale.",
};

/** Public URL paths pre-rendered by vite-react-ssg; mirrors the route tree in routes.tsx. */
export const PRERENDERED_PATHS: readonly string[] = Object.values(PAGE_ROUTES);

/** Map a page key to its URL path. */
export function pageToPath(page: Page): string {
  return PAGE_ROUTES[page];
}

/** Resolve the active page from the current pathname, or null when unmatched. */
export function pathToPage(pathname: string): Page | null {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  const entries = Object.entries(PAGE_ROUTES) as Array<[Page, string]>;
  // Prefer longer paths first so /solutions/express wins over /solutions.
  entries.sort((a, b) => b[1].length - a[1].length);

  for (const [page, route] of entries) {
    if (route === normalized) {
      return page;
    }
  }

  return null;
}
