import {
  Factory, ShoppingBag, Heart, GraduationCap, Building2,
  UtensilsCrossed, Briefcase, Truck, HandHeart, Landmark, ArrowRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { useNavigation } from '../../contexts/NavigationContext';
import { CTASection } from '../common/CTASection';
import { PageHead } from '../common/PageHead';

const SECTOR_CATEGORIES = [
  {
    label: 'Trading & Distribution',
    accent: '#0b4881',
    items: [
      'Hardware & Industrial Tools', 'Medicines & Drugs', 'Fuel', 'Livestock',
      'Medical Equipment', 'Chemicals', 'Perfumes & Cosmetics',
      'Agricultural Products & Accessories', 'FMCG',
    ],
  },
  {
    label: 'Retail',
    accent: '#7c3aed',
    items: [
      'Clothes & Wearing', 'Electronics & Mechanicals', 'Furniture & Artworks',
      'Safety & Industrial Materials', 'Hardware Tools', 'Computers & Electronics',
      'Toys & Gadgets', 'Automotive Vehicle Dealers', 'Spare Parts',
    ],
  },
  {
    label: 'Manufacturing',
    accent: '#0d9488',
    items: [
      'Cement Production', 'Ready Mix Concrete', 'Shoes', 'Aluminum Structures',
      'Packaging & Displays', 'Clothes & Wearing', 'Medical Lenses',
      'Plastic', 'Chips & Flakes', 'Chocolate & Sweets',
    ],
  },
  {
    label: 'Services',
    accent: '#d97706',
    items: [
      'Beauty Shops & Spa', 'Pest Control', 'Maintenance & Repair',
      'Automotive Services', 'Facilities Management', 'Cleaning Services',
      'Subscription & Billing', 'Safeguard & Security Services',
    ],
  },
];

const SECTORS = [
  { icon: Factory, title: 'Manufacturing', modules: ['Manufacturing', 'Inventory', 'Quality', 'Purchase'], img: 'photo-1565043589221-1a6fd9ae45c7', desc: 'End-to-end production management BOMs, shop floor, quality control, and supply chain in one unified system.', span: 'lg:col-span-2 lg:row-span-2' },
  { icon: ShoppingBag, title: 'Retail & E-Commerce', modules: ['POS', 'E-Commerce', 'Inventory', 'CRM'], img: 'photo-1441986300917-64674bd600d8', desc: 'Omni-channel retail connecting in-store POS, online shop, inventory, and customer loyalty.', span: 'lg:col-span-1' },
  { icon: Heart, title: 'Healthcare', modules: ['HR', 'Finance', 'Inventory', 'Helpdesk'], img: 'photo-1576091160399-112ba8d25d1d', desc: 'Patient scheduling, clinic management, medical supply inventory, and compliance-ready reporting.', span: 'lg:col-span-1' },
  { icon: GraduationCap, title: 'Education', modules: ['HR', 'Finance', 'Document Mgmt', 'CRM'], img: 'photo-1523580494863-6f3031224c94', desc: 'Student records, fee collection, staff payroll, and communication tools for institutions.', span: 'lg:col-span-1' },
  { icon: Building2, title: 'Construction & Real Estate', modules: ['Project Mgmt', 'Finance', 'Assets', 'Purchase'], img: 'photo-1503387762-592deb58ef4e', desc: 'Project costing, contractor management, materials procurement, and client billing.', span: 'lg:col-span-1' },
  { icon: UtensilsCrossed, title: 'Food & Beverage', modules: ['Manufacturing', 'Inventory', 'POS', 'Purchase'], img: 'photo-1555396273-367ea4eb4db5', desc: 'Recipe management, batch production, expiry tracking, and multi-outlet POS.', span: 'lg:col-span-1' },
  { icon: Briefcase, title: 'Professional Services', modules: ['Project Mgmt', 'CRM', 'Finance', 'HR'], img: 'photo-1497366216548-37526070297c', desc: 'Time tracking, project billing, resource planning, and CRM for consulting and services firms.', span: 'lg:col-span-1' },
  { icon: Truck, title: 'Logistics & Distribution', modules: ['Fleet', 'Inventory', 'Sales', 'CRM'], img: 'photo-1586528116311-ad8dd3c8310d', desc: 'Route optimisation, fleet management, multi-warehouse operations, and delivery scheduling.', span: 'lg:col-span-1' },
  { icon: HandHeart, title: 'Non-Profit', modules: ['Finance', 'CRM', 'HR', 'Project Mgmt'], img: 'photo-1559027615-cd4628902d4a', desc: 'Donor management, grant tracking, volunteer coordination, and fund accounting.', span: 'lg:col-span-1' },
  { icon: Landmark, title: 'Financial Services', modules: ['Finance', 'CRM', 'Document Mgmt', 'BI'], img: 'photo-1554224155-6726b3ff858f', desc: 'Client portfolio management, compliance reporting, and operational finance for banks and advisors.', span: 'lg:col-span-1' },
];

const CLIENTS = [
  { name: 'TechCorp Solutions', init: 'TC', color: 'bg-blue-600' },
  { name: 'Gulf Manufacturing', init: 'GM', color: 'bg-slate-700' },
  { name: 'AlNour Retail', init: 'AN', color: 'bg-emerald-600' },
  { name: 'Horizon Healthcare', init: 'HH', color: 'bg-rose-600' },
  { name: 'BuildEx Construction', init: 'BX', color: 'bg-amber-600' },
  { name: 'FreshFoods Group', init: 'FF', color: 'bg-lime-600' },
  { name: 'Delta Logistics', init: 'DL', color: 'bg-violet-600' },
  { name: 'ProServe Consulting', init: 'PS', color: 'bg-cyan-600' },
  { name: 'EduPrime Institute', init: 'EP', color: 'bg-pink-600' },
  { name: 'GreenTech Industries', init: 'GT', color: 'bg-teal-600' },
  { name: 'Majestic Real Estate', init: 'MR', color: 'bg-indigo-600' },
  { name: 'SkyBridge Finance', init: 'SF', color: 'bg-orange-600' },
];

export function SectorsPage() {
  const { navigate } = useNavigation();

  return (
    <div className="bg-white dark:bg-[#0a1628]">
      <PageHead page="sectors" />

      {/* ── Hero ── */}
      <section className="relative bg-[#0f1c2e] dark:bg-[#060f1e] overflow-hidden">
        {/* Background image with strong overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&h=600&fit=crop&auto=format"
            alt=""
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1c2e] via-[#0f1c2e]/90 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-blue-400" />
              <span className="text-xs font-bold tracking-widest text-blue-400 uppercase">Business Sectors</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6">
              Built for <br />
              <span className="text-blue-400">your industry.</span>
            </h1>
            <p className="text-xl text-gray-300 leading-relaxed mb-10">
              Axiom ERP ships with pre-configured workflows for 10+ sectors. Less setup, faster go-live, better outcomes from day one.
            </p>
            <button
              onClick={() => navigate('contact')}
              className="inline-flex items-center gap-3 px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all font-display"
            >
              Start Your Free Trial <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Sector count badges */}
        <div className="relative border-t border-white/10">
          {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-wrap gap-4">
            {SECTORS.slice(0, 6).map((s) => {
              const Icon = s.icon;
              return (
                <div key={s.title} className="flex items-center gap-2 text-sm text-gray-300">
                  <Icon className="w-4 h-4 text-blue-400" />
                  <span>{s.title}</span>
                </div>
              );
            })}
            <div className="text-sm text-gray-500">+ 4 more</div>
          </div> */}
        </div>
      </section>

      {/* ── Sector Categories ── */}
      <section className="py-24 lg:py-32 bg-white dark:bg-[#0a1628]">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span className="inline-block px-3 py-1 text-xs font-semibold tracking-widest uppercase bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300 rounded-full mb-5">
              Industries
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f1c2e] dark:text-white mb-4">
              Business Sectors
            </h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto leading-relaxed">
              Built for every industry, from trading and manufacturing to retail and services.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SECTOR_CATEGORIES.map((sector, i) => (
              <motion.div
                key={sector.label}
                className="group relative bg-white dark:bg-[#0f2040] border border-[#E8EAF0] dark:border-blue-900/30 rounded-2xl p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div
                  className="absolute top-0 left-0 h-[3px] w-0 group-hover:w-full transition-all duration-500 ease-out rounded-t-2xl"
                  style={{ backgroundColor: sector.accent }}
                />
                <h3
                  className="text-[13px] font-bold tracking-[0.16em] uppercase mb-3"
                  style={{ color: sector.accent }}
                >
                  {sector.label}
                </h3>
                <div className="h-[2px] w-10 mb-5 rounded-full" style={{ backgroundColor: sector.accent, opacity: 0.25 }} />
                <p className="text-[15px] text-gray-600 dark:text-gray-300 leading-[1.85]">
                  {sector.items.join(' • ')}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Bento Grid ── */}
      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[280px]">
            {SECTORS.map((sector, i) => {
              const Icon = sector.icon;
              // First card spans 2 cols + 2 rows; gives a hero card feel
              const isHero = i === 0;
              const isTall = i === 1;
              return (
                <div
                  key={sector.title}
                  className={`group relative overflow-hidden rounded-2xl cursor-pointer ${isHero ? 'sm:col-span-2 sm:row-span-2' : ''} ${isTall ? 'sm:row-span-1' : ''}`}
                  onClick={() => navigate('contact')}
                >
                  {/* Full-bleed image */}
                  <img
                    src={`https://images.unsplash.com/${sector.img}?w=800&h=600&fit=crop&auto=format`}
                    alt={sector.title}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                  {/* Hover shimmer */}
                  <div className="absolute inset-0 bg-[#0b4881]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-5 sm:p-6">
                    {/* Module tags visible on hover */}
                    <div className="flex flex-wrap gap-1.5 mb-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                      {sector.modules.map((m) => (
                        <span key={m} className="text-[10px] px-2 py-0.5 bg-white/20 backdrop-blur-sm text-white rounded-full font-medium">
                          {m}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-end justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5">
                          <Icon className="w-5 h-5 text-white" />
                          <h3 className="font-display font-bold text-white text-lg leading-tight">{sector.title}</h3>
                        </div>
                        {isHero && (
                          <p className="text-sm text-white/70 leading-relaxed max-w-xs">{sector.desc}</p>
                        )}
                      </div>
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shrink-0 ml-3">
                        <ArrowRight className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Why sector-specific matters ── */}
      <section className="py-16 bg-gray-50 dark:bg-[#0d1e36]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f1c2e] dark:text-white mb-5 leading-tight">
                Industry-specific means{' '}
                <span className="text-[#0b4881] dark:text-blue-400">faster results</span>
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-8 text-lg">
                Generic ERP systems require months of customisation before they match your industry's workflow. Axiom ships pre-configured with the terminology, reports, and process flows your sector uses every day.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { stat: '3×', label: 'Faster implementation vs. generic ERP' },
                  { stat: '60%', label: 'Less customisation required at go-live' },
                  { stat: '15+', label: 'Industry verticals supported out of the box' },
                  { stat: '500+', label: 'Businesses across all sectors' },
                ].map((item) => (
                  <div key={item.label} className="bg-white dark:bg-[#0f2040] rounded-2xl p-5 border border-border">
                    <div className="font-display text-3xl font-black text-[#0b4881] dark:text-blue-400 mb-1">{item.stat}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400 leading-snug">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-3 bg-blue-100 dark:bg-blue-900/20 rounded-3xl blur-2xl opacity-50" />
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=640&h=480&fit=crop&auto=format"
                  alt="Industry ERP implementation"
                  className="w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Our Clients ──
      <section className="py-20 bg-white dark:bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 gap-4">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f1c2e] dark:text-white mb-2">
                Our Clients
              </h2>
              <p className="text-gray-500 dark:text-gray-400">Trusted by leading organisations across the MENA region and beyond</p>
            </div>
            <button onClick={() => navigate('contact')} className="shrink-0 inline-flex items-center gap-2 text-sm font-semibold text-[#0b4881] dark:text-blue-400 hover:gap-3 transition-all">
              Become a client <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-4">
            {[CLIENTS.slice(0, 6), CLIENTS.slice(6)].map((row, rowIdx) => (
              <div key={rowIdx} className={`flex flex-wrap gap-3 ${rowIdx === 1 ? 'lg:ml-12' : ''}`}>
                {row.map((client) => (
                  <div
                    key={client.name}
                    className="group flex items-center gap-3 px-4 py-3 bg-gray-50 dark:bg-[#0f2040] rounded-2xl border border-border hover:border-[#0b4881]/30 dark:hover:border-blue-700 hover:shadow-md transition-all cursor-default"
                  >
                    <div className={`w-9 h-9 rounded-xl ${client.color} flex items-center justify-center shrink-0`}>
                      <span className="text-white text-xs font-black font-display">{client.init}</span>
                    </div>
                    <span className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">{client.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
      */}

      {/* ── CTA ── */}
      <section className="py-20 bg-[#0b4881] dark:bg-[#060f1e]">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Your sector isn't on the list?
          </h2>
          <p className="text-blue-200 text-lg mb-8">
            Axiom ERP is flexible enough to adapt to any business type. Let's talk about your specific requirements.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('contact')} className="px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all font-display">
              Start Now Free Trial
            </button>
            <button onClick={() => navigate('contact')} className="px-7 py-3.5 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all font-display">
              Book a Demo
            </button>
          </div>
        </div>
      </section>

      {/* <CTASection /> */}
    </div>
  );
}
