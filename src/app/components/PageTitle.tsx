import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PAGE_TITLES, pathToPage } from "../routes";

/** Title used when the pathname does not match a known public route. */
const NOT_FOUND_TITLE = "Page Not Found | Axiom ERP";

/**
 * Sync document.title with the active route on client navigations.
 * Unmatched paths (catch-all 404) set an explicit not-found title.
 */
export function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pathToPage(pathname);
    document.title = page ? PAGE_TITLES[page] : NOT_FOUND_TITLE;
  }, [pathname]);

  return null;
}
