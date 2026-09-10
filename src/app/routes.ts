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
  // Prefer longer paths first so /solutions/express wins over /solutions.
  entries.sort((a, b) => b[1].length - a[1].length);

  for (const [page, route] of entries) {
    if (route === normalized) {
      return page;
    }
  }

  return "home";
}
