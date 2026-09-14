import { CheckCircle2, X, Square, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useNavigation } from '../../contexts/NavigationContext';
import { CTASection } from '../common/CTASection';
import { PageHead } from '../common/PageHead';

const TIERS = [
  {
    id: 'express',
    name: 'Axiom',
    nameHighlight: 'EXPRESS',
    badge: 'Entry Level',
    badgeColor: 'bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300',
    monthlyPrice: 12,
    yearlyPrice: 144,
    period: 'per 2 users / month',
    userLimit: 'Up to 2 users',
    highlight: false,
    color: 'border-border',
    cta: 'Get started',
    ctaHighlight: false,
    moduleLabel: 'ONE MODULE',
    modules: ['One module - Accounting or CRM', 'No implementation cost'],
    extraNote: null,
    supportAddOn: '$50 / hour · min. 5 hrs',
  },
  {
    id: 'sbe',
    name: 'Axiom',
    nameHighlight: 'SBE',
    badge: 'Golden Deal',
    badgeColor: 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300',
    monthlyPrice: 15,
    yearlyPrice: 169,
    period: 'per user / month',
    userLimit: 'Up to 5 users',
    maxNote: 'max 45$ / month',
    highlight: true,
    color: 'border-[#0b4881]',
    cta: 'Get started',
    ctaHighlight: true,
    moduleLabel: 'FOUR MODULES',
    modules: ['Accounting', 'Stock', 'Sales', 'Purchase'],
    extraNote: 'Implementation: $800 one-time fee',
    supportAddOn: '$50 / hour · min. 5 hrs',
  },
  {
    id: 'enterprise',
    name: 'Axiom',
    nameHighlight: 'ENTERPRISE',
    badge: 'Full platform',
    badgeColor: 'bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300',
    monthlyPrice: 25,
    yearlyPrice: 289,
    period: 'per user / month - subscription',
    subPeriodNote: '+ one-time implementation fee',
    userLimit: 'Unlimited users',
    highlight: false,
    color: 'border-border',
    cta: 'Book a free demo',
    ctaHighlight: false,
    moduleLabel: 'ALL MODULES',
    modules: [
      'All 12 modules included',
      'Accounting, CRM, HR & Payroll, Sales, Manufacturing, Procurement, E-commerce & more',
      'Implementation fee estimated by project',
    ],
    moduleNote: 'Quoted after a free scoping call - no surprises.',
    extraNote: null,
    supportAddOn: '$50 / hour · min. 5 hrs',
  },
];

const COMPARISON = [
  { feature: 'Number of Users', express: 'Up to 2', sbe: 'Up to 3', enterprise: 'Unlimited' },
  { feature: 'Finance & Accounting', express: true, sbe: true, enterprise: true },
  { feature: 'Stock / Inventory', express: false, sbe: true, enterprise: true },
  { feature: 'Sales', express: false, sbe: true, enterprise: true },
  { feature: 'Purchase', express: false, sbe: true, enterprise: true },
  { feature: 'CRM', express: 'Basic', sbe: false, enterprise: true },
  { feature: 'HR & Payroll', express: false, sbe: false, enterprise: true },
  { feature: 'Manufacturing', express: false, sbe: false, enterprise: true },
  { feature: 'Procurement', express: false, sbe: false, enterprise: true },
  { feature: 'E-commerce', express: false, sbe: false, enterprise: true },
  { feature: 'Implementation Cost', express: 'None', sbe: '$800 one-time', enterprise: 'By project' },
  { feature: 'Support Add-On', express: '$50/hr', sbe: '$50/hr', enterprise: '$50/hr' },
  { feature: 'Online Version', express: true, sbe: true, enterprise: true },
];

type CellValue = boolean | string;

function Cell({ val }: { val: CellValue }) {
  if (val === true) return <CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" />;
  if (val === false) return <X className="w-4 h-4 text-gray-300 dark:text-gray-600 mx-auto" />;
  return <span className="text-sm text-gray-700 dark:text-gray-300 font-medium">{val}</span>;
}

