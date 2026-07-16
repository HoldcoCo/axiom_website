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
} as const;

export type Page = keyof typeof PAGE_ROUTES;

export const PAGE_TITLES: Record<Page, string> = {
  home: "Axiom ERP — Modern Business Platform",
  solutions: "Solutions | Axiom ERP",
  services: "Services | Axiom ERP",
  sectors: "Business Sectors | Axiom ERP",
  pricing: "Pricing | Axiom ERP",
  resources: "Resources | Axiom ERP",
  contact: "Contact Us | Axiom ERP",
  privacy: "Privacy Policy | Axiom ERP",
  terms: "Terms of Service | Axiom ERP",
  cookies: "Cookie Policy | Axiom ERP",
};

/** Map a page key to its URL path. */
export function pageToPath(page: Page): string {
  return PAGE_ROUTES[page];
}

/** Resolve the active page from the current pathname. */
export function pathToPage(pathname: string): Page {
  const normalized =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  const entries = Object.entries(PAGE_ROUTES) as Array<[Page, string]>;
  for (const [page, route] of entries) {
    if (route === normalized) {
      return page;
    }
  }

  return "home";
}
