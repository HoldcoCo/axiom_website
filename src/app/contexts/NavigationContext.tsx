import { createContext, useContext, ReactNode } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Page, pageToPath, pathToPage } from "../routes";

interface NavigationContextType {
  currentPage: Page | null;
  navigate: (page: Page) => void;
}

const NavigationContext = createContext<NavigationContextType | undefined>(
  undefined,
);

export type { Page };

export function NavigationProvider({ children }: { children: ReactNode }) {
  const routerNavigate = useNavigate();
  const location = useLocation();
  const currentPage = pathToPage(location.pathname);

  const navigate = (page: Page) => {
    routerNavigate(pageToPath(page));
  };

  return (
    <NavigationContext.Provider value={{ currentPage, navigate }}>
      {children}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);
  if (!context) {
    return {
      currentPage: null as Page | null,
      navigate: (_page: Page) => {},
    };
  }
  return context;
}
