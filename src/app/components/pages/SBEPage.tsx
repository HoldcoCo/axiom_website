import { ArrowRight, CheckCircle2 } from "lucide-react";
import accountingPreview from "../../../imports/Accounting/accounting.png";
import purchasePreview from "../../../imports/Accounting/purchase.png";
import salesPreview from "../../../imports/Accounting/sales.png";
import stockPreview from "../../../imports/Accounting/stock.png";
import { useNavigation } from "../../contexts/NavigationContext";
import { CTASection } from "../common/CTASection";
import { PageHead } from "../common/PageHead";

/**
 * Module section content for the SBE product page.
 */
interface SbeModule {
  label: string;
  accent: string;
  desc: string;
  features: string[];
  /** Dedicated illustration for this module preview. */
  image: string;
}

const SBE_MODULES: SbeModule[] = [
  {
    label: "Accounting",
    accent: "#0b4881",
    image: accountingPreview,
    desc: "Full double-entry bookkeeping, invoicing, expense tracking, bank reconciliation, and financial reporting built for growing businesses.",
    features: [
      "Invoicing & receipts",
      "Expense management",
      "Bank reconciliation",
      "Financial statements",
      "Multi-currency support",
    ],
  },
  {
    label: "Stock / Inventory",
    accent: "#0d9488",
    image: stockPreview,
    desc: "Real-time stock tracking across locations, automated reorder points, and integrated purchase-to-inventory flows.",
    features: [
      "Real-time stock levels",
      "Multi-warehouse support",
      "Automated reordering",
      "Batch & serial tracking",
      "Stock valuation reports",
    ],
  },
  {
    label: "Sales",
    accent: "#7c3aed",
    image: salesPreview,
    desc: "Manage your entire sales pipeline from quotation to invoice, with customer order tracking and commission reporting.",
    features: [
      "Sales quotations",
      "Order management",
      "Customer invoicing",
      "Delivery tracking",
      "Sales analytics",
    ],
  },
  {
    label: "Purchase",
    accent: "#d97706",
    image: purchasePreview,
    desc: "Streamline procurement with vendor management, purchase orders, goods receipt, and three-way matching.",
    features: [
      "Vendor management",
      "Purchase orders",
      "Goods receipt",
      "Three-way matching",
      "Spend analytics",
    ],
  },
];

/**
 * Product landing page for the Axiom SBE (Small Business Edition) plan.
 */
export function SBEPage() {
  const { navigate } = useNavigation();

  return (
    <div className="bg-white dark:bg-[#0a1628]">
      <PageHead page="solutionsSbe" />
      <section className="relative bg-[#0f1c2e] dark:bg-[#060f1e] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=1600&h=700&fit=crop&auto=format"
            alt=""
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1c2e] via-[#0f1c2e]/90 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-blue-400" />
              <span className="text-xs font-bold tracking-widest text-blue-400 uppercase">
                Small Business Edition
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6">
              Axiom <br />
              <span className="text-blue-400">SBE</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-10 max-w-xl">
              Four essential modules — Accounting, Stock, Sales, and Purchase —
              tightly integrated so your operations flow without friction from
              order to fulfilment.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate("contact")}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all font-display"
              >
                Start Free Trial{" "}
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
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
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest uppercase bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300 rounded-full mb-5">
              Core Modules
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f1c2e] dark:text-white mb-4">
              Four modules. One unified system.
            </h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Every module shares a single database, so data flows automatically
              from purchase orders through to financial reports.
            </p>
          </div>

          <div className="space-y-20">
            {SBE_MODULES.map((mod, i) => {
              const isEven = i % 2 === 0;
              const image = (
                <div className="relative">
                  <div
                    className="absolute -inset-4 rounded-3xl blur-2xl opacity-20"
                    style={{ backgroundColor: mod.accent }}
                  />
                  <div
                    className="relative rounded-3xl overflow-hidden shadow-xl border-2"
                    style={{ borderColor: `${mod.accent}33` }}
                  >
                    <div className="aspect-[4/3] bg-white dark:bg-[#0f2040] relative overflow-hidden flex items-center justify-center p-8">
                      <img
                        src={mod.image}
                        alt={`${mod.label} module illustration`}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  </div>
                  <div
                    className="absolute -bottom-3 left-6 px-4 py-1.5 rounded-full text-white text-xs font-black tracking-widest uppercase shadow-lg"
                    style={{ backgroundColor: mod.accent }}
                  >
                    {mod.label}
                  </div>
                </div>
              );
              const text = (
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0f1c2e] dark:text-white mb-4">
                    {mod.label}
                  </h3>
                  <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-6">
                    {mod.desc}
                  </p>
                  <ul className="space-y-2.5 mb-8">
                    {mod.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <CheckCircle2
                          className="w-4 h-4 shrink-0"
                          style={{ color: mod.accent }}
                          aria-hidden="true"
                        />
                        <span className="text-gray-600 dark:text-gray-300 text-sm">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              );

              return (
                <div
                  key={mod.label}
                  className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center"
                >
                  {isEven ? image : text}
                  {isEven ? text : image}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-[#0d1e36]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0f1c2e] dark:text-white mb-4">
                Built for businesses ready to scale
              </h3>
              <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6">
                Axiom SBE is the perfect foundation for companies that have
                outgrown spreadsheets but don&apos;t yet need the full suite.
                Upgrade to Enterprise at any time with zero migration friction.
              </p>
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
                  onClick={() => navigate("solutionsEnterprise")}
                  className="inline-flex items-center gap-2 px-6 py-3 border border-[#0b4881] dark:border-blue-400 text-[#0b4881] dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all font-display"
                >
                  See Enterprise{" "}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-blue-100 dark:bg-blue-900/20 rounded-3xl blur-2xl opacity-50" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=560&fit=crop&auto=format"
                  alt="SBE in action"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
