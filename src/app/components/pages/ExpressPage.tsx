import { ArrowRight, CheckCircle2, Users } from "lucide-react";
import expressDashboard from "../../../imports/screencapture-axiom-axiomerp-co-app-axiom-accounting-2026-07-22-13_33_08.png";
import { useNavigation } from "../../contexts/NavigationContext";
import { CTASection } from "../common/CTASection";
import { PageHead } from "../common/PageHead";

/**
 * Included features listed on the Express product page.
 */
const EXPRESS_FEATURES: string[] = [
  "Finance & Accounting — invoicing, expenses, ledger",
  "Basic CRM — track leads and follow-ups",
  "Online version included — access from anywhere",
  "No implementation cost — start immediately",
  "Up to 2 concurrent users",
  "Support add-on available at $50/hr",
];

/**
 * Product landing page for the Axiom Express plan.
 */
export function ExpressPage() {
  const { navigate } = useNavigation();

  return (
    <div className="bg-white dark:bg-[#0a1628]">
      <PageHead page="solutionsExpress" />
      <section className="relative bg-[#0f1c2e] dark:bg-[#060f1e] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1600&h=700&fit=crop&auto=format"
            alt=""
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1c2e] via-[#0f1c2e]/90 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-blue-400" />
              <span className="text-xs font-bold tracking-widest text-blue-400 uppercase">
                Entry Level
              </span>
            </div>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 mb-6">
              <Users className="w-4 h-4 text-blue-300" aria-hidden="true" />
              <span className="text-sm text-blue-200 font-medium">
                Designed for up to 2 users
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6">
              Axiom <br />
              <span className="text-blue-400">Express</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-10 max-w-xl">
              The fastest way to get your business on a real ERP system. Start
              lean, stay sharp, and grow at your own pace without the overhead
              of a full enterprise rollout.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate("contact")}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all font-display"
              >
                Start Free Trial <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate("pricing")}
                className="px-7 py-3.5 border-2 border-white/30 hover:border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all font-display"
              >
                See Pricing
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest uppercase bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300 rounded-full mb-6">
                What&apos;s included
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f1c2e] dark:text-white mb-5 leading-tight">
                Everything a small team needs,{" "}
                <span className="text-[#0b4881] dark:text-blue-400">
                  nothing it doesn&apos;t.
                </span>
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-8">
                Axiom Express gives solo founders and small teams a professional
                finance and accounting backbone from day one. No complicated
                setup, no IT department required.
              </p>

              <ul className="space-y-4 mb-10">
                {EXPRESS_FEATURES.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckCircle2
                      className="w-5 h-5 text-[#0b4881] dark:text-blue-400 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-gray-600 dark:text-gray-300">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => navigate("contact")}
                  className="px-6 py-3 bg-[#0b4881] hover:bg-[#0a3d6e] text-white font-semibold rounded-xl transition-all font-display"
                >
                  Book a Demo
                </button>
                <button
                  type="button"
                  onClick={() => navigate("pricing")}
                  className="px-6 py-3 border border-[#0b4881] dark:border-blue-400 text-[#0b4881] dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all font-display"
                >
                  View Pricing
                </button>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-blue-100 dark:bg-blue-900/20 rounded-3xl blur-2xl opacity-50" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src={expressDashboard}
                  alt="Axiom Express dashboard"
                  className="w-full aspect-[4/3] object-cover object-left"
                />
                <div className="absolute bottom-5 left-5 bg-white dark:bg-[#0f2040] rounded-2xl px-4 py-3 shadow-xl flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center">
                    <Users
                      className="w-5 h-5 text-[#0b4881] dark:text-blue-400"
                      aria-hidden="true"
                    />
                  </div>
                  <div>
                    <div className="font-display font-bold text-[#0f1c2e] dark:text-white text-sm">
                      Up to 2 users
                    </div>
                    <div className="text-xs text-gray-400">
                      Perfect for small teams
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-[#0d1e36]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h3 className="font-display text-2xl font-bold text-[#0f1c2e] dark:text-white mb-3">
            Need more users or modules?
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Upgrade to Axiom SBE or Enterprise as your team grows. Migration is
            seamless with no data loss.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate("solutionsSbe")}
              className="px-5 py-2.5 border border-[#0b4881] dark:border-blue-400 text-[#0b4881] dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all text-sm"
            >
              Explore Axiom SBE
            </button>
            <button
              type="button"
              onClick={() => navigate("solutionsEnterprise")}
              className="px-5 py-2.5 border border-[#0b4881] dark:border-blue-400 text-[#0b4881] dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all text-sm"
            >
              Explore Axiom Enterprise
            </button>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
