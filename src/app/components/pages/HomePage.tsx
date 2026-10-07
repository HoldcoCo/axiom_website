import { ArrowRight } from "lucide-react";
import Accounting from "../../../imports/Accounting";
import AssetManagenent from "../../../imports/AssetManagenent";
import Crm from "../../../imports/Crm";
import DocumentsManagement from "../../../imports/DocumentsManagement";
import ECommerce from "../../../imports/ECommerce";
import EmailAndCommunication from "../../../imports/EmailAndCommunication";
import FieldServices from "../../../imports/FieldServices";
import FleetManagement from "../../../imports/FleetManagement";
import HumanResources from "../../../imports/HumanResources";
import Inventory from "../../../imports/Inventory";
import Manufacturing from "../../../imports/Manufacturing";
import MarketingAutomation from "../../../imports/MarketingAutomation";
import MobileApp from "../../../imports/MobileApp";
import Payroll from "../../../imports/Payroll";
import Pos from "../../../imports/Pos";
import Projects from "../../../imports/Projects";
import Purchase from "../../../imports/Purchase";
import Quality from "../../../imports/Quality";
import ReportingAndAnalytics from "../../../imports/ReportingAndAnalytics";
import Sales from "../../../imports/Sales";
import Support from "../../../imports/Support";
import TodosAndNotes from "../../../imports/TodosAndNotes";
import Website from "../../../imports/Website";
import WorkflowAndAutomation from "../../../imports/WorkflowAndAutomation";
import { useNavigation } from "../../contexts/NavigationContext";
import { MODULES } from "../../data/modules";
import { PAGE_DESCRIPTIONS, SITE_ORIGIN } from "../../routes";
import { CTASection } from "../common/CTASection";
import { JsonLd } from "../common/JsonLd";
import { PageHead } from "../common/PageHead";
import { ImageWithFallback } from "../figma/ImageWithFallback";
import { YouTubeCarousel } from "../YouTubeCarousel";

const SECTORS = [
  {
    label: "Trading & Distribution",
    accent: "#0b4881",
    items: [
      "Hardware & Industrial Tools",
      "Medicines & Drugs",
      "Fuel",
      "Livestock",
      "Medical Equipment",
      "Chemicals",
      "Perfumes & Cosmetics",
      "Agricultural Products & Accessories",
      "FMCG",
    ],
  },
  {
    label: "Retail",
    accent: "#7c3aed",
    items: [
      "Clothes & Wearing",
      "Electronics & Mechanicals",
      "Furniture & Artworks",
      "Safety & Industrial Materials",
      "Hardware Tools",
      "Computers & Electronics",
      "Toys & Gadgets",
      "Automotive Vehicle Dealers",
      "Spare Parts",
    ],
  },
  {
    label: "Manufacturing",
    accent: "#0d9488",
    items: [
      "Cement Production",
      "Ready Mix Concrete",
      "Shoes",
      "Aluminum Structures",
      "Packaging & Displays",
      "Clothes & Wearing",
      "Medical Lenses",
      "Plastic",
      "Chips & Flakes",
      "Chocolate & Sweets",
    ],
  },
  {
    label: "Services",
    accent: "#d97706",
    items: [
      "Beauty Shops & Spa",
      "Pest Control",
      "Maintenance & Repair",
      "Automotive Services",
      "Facilities Management",
      "Cleaning Services",
      "Subscription & Billing",
      "Safeguard & Security Services",
    ],
  },
];

