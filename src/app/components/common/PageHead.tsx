import { Head } from "vite-react-ssg";
import {
  PAGE_DESCRIPTIONS,
  PAGE_ROUTES,
  PAGE_TITLES,
  SITE_ORIGIN,
  type Page,
} from "../../routes";

interface PageHeadProps {
  /** Route key matching entries in PAGE_ROUTES and PAGE_TITLES. */
  page: Page;
}

/**
 * Per-route document metadata for SSG and client navigation.
 * Renders unique title, description, canonical URL, and Open Graph tags.
 */
export function PageHead({ page }: PageHeadProps) {
  const path = PAGE_ROUTES[page];
  const title = PAGE_TITLES[page];
  const description = PAGE_DESCRIPTIONS[page];
  const canonical =
    path === "/" ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${path}`;

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
    </Head>
  );
}
