import {
  ArrowRight,
  CheckCircle2,
  Globe,
  Layers,
  Shield,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useNavigation } from "../../contexts/NavigationContext";
import { CTASection } from "../common/CTASection";
import { PageHead } from "../common/PageHead";

/**
 * Highlight pillar shown in the Enterprise value section.
 */
interface EnterprisePillar {
  icon: LucideIcon;
  title: string;
  desc: string;
  accent: string;
}

/**
 * Grouped module list for the Enterprise catalog section.
 */
interface ModuleGroup {
  label: string;
  items: string[];
}

const PILLARS: EnterprisePillar[] = [
  {
    icon: Layers,
    title: "24+ Integrated Modules",
    desc: "Every department connected — finance, HR, manufacturing, CRM, e-commerce, and more — in one unified platform.",
    accent: "#0b4881",
  },
  {
    icon: Zap,
    title: "Workflow Automation",
    desc: "Eliminate repetitive tasks with intelligent automation across approval chains, notifications, and data entry.",
    accent: "#7c3aed",
  },
  {
    icon: Shield,
    title: "Enterprise-Grade Security",
    desc: "Role-based access control, audit trails, two-factor authentication, and full data encryption at rest and in transit.",
    accent: "#0d9488",
  },
  {
    icon: Globe,
    title: "Multi-Entity & Multi-Currency",
    desc: "Manage multiple companies, branches, and currencies from a single login with consolidated reporting.",
    accent: "#d97706",
  },
];

const MODULE_GROUPS: ModuleGroup[] = [
  {
    label: "Finance & Accounting",
    items: ["Accounting", "Budgeting", "Asset Management", "Payroll"],
  },
  {
    label: "Operations",
    items: ["Inventory", "Manufacturing", "Purchase", "Quality"],
  },
  {
    label: "Sales & Marketing",
    items: ["Sales", "CRM", "E-Commerce", "Marketing Automation"],
  },
  {
    label: "People & Productivity",
    items: ["Human Resources", "Projects", "Fleet Management", "Field Service"],
  },
  {
    label: "Digital & Support",
    items: ["Website", "POS", "Support", "Document Management"],
  },
  {
    label: "Intelligence",
    items: [
      "Reporting & Analytics",
      "Workflow & Automation",
      "Mobile App",
      "Email & Communication",
    ],
  },
];

const HERO_STATS: { value: string; label: string }[] = [
  { value: "24+", label: "Modules included" },
  { value: "Unlimited", label: "Users" },
  { value: "99.9%", label: "Uptime SLA" },
  { value: "15+", label: "Industry sectors" },
];

/**
 * Product landing page for the Axiom Enterprise plan.
 */
export function EnterprisePage() {
  const { navigate } = useNavigation();

  return (
    <div className="bg-white dark:bg-[#0a1628]">
      <PageHead page="solutionsEnterprise" />
      <section className="relative bg-[#0f1c2e] dark:bg-[#060f1e] overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&h=700&fit=crop&auto=format"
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
                Full Suite
              </span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6">
              Axiom <br />
              <span className="text-blue-400">Enterprise</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-10 max-w-xl">
              The complete Axiom platform. Unlimited users, all 24+ modules,
              advanced automation, and enterprise security — built to scale with
              you from hundreds to thousands of transactions a day.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => navigate("contact")}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all font-display"
              >
                Request a Demo <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => navigate("solutions")}
                className="px-7 py-3.5 border-2 border-white/30 hover:border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all font-display"
              >
                Browse All Modules
              </button>
            </div>
          </div>
        </div>

        <div className="relative border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {HERO_STATS.map((stat) => (
              <div key={stat.label}>
                <div className="font-display text-2xl font-bold text-white">
                  {stat.value}
                </div>
                <div className="text-sm text-blue-300 mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest uppercase bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300 rounded-full mb-5">
              Why Enterprise
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f1c2e] dark:text-white mb-4">
              Built for businesses without limits
            </h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              When your operations outgrow entry-level tools, Axiom Enterprise
              gives you the depth, control, and scale you need.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="group relative bg-white dark:bg-[#0f2040] rounded-2xl p-6 border border-border hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  <div
                    className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500 rounded-t-2xl"
                    style={{ backgroundColor: pillar.accent }}
                  />
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center mb-5"
                    style={{ backgroundColor: `${pillar.accent}18` }}
                  >
                    <Icon
                      className="w-5 h-5"
                      style={{ color: pillar.accent }}
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display font-bold text-[#0f1c2e] dark:text-white mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50 dark:bg-[#0d1e36]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-14">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f1c2e] dark:text-white mb-4 leading-tight">
                Every module your business will ever need
              </h2>
              <p className="text-gray-500 dark:text-gray-400 text-lg leading-relaxed mb-6">
                Axiom Enterprise ships with 24+ modules covering every business
                function. Activate what you need today, unlock more as you grow
                — with zero migration cost.
              </p>
              <button
                type="button"
                onClick={() => navigate("solutions")}
                className="inline-flex items-center gap-2 text-[#0b4881] dark:text-blue-400 font-semibold hover:gap-3 transition-all"
              >
                See all modules <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=800&h=560&fit=crop&auto=format"
                alt="Enterprise platform"
                className="w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b4881]/60 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <div className="text-white font-display font-bold text-lg">
                  One platform. Total control.
                </div>
                <div className="text-blue-200 text-sm mt-1">
                  All departments. All data. All in sync.
                </div>
              </div>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MODULE_GROUPS.map((group) => (
              <div
                key={group.label}
                className="bg-white dark:bg-[#0f2040] rounded-2xl p-5 border border-border"
              >
                <h4 className="font-display font-bold text-[#0b4881] dark:text-blue-400 text-sm uppercase tracking-widest mb-3">
                  {group.label}
                </h4>
                <ul className="space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle2
                        className="w-3.5 h-3.5 text-green-500 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-sm text-gray-600 dark:text-gray-300">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white dark:bg-[#0a1628]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h3 className="font-display text-2xl font-bold text-[#0f1c2e] dark:text-white mb-3">
            Not sure Enterprise is the right fit?
          </h3>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Compare all plans to find what matches your team size and business
            stage.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate("pricing")}
              className="px-5 py-2.5 bg-[#0b4881] hover:bg-[#0a3d6e] text-white font-semibold rounded-xl transition-all text-sm font-display"
            >
              View Pricing
            </button>
            <button
              type="button"
              onClick={() => navigate("solutionsExpress")}
              className="px-5 py-2.5 border border-[#0b4881] dark:border-blue-400 text-[#0b4881] dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all text-sm"
            >
              Axiom Express
            </button>
            <button
              type="button"
              onClick={() => navigate("solutionsSbe")}
              className="px-5 py-2.5 border border-[#0b4881] dark:border-blue-400 text-[#0b4881] dark:text-blue-400 font-semibold rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all text-sm"
            >
              Axiom SBE
            </button>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