const TESTIMONIALS = [
  {
    quote:
      "Reports used to take three to five days, stitched together from a dozen spreadsheet versions. Now Accounting and Analytics live in one platform and I get the numbers in real time.",
    author: "Sarah Johnson",
    role: "Operations Manager",
    company: "TechCorp Solutions",
    image:
      "https://images.unsplash.com/photo-1765648684613-b77086065bc1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGxhcHRvcCUyMHdvcmtpbmd8ZW58MXx8fHwxNzcwMzc0NjA5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    quote:
      "We were drowning in manual email and re-keying the same data everywhere. Axiom automated the repetitive work, and the whole team moves noticeably faster now.",
    author: "Michael Chen",
    role: "CEO",
    company: "Growth Enterprises",
    image:
      "https://images.unsplash.com/photo-1739285452621-59d92842fcc8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHBlb3BsZSUyMGhhbmRzaGFrZSUyMHBhcnRuZXJzaGlwfGVufDF8fHx8MTc3MDMyOTU0OXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    quote:
      "CRM, HR, and project management finally sit in one system instead of scattered tools. Onboarding is quicker and I can see status across every operation in real time.",
    author: "Emily Rodriguez",
    role: "Finance Director",
    company: "Urban Manufacturing",
    image:
      "https://images.unsplash.com/photo-1758518727888-ffa196002e59?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHdvbWFuJTIwc21pbGluZ3xlbnwxfHx8fDE3NzAyODAyMzF8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const MODULE_COMPONENTS: Record<string, React.ComponentType> = {
  Accounting: Accounting,
  "Human Resources": HumanResources,
  CRM: Crm,
  "Asset Management": AssetManagenent,
  Payroll: Payroll,
  Inventory: Inventory,
  Manufacturing: Manufacturing,
  Sales: Sales,
  Purchase: Purchase,
  Projects: Projects,
  "Email & Communication": EmailAndCommunication,
  Quality: Quality,
  "Mobile App": MobileApp,
  "E-Commerce": ECommerce,
  "Workflow & Automation": WorkflowAndAutomation,
  "Reporting & Analytics": ReportingAndAnalytics,
  POS: Pos,
  Website: Website,
  Support: Support,
  "Marketing Automation": MarketingAutomation,
  "Field Service": FieldServices,
  "To-Do & Notes": TodosAndNotes,
  "Document Management": DocumentsManagement,
  "Fleet Management": FleetManagement,
};

const INTEGRATIONS = [
  {
    label: "Email & Calendar",
    desc: "Sync with Gmail, Outlook, and other email providers",
    color: "bg-[#0b4881]/10 dark:bg-blue-500/20",
    iconColor: "text-[#0b4881] dark:text-blue-400",
    path: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  },
  {
    label: "Payment Gateways",
    desc: "Accept payments via Stripe, PayPal, and more",
    color: "bg-red-100 dark:bg-red-500/20",
    iconColor: "text-red-600 dark:text-red-400",
    path: "M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z",
  },
  {
    label: "Analytics Tools",
    desc: "Connect Google Analytics, Mixpanel, and others",
    color: "bg-[#0b4881]/10 dark:bg-blue-500/20",
    iconColor: "text-[#0b4881] dark:text-blue-400",
    path: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  },
  {
    label: "Accounting Software",
    desc: "Import data from QuickBooks, Xero, and more",
    color: "bg-red-100 dark:bg-red-500/20",
    iconColor: "text-red-600 dark:text-red-400",
    path: "M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
  },
  {
    label: "E-commerce",
    desc: "Sync with Shopify, WooCommerce, and more",
    color: "bg-[#0b4881]/10 dark:bg-blue-500/20",
    iconColor: "text-[#0b4881] dark:text-blue-400",
    path: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  },
  {
    label: "Communication",
    desc: "Integrate Slack, Teams, and messaging apps",
    color: "bg-red-100 dark:bg-red-500/20",
    iconColor: "text-red-600 dark:text-red-400",
    path: "M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z",
  },
];

function DashboardMockup() {
  const bars = [45, 62, 48, 78, 65, 88, 72, 95, 82, 97, 90, 100];
  return (
    <div className="relative">
      <div className="absolute -inset-4 bg-blue-100 dark:bg-blue-900/20 rounded-3xl blur-2xl opacity-50" />
      <div className="relative bg-white dark:bg-[#0f2040] rounded-2xl shadow-2xl overflow-hidden border border-blue-100 dark:border-blue-800/30">
        <div className="bg-gray-50 dark:bg-[#0a1628] px-4 py-3 flex items-center gap-2 border-b border-gray-100 dark:border-blue-900/30">
          <div className="w-3 h-3 rounded-full bg-red-400" />
          <div className="w-3 h-3 rounded-full bg-yellow-400" />
          <div className="w-3 h-3 rounded-full bg-green-400" />
          <span className="ml-3 text-xs text-gray-400 dark:text-blue-300 font-mono">
            Axiom ERP Dashboard
          </span>
        </div>
        <div className="p-4">
          <div className="grid grid-cols-3 gap-2 mb-4">
            {[
              {
                label: "Revenue",
                value: "$2.4M",
                change: "↑ 12.5%",
                bg: "bg-blue-50 dark:bg-blue-900/30",
                color: "text-[#0b4881] dark:text-blue-300",
              },
              {
                label: "Orders",
                value: "1,847",
                change: "↑ 8.3%",
                bg: "bg-green-50 dark:bg-green-900/20",
                color: "text-green-700 dark:text-green-400",
              },
              {
                label: "Customers",
                value: "3,291",
                change: "↑ 5.1%",
                bg: "bg-purple-50 dark:bg-purple-900/20",
                color: "text-purple-700 dark:text-purple-400",
              },
            ].map((kpi) => (
              <div key={kpi.label} className={`${kpi.bg} rounded-xl p-3`}>
                <div className="text-[10px] text-gray-500 dark:text-gray-400 mb-0.5">
                  {kpi.label}
                </div>
                <div
                  className={`text-base font-bold ${kpi.color} font-display`}
                >
                  {kpi.value}
                </div>
                <div className="text-[10px] text-green-500">{kpi.change}</div>
              </div>
            ))}
          </div>
          <div className="bg-gray-50 dark:bg-[#0a1628] rounded-xl p-3 mb-4">
            <div className="text-[10px] text-gray-500 dark:text-gray-400 mb-2">
              Monthly Revenue 2026
            </div>
            <div className="flex items-end gap-1 h-16">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="flex-1 rounded-t"
                  style={{
                    height: `${h}%`,
                    backgroundColor:
                      i === 11 ? "#0b4881" : i >= 9 ? "#3b82f6" : "#bfdbfe",
                  }}
                />
              ))}
            </div>
          </div>
          <div className="space-y-2">
            {[
              {
                label: "Invoice #4521",
                sub: "TechCorp Solutions",
                badge: "Paid",
                bgBadge: "bg-green-100 dark:bg-green-900/40",
                txtBadge: "text-green-700 dark:text-green-400",
              },
              {
                label: "PO-2847",
                sub: "Global Supplies Inc.",
                badge: "Pending",
                bgBadge: "bg-yellow-100 dark:bg-yellow-900/40",
                txtBadge: "text-yellow-700 dark:text-yellow-400",
              },
              {
                label: "Support #1023",
                sub: "Resolved in 2h",
                badge: "Done",
                bgBadge: "bg-blue-100 dark:bg-blue-900/40",
                txtBadge: "text-blue-700 dark:text-blue-400",
              },
            ].map((item) => (
              <div
                key={item.label}
                className="flex items-center justify-between py-1.5 border-b border-gray-100 dark:border-blue-900/20 last:border-0"
              >
                <div>
                  <div className="text-xs font-medium text-gray-800 dark:text-gray-100">
                    {item.label}
                  </div>
                  <div className="text-[10px] text-gray-400">{item.sub}</div>
                </div>
                <span
                  className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${item.bgBadge} ${item.txtBadge}`}
                >
                  {item.badge}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function CheckIcon({ blue }: { blue?: boolean }) {
  return (
    <svg
      className={`w-5 h-5 flex-shrink-0 ${blue ? "text-[#0b4881] dark:text-blue-400" : "text-green-600 dark:text-green-500"}`}
      fill="currentColor"
      viewBox="0 0 20 20"
    >
      <path
        fillRule="evenodd"
        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/** Homepage SoftwareApplication schema; module names from the on-page catalog. */
const softwareApplicationJsonLd: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Axiom ERP",
  url: `${SITE_ORIGIN}/`,
  applicationCategory: "BusinessApplication",
  // Web ERP accessed via browser — no native OS binary is distributed.
  operatingSystem: "Web",
  description: PAGE_DESCRIPTIONS.home,
  featureList: MODULES.map((module) => module.label),
};

export function HomePage() {
  const { navigate } = useNavigation();

  return (
    <div>
      <PageHead page="home" />
      <JsonLd data={softwareApplicationJsonLd} />
      {/* ── Hero ── */}
      <section className="bg-gradient-to-br from-[#eff6ff] via-white to-[#f8fafc] dark:from-[#0a1628] dark:via-[#0d1e36] dark:to-[#0a1628] py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div>
              <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300 rounded-full mb-6 tracking-wide">
                NEXT-GENERATION ERP PLATFORM
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold text-[#0f1c2e] dark:text-white leading-[1.15] mb-6">
                One platform.{" "}
                <span className="text-[#0b4881] dark:text-blue-400">
                  Total control.
                </span>{" "}
                Unlimited growth.
              </h1>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-8 max-w-lg">
                Empowering your business with secure, scalable, and unified
                digital solutions from finance and HR to sales and
                manufacturing.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <button
                  onClick={() => navigate("contact")}
                  className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-xl transition-all duration-200 shadow-md font-display"
                >
                  Start Now Free Trial
                </button>
                <button
                  onClick={() => navigate("contact")}
                  className="px-6 py-3 border-2 border-[#0b4881] dark:border-blue-400 text-[#0b4881] dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-200 font-display"
                >
                  Book a Demo
                </button>
              </div>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                No credit card required • Instant access
              </p>
            </div>
            <div className="lg:pl-6">
              <DashboardMockup />
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats bar ── */}
      <section className="bg-[#0b4881] dark:bg-[#060f1e] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "400+", label: "Daily Users" },
              { value: "20+", label: "Integrated Modules" },
              { value: "99.9%", label: "Uptime SLA" },
              { value: "15+", label: "Industry Sectors" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl font-bold text-white mb-1">
                  {s.value}
                </div>
                <div className="text-blue-200 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pre-modules banner ── */}
      <section className="py-16 bg-white dark:bg-[#0a1628]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0f1c2e] dark:text-white mb-4">
            Secure, scalable, and seamless solutions{" "}
            <span className="text-[#0b4881] dark:text-blue-400">
              built to power your growth
            </span>
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Every module works independently or together, giving you the
            flexibility to start small and scale infinitely.
          </p>
        </div>
      </section>

      {/* ── Modules grid (image cards) ── */}
      <section className="pb-20 bg-white dark:bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-10">
            {MODULES.map((mod, index) => {
              const Icon = mod.icon;
              const ModuleComponent = MODULE_COMPONENTS[mod.label];
              return (
                <div
                  key={index}
                  className="group bg-white dark:bg-gray-700 rounded-xl overflow-hidden border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-all duration-300 cursor-pointer"
                  onClick={() => navigate("solutions")}
                >
                  <div className="aspect-[4/3] bg-gray-100 dark:bg-gray-600 relative overflow-hidden">
                    {ModuleComponent ? (
                      <div className="absolute inset-0 w-full h-full">
                        <ModuleComponent />
                      </div>
                    ) : (
                      <ImageWithFallback
                        src={`https://images.unsplash.com/${mod.img}?w=600&h=450&fit=crop&auto=format`}
                        alt={mod.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent">
                      <div className="absolute bottom-0 left-0 p-4">
                        <div className="flex items-center gap-2">
                          <Icon className="w-5 h-5 text-white" />
                          <h3 className="font-semibold text-white">
                            {mod.label}
                          </h3>
                        </div>
                      </div>
                    </div>
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                      <p className="text-sm text-white text-center">
                        {mod.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-300 mb-4">
              And many more...
            </p>
            <button
              onClick={() => navigate("solutions")}
              className="text-[#0b4881] dark:text-blue-400 hover:text-[#0a3d6e] dark:hover:text-blue-300 font-semibold inline-flex items-center gap-2 transition-colors duration-200"
            >
              Explore all modules <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ── Where technology meets agility ── */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1e36]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300 rounded-full mb-5 tracking-wide uppercase">
              Our Approach
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f1c2e] dark:text-white">
              Where technology meets agility{" "}
              <span className="text-[#0b4881] dark:text-blue-400">
                to power your growth
              </span>
            </h2>
          </div>

          {/* Our Vision */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="http://holdco.co/files/image-2.webp"
                alt="Team collaborating on business vision"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            <div>
              <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300 rounded-full mb-4 tracking-wide uppercase">
                Our Vision
              </span>
              <h3 className="font-display text-2xl font-bold text-[#0f1c2e] dark:text-white mb-5">
                Built for speed, scale, and agility
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                In today's fast-paced environment, businesses require speed,
                scalability, and agility. AXIOM delivers secure, user-centric
                solutions that unify applications, data, and devices into one
                seamless experience — empowering you to focus on innovation,
                growth, and what matters most: your business.
              </p>
            </div>
          </div>

          {/* Mobility & Innovation */}
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300 rounded-full mb-4 tracking-wide uppercase">
                Mobility & Innovation
              </span>
              <h3 className="font-display text-2xl font-bold text-[#0f1c2e] dark:text-white mb-5">
                Empowering your mobile workforce
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
                At AXIOM, we enable enterprise mobility by delivering flexible
                and secure mobile solutions tailored to your strategy. Whether
                through advanced mobile applications or by extending your
                existing systems, we provide the tools, platforms, and expertise
                needed to support your mobile workforce.
              </p>
            </div>
            <div className="order-1 lg:order-2 rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="http://holdco.co/files/image-1.webp"
                alt="Professional working on mobile and laptop"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Why Choose AXIOM ── */}
      <section className="py-20 bg-white dark:bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300 rounded-full mb-5 tracking-wide uppercase">
              Why AXIOM
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f1c2e] dark:text-white mb-4">
              Why Choose{" "}
              <span className="text-[#0b4881] dark:text-blue-400">AXIOM</span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Choosing the right technology partner is critical to the success
              of your digital transformation. At AXIOM, we go beyond delivering
              software — we deliver long-term value, reliability, and
              partnership.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 xl:gap-8">
            {[
              {
                icon: "🏆",
                title: "Proven Expertise",
                body: "With over 20 years of experience in the business software and ERP domain, our team brings deep technical knowledge combined with strong business understanding — ensuring solutions that truly fit your organization.",
              },
              {
                icon: "🔗",
                title: "End-to-End Solutions",
                body: "From consulting and design to development, implementation, and support, we provide a complete service offering. You benefit from a single, reliable partner throughout your entire digital journey.",
              },
              {
                icon: "🎯",
                title: "Business-Driven Approach",
                body: "We don't just build systems — we solve business challenges. Our focus is on delivering the right solution that aligns with your processes, improves efficiency, and drives measurable results.",
              },
              {
                icon: "⚙️",
                title: "Customization & Flexibility",
                body: "Every business is unique. We tailor our solutions to match your specific needs, ensuring scalability, adaptability, and long-term sustainability.",
              },
              {
                icon: "🌍",
                title: "Strong Local Presence, Broad Experience",
                body: "With a solid presence in the Middle Eastern market and experience across multiple industries, we understand local business challenges while applying international best practices.",
              },
              {
                icon: "🤝",
                title: "Dedicated Support & Partnership",
                body: "We act as an extension of your team. Our commitment doesn't end at delivery — we provide continuous support, guidance, and improvements to ensure your systems evolve with your business.",
              },
              {
                icon: "✅",
                title: "Quality & Reliability",
                body: "We follow structured methodologies and proven standards to deliver projects on time, within budget, and with the highest level of quality.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-gray-50 dark:bg-[#0f2040] rounded-2xl p-7 border border-border hover:border-[#0b4881]/40 dark:hover:border-blue-500/40 hover:shadow-md transition-all duration-200"
              >
                <div className="w-11 h-11 bg-blue-100 dark:bg-blue-900/40 rounded-xl flex items-center justify-center text-xl mb-5">
                  {item.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-[#0f1c2e] dark:text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quality & Price (from QualityPrice.tsx) ── */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Quality */}
            <div>
              <h2 className="text-3xl font-light text-gray-900 dark:text-white mb-6">
                Leading your{" "}
                <span className="font-semibold italic text-[#0b4881] dark:text-blue-400">
                  quality of work
                </span>
              </h2>
              <div className="space-y-8">
                {[
                  {
                    title: "Fully integrated",
                    body: "All apps work seamlessly together. One database, one interface, unlimited possibilities.",
                  },
                  {
                    title: "Open Source",
                    body: "Built with open-source technology. No vendor lock-in, full transparency, community-driven innovation.",
                  },
                  {
                    title: "User Friendly Experience",
                    body: "Clean, modern interface designed for productivity. Your team will actually enjoy using it.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#0b4881]/10 dark:bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg
                        className="w-6 h-6 text-[#0b4881] dark:text-blue-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        {item.body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Price */}
            <div>
              <h2 className="text-3xl font-light text-gray-900 dark:text-white mb-6">
                Fair{" "}
                <span className="font-semibold italic text-red-600 dark:text-red-500">
                  pricing
                </span>
              </h2>
              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">
                      $25
                    </span>
                    <span className="text-gray-600 dark:text-gray-400">
                      / user / month
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    One price, all apps included
                  </p>
                </div>
                <ul className="space-y-3 mb-8">
                  {[
                    "All apps included",
                    "Unlimited users on free plan",
                    "No setup fees",
                    "Cancel anytime",
                  ].map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-3 text-gray-700 dark:text-gray-300"
                    >
                      <CheckIcon />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => navigate("contact")}
                  className="w-full bg-[#0b4881] hover:bg-[#094070] text-white py-3 rounded-lg font-medium transition-colors"
                >
                  Start now It's free
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Productivity (from ProductivitySection.tsx) ── */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-gray-900 dark:text-white mb-4">
              Optimized for{" "}
              <span className="font-semibold italic text-[#0b4881] dark:text-blue-400">
                productivity
              </span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Every detail designed to help you work faster and smarter
            </p>
          </div>
          <div className="space-y-20">
            {/* Feature 1 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                  Everything at your fingertips
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  Access all your business data from one clean, unified
                  interface. Switch between apps instantly without losing
                  context.
                </p>
                <ul className="space-y-3">
                  {[
                    "Single database for all your apps",
                    "Real-time data synchronization",
                    "Powerful search across all modules",
                  ].map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-gray-700 dark:text-gray-300"
                    >
                      <CheckIcon blue />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-white dark:bg-gray-700 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-600">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=640&h=360&fit=crop&auto=format"
                  alt="Unified business dashboard"
                  className="w-full aspect-video object-cover"
                />
              </div>
            </div>
            {/* Feature 2 */}
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1 bg-white dark:bg-gray-700 rounded-xl shadow-lg overflow-hidden border border-gray-200 dark:border-gray-600">
                <img
                  src="https://images.unsplash.com/photo-1555421689-491a97ff2040?w=640&h=360&fit=crop&auto=format"
                  alt="Workflow automation"
                  className="w-full aspect-video object-cover"
                />
              </div>
              <div className="order-1 lg:order-2">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
                  Automate repetitive tasks
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
                  Set up automated workflows that save hours every week. Let
                  Axiom handle the routine so you can focus on growth.
                </p>
                <ul className="space-y-3">
                  {[
                    "Automated email workflows",
                    "Smart task assignment",
                    "Scheduled reports and alerts",
                  ].map((p) => (
                    <li
                      key={p}
                      className="flex items-start gap-3 text-gray-700 dark:text-gray-300"
                    >
                      <CheckIcon blue />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── YouTube videos ── */}
      <YouTubeCarousel />

      {/* ── Integrations (from IntegrationSection.tsx) ── */}

      {/* ── Testimonials (from Testimonials.tsx) ── */}
      <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-light text-gray-900 dark:text-white mb-4">
              Join{" "}
              <span className="font-semibold italic text-[#0b4881] dark:text-blue-400">
                30+ businesses
              </span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              See what our customers have to say
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t, i) => (
              <div
                key={i}
                className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, j) => (
                    <svg
                      key={j}
                      className="w-5 h-5 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-8">
                  "{t.quote}"
                </p>
                <div className="hidden flex items-center gap-3">
                  <ImageWithFallback
                    src={t.image}
                    alt={t.author}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {t.author}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {t.role}, {t.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA (from CTA.tsx) ── */}
      <section className="py-24 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-light text-gray-900 dark:text-white mb-6">
            Unleash{" "}
            <span className="font-semibold italic text-[#0b4881] dark:text-blue-400">
              your growth potential
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10">
            Start using Axiom today. All apps included, no credit card required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate("contact")}
              className="bg-[#0b4881] hover:bg-[#094070] text-white px-8 py-3 rounded-lg text-base font-medium shadow-sm transition-colors font-display"
            >
              Start now It's free
            </button>
            <button
              onClick={() => navigate("contact")}
              className="border-2 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 text-gray-700 dark:text-gray-200 px-8 py-3 rounded-lg text-base font-medium transition-all duration-300"
            >
              Schedule a demo
            </button>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