export function PricingPage() {
  const { navigate } = useNavigation();
  const [annual, setAnnual] = useState(false);

  return (
    <div>
      <PageHead page="pricing" />
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#eff6ff] to-white dark:from-[#0a1628] dark:to-[#0d1e36] py-16 lg:py-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300 rounded-full mb-5 tracking-wide uppercase">
            Pricing
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0f1c2e] dark:text-white mb-4 leading-tight">
            Competitive pricing tailored to{' '}
            <span className="text-[#0b4881] dark:text-blue-400">your business needs</span>
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Transparent pricing with no hidden fees. Start with a 30-day free trial on any plan.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center gap-3 bg-gray-100 dark:bg-[#0f2040] rounded-xl p-1">
            <button
              onClick={() => setAnnual(false)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                !annual
                  ? 'bg-white dark:bg-[#0b4881] text-[#0b4881] dark:text-white shadow-sm'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setAnnual(true)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
                annual
                  ? 'bg-white dark:bg-[#0b4881] text-[#0b4881] dark:text-white shadow-sm'
                  : 'text-gray-500 dark:text-gray-400'
              }`}
            >
              Annual
              <span className="ml-2 text-xs text-green-600 dark:text-green-400 font-bold">(Save more)</span>
            </button>
          </div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-12 bg-white dark:bg-[#0a1628]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6 items-stretch">
            {TIERS.map((tier) => {
              const price = annual ? tier.yearlyPrice : tier.monthlyPrice;

              return (
                <div
                  key={tier.id}
                  className={`relative bg-white dark:bg-[#0f2040] rounded-2xl border-2 ${tier.color} p-7 flex flex-col h-full ${
                    tier.highlight
                      ? 'shadow-2xl shadow-blue-100 dark:shadow-blue-900/30'
                      : 'shadow-sm'
                  } transition-all`}
                >
                  {/* 2-user stamp — express only */}
                  {tier.id === 'express' && (
                    <div className="absolute top-5 right-5 flex flex-col items-center justify-center w-14 h-14 rounded-full border-2 border-dashed border-orange-400 bg-orange-50 dark:bg-orange-950/40 pointer-events-none">
                      <span className="font-black text-lg leading-none text-orange-500 dark:text-orange-400">2</span>
                      <span className="text-[8px] font-bold uppercase tracking-wider text-orange-400 dark:text-orange-500 leading-none mt-0.5">users</span>
                    </div>
                  )}

                  {/* Badge */}
                  <div className="mb-4">
                    <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full ${tier.badgeColor}`}>
                      {tier.badge}
                    </span>
                  </div>

                  {/* Name */}
                  <h3 className="font-display text-xl font-bold text-[#0f1c2e] dark:text-white mb-1 tracking-wide">
                    {tier.name}{' '}
                    <span className="text-[#0b4881] dark:text-blue-400">
                      {tier.nameHighlight}
                    </span>
                  </h3>

                  {/* Price */}
                  <div className="flex items-end gap-1.5 mt-2 mb-1">
                    <span className="font-display text-5xl font-bold text-[#0f1c2e] dark:text-white leading-none">
                      ${price}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mb-0.5">{tier.period}</p>
                  {'subPeriodNote' in tier && (tier as { subPeriodNote?: string }).subPeriodNote && (
                    <p className="text-xs text-gray-400 dark:text-gray-500 italic">
                      {(tier as { subPeriodNote?: string }).subPeriodNote}
                    </p>
                  )}
                  <div className="flex items-center gap-1.5 mt-1 mb-5">
                    <Square className="w-3 h-3 text-gray-300 shrink-0" />
                    <span className="text-xs text-gray-500 dark:text-gray-400">{tier.userLimit}</span>
                    {'maxNote' in tier && (tier as { maxNote?: string }).maxNote && (
                      null
                    )}
                  </div>

                  {/* Online version */}
                  <div className="border-t border-border pt-4 mb-4">
                    <span className="text-sm font-semibold text-[#0b4881] dark:text-blue-400">Online version</span>
                  </div>

                  {/* Modules */}
                  <div className="mb-5 flex-1">
                    <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-3">
                      {tier.moduleLabel}
                    </p>
                    <ul className="space-y-2.5">
                      {tier.modules.map((mod, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{mod}</span>
                        </li>
                      ))}
                      {'moduleNote' in tier && (tier as { moduleNote?: string }).moduleNote && (
                        <li className="pl-6">
                          <p className="text-xs text-gray-400 dark:text-gray-500 italic">
                            {(tier as { moduleNote?: string }).moduleNote}
                          </p>
                        </li>
                      )}
                    </ul>

                    {tier.extraNote && (
                      <div className="mt-4 pt-3 border-t border-border">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                          <span className="text-sm text-gray-600 dark:text-gray-300">{tier.extraNote}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Support Add-On */}
                  <div className="bg-gray-50 dark:bg-[#0a1628]/50 rounded-xl p-3 mb-5">
                    <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-widest mb-1.5">
                      Support Add-On
                    </p>
                    <div className="flex items-center gap-2">
                      <Square className="w-3 h-3 text-gray-300 shrink-0" />
                      <span className="text-xs text-gray-500 dark:text-gray-400">{tier.supportAddOn}</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => navigate('contact')}
                    className={`w-full py-3 rounded-xl font-semibold text-sm transition-all font-display ${
                      tier.ctaHighlight
                        ? 'bg-[#0b4881] hover:bg-[#0a3d6e] text-white shadow-md'
                        : 'bg-gray-100 dark:bg-[#162035] hover:bg-gray-200 dark:hover:bg-[#1e3a5f] text-[#0f1c2e] dark:text-white'
                    }`}
                  >
                    {tier.cta}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-16 bg-gray-50 dark:bg-[#0d1e36]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#0f1c2e] dark:text-white text-center mb-8">
            Full Feature Comparison
          </h2>
          <div className="bg-white dark:bg-[#0f2040] rounded-2xl border border-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-50 dark:bg-[#0a1628] border-b border-border">
                    <th className="text-left py-4 px-5 text-sm font-semibold text-gray-600 dark:text-gray-400 w-1/2">
                      Feature
                    </th>
                    {TIERS.map((t) => (
                      <th key={t.id} className="py-4 px-3 text-center text-sm font-bold text-[#0f1c2e] dark:text-white font-display">
                        {t.nameHighlight}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row, i) => (
                    <tr
                      key={row.feature}
                      className={`border-b border-border last:border-0 ${
                        i % 2 === 0 ? '' : 'bg-gray-50/50 dark:bg-[#0a1628]/30'
                      }`}
                    >
                      <td className="py-3.5 px-5 text-sm text-gray-700 dark:text-gray-300">{row.feature}</td>
                      <td className="py-3.5 px-3 text-center"><Cell val={row.express} /></td>
                      <td className="py-3.5 px-3 text-center"><Cell val={row.sbe} /></td>
                      <td className="py-3.5 px-3 text-center"><Cell val={row.enterprise} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ strip */}
      <section className="py-12 bg-white dark:bg-[#0a1628]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            Questions about pricing? Our team is happy to help you find the right plan.
          </p>
          <button
            onClick={() => navigate('contact')}
            className="inline-flex items-center gap-2 text-[#0b4881] dark:text-blue-400 font-semibold hover:gap-3 transition-all"
          >
            Talk to Sales <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#0b4881] dark:bg-[#060f1e]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Start your 30-day free trial today
          </h2>
          <p className="text-blue-200 mb-8">No credit card required. Full access to all features during your trial.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('contact')}
              className="px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all font-display"
            >
              Start Now Free Trial
            </button>
            <button
              onClick={() => navigate('contact')}
              className="px-7 py-3.5 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all font-display"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </section>

      {/* <CTASection /> */}
    </div>
  );
}
