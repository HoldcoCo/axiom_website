import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { PAGE_TITLES, pathToPage } from "../routes";

/** Sync document.title with the active route. */
export function PageTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pathToPage(pathname);
    if (page) {
      document.title = PAGE_TITLES[page];
    }
  }, [pathname]);

  return null;
}
