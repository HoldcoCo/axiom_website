import { Component, ReactNode } from "react";
import { Outlet } from "react-router-dom";
import { ThemeProvider } from "./contexts/ThemeContext";
import { NavigationProvider } from "./contexts/NavigationContext";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { PageTitle } from "./components/PageTitle";
import { ScrollToTop } from "./components/ScrollToTop";
import { JsonLd } from "./components/common/JsonLd";
import { SITE_ORIGIN } from "./routes";

/**
 * Catches render errors so a single page failure does not blank the whole shell.
 */
export class ErrorBoundary extends Component<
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
            <h2 className="text-xl font-bold text-red-600 mb-3">
              Render Error
            </h2>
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

/** Site-wide Organization schema; facts sourced from footer and contact page copy. */
const organizationJsonLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Axiom ERP",
  url: `${SITE_ORIGIN}/`,
  // TODO: supply public/logo.png (brand mark used in Organization schema).
  logo: `${SITE_ORIGIN}/logo.png`,
  image: `${SITE_ORIGIN}/logo.png`,
  description:
    "Empowering businesses with secure, scalable, and unified digital solutions. One platform for total operational control.",
  email: "info@axiomerp.co",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Beirut",
    addressCountry: "LB",
    streetAddress: "Sodeco square block E first floor",
  },
};

/**
 * Root layout for vite-react-ssg: providers + chrome around nested route pages.
 * BrowserRouter is provided by ViteReactSSG — do not wrap again here.
 */
export default function App() {
  return (
    <ErrorBoundary>
      <JsonLd data={organizationJsonLd} />
      <ThemeProvider>
        <NavigationProvider>
          <PageTitle />
          <ScrollToTop />
          <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
            <Header />
            <main>
              <Outlet />
            </main>
            <Footer />
          </div>
        </NavigationProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
