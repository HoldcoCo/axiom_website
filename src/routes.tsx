import type { RouteRecord } from "vite-react-ssg";
import App from "./app/App";
import { HomePage } from "./app/components/pages/HomePage";
import { SolutionsPage } from "./app/components/pages/SolutionsPage";
import { ExpressPage } from "./app/components/pages/ExpressPage";
import { SBEPage } from "./app/components/pages/SBEPage";
import { EnterprisePage } from "./app/components/pages/EnterprisePage";
import { ServicesPage } from "./app/components/pages/ServicesPage";
import { SectorsPage } from "./app/components/pages/SectorsPage";
import { PricingPage } from "./app/components/pages/PricingPage";
import { ResourcesPage } from "./app/components/pages/ResourcesPage";
import { ContactPage } from "./app/components/pages/ContactPage";
import { PrivacyPage } from "./app/components/pages/PrivacyPage";
import { TermsPage } from "./app/components/pages/TermsPage";
import { CookiePage } from "./app/components/pages/CookiePage";
import { NotFoundPage } from "./app/components/pages/NotFoundPage";
import { PAGE_ROUTES } from "./app/routes";

/**
 * Flat public route tree for vite-react-ssg static pre-rendering.
 * Each leaf includes `entry` so CSS/assets are collected per page at build time.
 */
export const routes: RouteRecord[] = [
  {
    path: "/",
    Component: App,
    entry: "src/app/App.tsx",
    children: [
      {
        index: true,
        Component: HomePage,
        entry: "src/app/components/pages/HomePage.tsx",
      },
      {
        path: PAGE_ROUTES.solutions.replace(/^\//, ""),
        Component: SolutionsPage,
        entry: "src/app/components/pages/SolutionsPage.tsx",
      },
      {
        path: PAGE_ROUTES.solutionsExpress.replace(/^\//, ""),
        Component: ExpressPage,
        entry: "src/app/components/pages/ExpressPage.tsx",
      },
      {
        path: PAGE_ROUTES.solutionsSbe.replace(/^\//, ""),
        Component: SBEPage,
        entry: "src/app/components/pages/SBEPage.tsx",
      },
      {
        path: PAGE_ROUTES.solutionsEnterprise.replace(/^\//, ""),
        Component: EnterprisePage,
        entry: "src/app/components/pages/EnterprisePage.tsx",
      },
      {
        path: PAGE_ROUTES.services.replace(/^\//, ""),
        Component: ServicesPage,
        entry: "src/app/components/pages/ServicesPage.tsx",
      },
      {
        path: PAGE_ROUTES.sectors.replace(/^\//, ""),
        Component: SectorsPage,
        entry: "src/app/components/pages/SectorsPage.tsx",
      },
      {
        path: PAGE_ROUTES.pricing.replace(/^\//, ""),
        Component: PricingPage,
        entry: "src/app/components/pages/PricingPage.tsx",
      },
      {
        path: PAGE_ROUTES.resources.replace(/^\//, ""),
        Component: ResourcesPage,
        entry: "src/app/components/pages/ResourcesPage.tsx",
      },
      {
        path: PAGE_ROUTES.contact.replace(/^\//, ""),
        Component: ContactPage,
        entry: "src/app/components/pages/ContactPage.tsx",
      },
      {
        path: PAGE_ROUTES.privacy.replace(/^\//, ""),
        Component: PrivacyPage,
        entry: "src/app/components/pages/PrivacyPage.tsx",
      },
      {
        path: PAGE_ROUTES.terms.replace(/^\//, ""),
        Component: TermsPage,
        entry: "src/app/components/pages/TermsPage.tsx",
      },
      {
        path: PAGE_ROUTES.cookies.replace(/^\//, ""),
        Component: CookiePage,
        entry: "src/app/components/pages/CookiePage.tsx",
      },
      {
        path: "404",
        Component: NotFoundPage,
        entry: "src/app/components/pages/NotFoundPage.tsx",
      },
      {
        path: "*",
        Component: NotFoundPage,
        entry: "src/app/components/pages/NotFoundPage.tsx",
      },
    ],
  },
];
