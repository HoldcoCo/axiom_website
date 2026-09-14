import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, X, Check } from 'lucide-react';
import { useNavigation } from '../../contexts/NavigationContext';
import { MODULES, type Module } from '../../data/modules';
import { CTASection } from '../common/CTASection';
import { PageHead } from '../common/PageHead';
import Accounting from '../../../imports/Accounting';
import HumanResources from '../../../imports/HumanResources';
import Crm from '../../../imports/Crm';
import AssetManagenent from '../../../imports/AssetManagenent';
import Payroll from '../../../imports/Payroll';
import Inventory from '../../../imports/Inventory';
import Manufacturing from '../../../imports/Manufacturing';
import Sales from '../../../imports/Sales';
import Purchase from '../../../imports/Purchase';
import Projects from '../../../imports/Projects';
import EmailAndCommunication from '../../../imports/EmailAndCommunication';
import Quality from '../../../imports/Quality';
import MobileApp from '../../../imports/MobileApp';
import ECommerce from '../../../imports/ECommerce';
import WorkflowAndAutomation from '../../../imports/WorkflowAndAutomation';
import ReportingAndAnalytics from '../../../imports/ReportingAndAnalytics';
import Pos from '../../../imports/Pos';
import Website from '../../../imports/Website';
import Support from '../../../imports/Support';
import MarketingAutomation from '../../../imports/MarketingAutomation';
import FieldServices from '../../../imports/FieldServices';
import TodosAndNotes from '../../../imports/TodosAndNotes';
import DocumentsManagement from '../../../imports/DocumentsManagement';
import FleetManagement from '../../../imports/FleetManagement';

const MODULE_COMPONENTS: Record<string, React.ComponentType> = {
  'Accounting': Accounting,
  'Human Resources': HumanResources,
  'CRM': Crm,
  'Asset Management': AssetManagenent,
  'Payroll': Payroll,
  'Inventory': Inventory,
  'Manufacturing': Manufacturing,
  'Sales': Sales,
  'Purchase': Purchase,
  'Projects': Projects,
  'Email & Communication': EmailAndCommunication,
  'Quality': Quality,
  'Mobile App': MobileApp,
  'E-Commerce': ECommerce,
  'Workflow & Automation': WorkflowAndAutomation,
  'Reporting & Analytics': ReportingAndAnalytics,
  'POS': Pos,
  'Website': Website,
  'Support': Support,
  'Marketing Automation': MarketingAutomation,
  'Field Service': FieldServices,
  'To-Do & Notes': TodosAndNotes,
  'Document Management': DocumentsManagement,
  'Fleet Management': FleetManagement,
};

function ModuleCard({ mod, onClick }: { mod: Module; onClick: () => void }) {
  const Icon = mod.icon;
  const ModuleComponent = MODULE_COMPONENTS[mod.label];
  return (
    <div
      className="group relative overflow-hidden rounded-2xl cursor-pointer aspect-[4/3]"
      onClick={onClick}
    >
      {ModuleComponent ? (
        <div className="absolute inset-0 w-full h-full">
          <div className="w-full h-full scale-[1.3]" style={{ transformOrigin: 'center' }}>
            <ModuleComponent />
          </div>
        </div>
      ) : (
        <img
          src={`https://images.unsplash.com/${mod.img}?w=600&h=450&fit=crop&auto=format`}
          alt={mod.label}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
      )}
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      {/* Hover overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ backgroundColor: `${mod.accent}66` }} />

      {/* Tag */}
      <div className="absolute top-3 left-3">
        <span className="text-[10px] font-black tracking-widest px-2 py-1 rounded-md text-white/90" style={{ backgroundColor: `${mod.accent}cc` }}>
          {mod.tag}
        </span>
      </div>

      {/* Hover: description */}
      <div className="absolute inset-x-0 top-10 px-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
        <p className="text-white/85 text-xs leading-relaxed line-clamp-3">{mod.desc}</p>
      </div>

      {/* Bottom bar */}
      <div className="absolute bottom-0 inset-x-0 p-4 flex items-end justify-between">
        <div>
          <div className="flex items-center gap-2 mb-0.5">
            <Icon className="w-4 h-4 text-white" />
            <h3 className="font-display font-bold text-white text-sm leading-tight">{mod.label}</h3>
          </div>
        </div>
        <div className="w-7 h-7 rounded-full bg-white/15 border border-white/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shrink-0 ml-2">
          <ArrowRight className="w-3.5 h-3.5 text-white" />
        </div>
      </div>
    </div>
  );
}

