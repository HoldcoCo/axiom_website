import { Component, ReactNode } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import { NavigationProvider } from "./contexts/NavigationContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { PageTitle } from "./components/PageTitle";
import { ScrollToTop } from "./components/ScrollToTop";
import { HomePage } from "./components/pages/HomePage";
import { SolutionsPage } from "./components/pages/SolutionsPage";
import { ExpressPage } from "./components/pages/ExpressPage";
import { SBEPage } from "./components/pages/SBEPage";
import { EnterprisePage } from "./components/pages/EnterprisePage";
import { ServicesPage } from "./components/pages/ServicesPage";
import { SectorsPage } from "./components/pages/SectorsPage";
import { PricingPage } from "./components/pages/PricingPage";
import { ResourcesPage } from "./components/pages/ResourcesPage";
import { ContactPage } from "./components/pages/ContactPage";
import { PrivacyPage } from "./components/pages/PrivacyPage";
import { TermsPage } from "./components/pages/TermsPage";
import { CookiePage } from "./components/pages/CookiePage";
import { PAGE_ROUTES } from "./routes";

class ErrorBoundary extends Component<
  { children: ReactNode },
  { error: string | null }
> {
  state = { error: null as string | null };

  static getDerivedStateFromError(error: Error) {
    return { error: error.message };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen flex items-center justify-center p-8 bg-white">
          <div className="max-w-lg text-center">
            <h2 className="text-xl font-bold text-red-600 mb-3">Render Error</h2>
            <pre className="text-left text-sm bg-red-50 text-red-800 p-4 rounded-lg overflow-auto">
              {this.state.error}
            </pre>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <ThemeProvider>
          <NavigationProvider>
            <PageTitle />
            <ScrollToTop />
            <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
              <Header />
              <main>
                <Routes>
                  <Route path={PAGE_ROUTES.home} element={<HomePage />} />
                  <Route path={PAGE_ROUTES.solutions} element={<SolutionsPage />} />
                  <Route path={PAGE_ROUTES.solutionsExpress} element={<ExpressPage />} />
                  <Route path={PAGE_ROUTES.solutionsSbe} element={<SBEPage />} />
                  <Route path={PAGE_ROUTES.solutionsEnterprise} element={<EnterprisePage />} />
                  <Route path={PAGE_ROUTES.services} element={<ServicesPage />} />
                  <Route path={PAGE_ROUTES.sectors} element={<SectorsPage />} />
                  <Route path={PAGE_ROUTES.pricing} element={<PricingPage />} />
                  <Route path={PAGE_ROUTES.resources} element={<ResourcesPage />} />
                  <Route path={PAGE_ROUTES.contact} element={<ContactPage />} />
                  <Route path={PAGE_ROUTES.privacy} element={<PrivacyPage />} />
                  <Route path={PAGE_ROUTES.terms} element={<TermsPage />} />
                  <Route path={PAGE_ROUTES.cookies} element={<CookiePage />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </NavigationProvider>
        </ThemeProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}
