import { ArrowLeft, Home } from "lucide-react";
import { Head } from "vite-react-ssg";
import { useNavigation } from "../../contexts/NavigationContext";

/**
 * Branded not-found page shown for unknown routes (catch-all and /404).
 */
export function NotFoundPage() {
  const { navigate } = useNavigation();

  return (
    <div className="bg-white dark:bg-[#0a1628]">
      <Head>
        <title>Page Not Found | Axiom ERP</title>
        <meta
          name="description"
          content="This page could not be found. Return to the Axiom ERP homepage or contact us for help."
        />
        <meta name="robots" content="noindex, follow" />
      </Head>

      <section className="relative overflow-hidden bg-gradient-to-br from-[#eff6ff] via-white to-[#f8fafc] dark:from-[#0a1628] dark:via-[#0d1e36] dark:to-[#0a1628] py-24 lg:py-32">
        <div
          className="pointer-events-none absolute inset-0 select-none font-black leading-none text-[#0b4881]/[0.04] dark:text-white/[0.03]"
          style={{ fontSize: "clamp(8rem, 28vw, 20rem)" }}
          aria-hidden
        >
          <span className="absolute right-0 top-1/2 -translate-y-1/2">404</span>
        </div>

        <div className="relative mx-auto max-w-3xl px-4 text-center sm:px-6">
          <span className="mb-6 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold tracking-wide text-[#0b4881] uppercase dark:bg-blue-900/40 dark:text-blue-300">
            Error 404
          </span>
          <h1 className="font-display mb-4 text-4xl font-bold leading-tight text-[#0f1c2e] sm:text-5xl dark:text-white">
            This page doesn&apos;t exist
          </h1>
          <p className="mx-auto mb-10 max-w-xl text-lg text-gray-600 dark:text-gray-300">
            The link may be broken, or the page may have been moved. Head back
            home or get in touch — we&apos;ll help you find what you need.
          </p>

          <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => navigate("home")}
              className="font-display inline-flex items-center gap-2 rounded-xl bg-[#0b4881] px-7 py-3.5 font-bold text-white transition-all hover:bg-[#094070]"
            >
              <Home className="h-4 w-4" aria-hidden />
              Back to Home
            </button>
            <button
              type="button"
              onClick={() => navigate("contact")}
              className="font-display inline-flex items-center gap-2 rounded-xl border-2 border-[#0b4881] px-7 py-3.5 font-bold text-[#0b4881] transition-all hover:bg-blue-50 dark:border-blue-400 dark:text-blue-400 dark:hover:bg-blue-900/30"
            >
              <ArrowLeft className="h-4 w-4 rotate-180" aria-hidden />
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