function ModuleDialog({ mod, onNavigate, onPrevious, onNext }: { mod: Module; onNavigate: (p: 'contact') => void; onPrevious: () => void; onNext: () => void }) {
  const Icon = mod.icon;
  const ModuleComponent = MODULE_COMPONENTS[mod.label];
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
      <Dialog.Content className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Left Arrow */}
        <button
          onClick={onPrevious}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center transition-all hover:scale-110 z-10"
          aria-label="Previous module"
        >
          <ArrowRight className="w-6 h-6 text-white rotate-180" />
        </button>

        <div className="relative bg-white dark:bg-[#0f2040] rounded-3xl shadow-2xl w-full max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
          {/* Header image */}
          <div className="relative h-52 shrink-0 overflow-hidden">
            {ModuleComponent ? (
              <div className="absolute inset-0 w-full h-full flex items-center justify-center">
                <div className="w-full h-full scale-[1.1]" style={{ transformOrigin: 'center' }}>
                  <ModuleComponent />
                </div>
              </div>
            ) : (
              <img
                src={`https://images.unsplash.com/${mod.img}?w=800&h=400&fit=crop&auto=format`}
                alt={mod.label}
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="absolute inset-0" style={{ background: `linear-gradient(135deg, ${mod.accent}55 0%, transparent 60%)` }} />
            <div className="absolute bottom-5 left-6 flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl flex items-center justify-center" style={{ backgroundColor: mod.accent }}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <span className="text-[10px] font-black tracking-widest text-white/70 block">{mod.tag}</span>
                <Dialog.Title className="font-display font-bold text-white text-xl leading-tight">{mod.label}</Dialog.Title>
              </div>
            </div>

            {/* CTA Buttons in Header */}
            <div className="absolute bottom-5 right-6 flex gap-3">
              <button
                onClick={() => onNavigate('contact')}
                className="px-5 py-2.5 rounded-xl text-white font-bold font-display text-sm transition-all hover:opacity-90 shadow-lg"
                style={{ backgroundColor: mod.accent }}
              >
                Request a Demo
              </button>
              <button
                onClick={() => onNavigate('contact')}
                className="px-5 py-2.5 rounded-xl border-2 border-white text-white text-sm font-bold font-display transition-all hover:bg-white/20 shadow-lg backdrop-blur-sm bg-white/10"
              >
                Start Free Trial
              </button>
            </div>

            <Dialog.Close className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/30 hover:bg-black/50 flex items-center justify-center transition-colors">
              <X className="w-4 h-4 text-white" />
            </Dialog.Close>
          </div>

          {/* Body */}
          <div className="overflow-y-auto flex-1 p-8">
            <Dialog.Description className="text-gray-600 dark:text-gray-300 leading-relaxed mb-6">
              {mod.desc}
            </Dialog.Description>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {mod.highlights.map((h) => (
                <div key={h.label} className="rounded-2xl p-4 border border-border bg-gray-50 dark:bg-[#0a1628]">
                  <div className="font-display text-2xl font-black mb-0.5" style={{ color: mod.accent }}>{h.stat}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">{h.label}</div>
                </div>
              ))}
            </div>

            {/* Features */}
            <h4 className="font-display font-bold text-sm text-[#0f1c2e] dark:text-white mb-3 uppercase tracking-wider">Key Capabilities</h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mb-6">
              {mod.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: mod.accent }} />
                  <span className="text-sm text-gray-600 dark:text-gray-300">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right Arrow */}
        <button
          onClick={onNext}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center transition-all hover:scale-110 z-10"
          aria-label="Next module"
        >
          <ArrowRight className="w-6 h-6 text-white" />
        </button>
      </Dialog.Content>
    </Dialog.Portal>
  );
}

export function SolutionsPage() {
  const { navigate } = useNavigation();
  const [open, setOpen] = useState<string | null>(null);
  const activeModule = MODULES.find((m) => m.label === open) ?? null;
  const activeModuleIndex = activeModule ? MODULES.findIndex((m) => m.label === open) : -1;

  const goToPrevious = () => {
    const prevIndex = activeModuleIndex > 0 ? activeModuleIndex - 1 : MODULES.length - 1;
    setOpen(MODULES[prevIndex].label);
  };

  const goToNext = () => {
    const nextIndex = activeModuleIndex < MODULES.length - 1 ? activeModuleIndex + 1 : 0;
    setOpen(MODULES[nextIndex].label);
  };

  return (
    <div className="bg-white dark:bg-[#0a1628]">
      <PageHead page="solutions" />
      {/* ── Plan selector ── */}
      <section className="py-12 bg-gray-50 dark:bg-[#0d1e36] border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-6">
            Choose your plan
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                page: "solutionsExpress" as const,
                name: "Axiom Express",
                tag: "Entry Level",
                desc: "Finance & Accounting + Basic CRM for up to 2 users.",
                accent: "#0b4881",
                bg: "bg-blue-50 dark:bg-blue-950/30",
                border: "border-blue-200 dark:border-blue-800/50",
                tagColor:
                  "bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300",
              },
              {
                page: "solutionsSbe" as const,
                name: "Axiom SBE",
                tag: "Small Business",
                desc: "Accounting, Stock, Sales & Purchase — the core four.",
                accent: "#0d9488",
                bg: "bg-teal-50 dark:bg-teal-950/30",
                border: "border-teal-200 dark:border-teal-800/50",
                tagColor:
                  "bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300",
              },
              {
                page: "solutionsEnterprise" as const,
                name: "Axiom Enterprise",
                tag: "Full Suite",
                desc: "24+ modules, unlimited users, advanced automation.",
                accent: "#7c3aed",
                bg: "bg-violet-50 dark:bg-violet-950/30",
                border: "border-violet-200 dark:border-violet-800/50",
                tagColor:
                  "bg-violet-100 dark:bg-violet-900/40 text-violet-700 dark:text-violet-300",
              },
            ].map((plan) => (
              <button
                key={plan.page}
                type="button"
                onClick={() => navigate(plan.page)}
                className={`group text-left rounded-2xl border-2 p-6 ${plan.bg} ${plan.border} hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200`}
              >
                <span
                  className={`inline-block text-[10px] font-bold tracking-widest uppercase px-2.5 py-1 rounded-full mb-4 ${plan.tagColor}`}
                >
                  {plan.tag}
                </span>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display font-bold text-[#0f1c2e] dark:text-white text-lg">
                    {plan.name}
                  </h3>
                  <ArrowRight
                    className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-1 group-hover:translate-x-0"
                    style={{ color: plan.accent }}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {plan.desc}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Modules Grid ── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f1c2e] dark:text-white mb-2">
                All Modules
              </h2>
              <p className="text-gray-500 dark:text-gray-400">Click any module to explore features and capabilities</p>
            </div>
            <span className="hidden sm:block text-sm font-semibold text-gray-400 dark:text-gray-500">{MODULES.length} modules</span>
          </div>

          <Dialog.Root open={open !== null} onOpenChange={(o) => { if (!o) setOpen(null); }}>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 lg:gap-4">
              {MODULES.map((mod) => (
                <Dialog.Trigger key={mod.label} asChild>
                  <div onClick={() => setOpen(mod.label)}>
                    <ModuleCard mod={mod} onClick={() => setOpen(mod.label)} />
                  </div>
                </Dialog.Trigger>
              ))}
            </div>

            {activeModule && (
              <ModuleDialog
                mod={activeModule}
                onNavigate={(p) => { setOpen(null); navigate(p); }}
                onPrevious={goToPrevious}
                onNext={goToNext}
              />
            )}
          </Dialog.Root>
        </div>
      </section>

      {/* ── Stats Banner ── */}
      <section className="py-16 bg-gray-50 dark:bg-[#0d1e36]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden">
            {[
              { stat: '20+', label: 'Integrated modules' },
              { stat: '500+', label: 'Businesses running on Axiom' },
              { stat: '3×', label: 'Faster implementation' },
              { stat: '99.9%', label: 'Platform uptime' },
            ].map((item) => (
              <div key={item.label} className="bg-white dark:bg-[#0f2040] p-8 text-center">
                <div className="font-display text-4xl font-black text-[#0b4881] dark:text-blue-400 mb-1">{item.stat}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <CTASection />
    </div>
  );
}
