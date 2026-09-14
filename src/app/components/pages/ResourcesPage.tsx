import {
  CheckCircle2, Target, Award, Lightbulb, Heart,
  Code2, BarChart2, GitMerge, Workflow, ShieldCheck,
  Search, PenTool, Hammer, Rocket, LifeBuoy,
  Users, GraduationCap, ClipboardList, Headphones,
  ArrowRight, Quote
} from 'lucide-react';
import { useNavigation } from '../../contexts/NavigationContext';
import { CTASection } from '../common/CTASection';
import { PageHead } from '../common/PageHead';

const DELIVERABLES = [
  { icon: BarChart2, label: 'ERP Implementation', desc: 'Full-cycle deployment of integrated modules tailored to your processes.', color: 'bg-blue-50 dark:bg-blue-900/20', iconColor: 'text-[#0b4881] dark:text-blue-400' },
  { icon: Code2, label: 'Custom Applications', desc: 'Bespoke software solutions built for your unique operational requirements.', color: 'bg-violet-50 dark:bg-violet-900/20', iconColor: 'text-violet-600 dark:text-violet-400' },
  { icon: BarChart2, label: 'Advanced Reporting', desc: 'Real-time dashboards and data-driven insights for smarter decisions.', color: 'bg-emerald-50 dark:bg-emerald-900/20', iconColor: 'text-emerald-600 dark:text-emerald-400' },
  { icon: GitMerge, label: 'System Integration', desc: 'Seamless connectivity between Axiom ERP and your existing tools.', color: 'bg-orange-50 dark:bg-orange-900/20', iconColor: 'text-orange-600 dark:text-orange-400' },
  { icon: Workflow, label: 'Process Automation', desc: 'Automated workflows that eliminate manual tasks and reduce errors.', color: 'bg-pink-50 dark:bg-pink-900/20', iconColor: 'text-pink-600 dark:text-pink-400' },
  { icon: ShieldCheck, label: 'Security & Compliance', desc: 'Enterprise-grade security and compliance with regional data regulations.', color: 'bg-teal-50 dark:bg-teal-900/20', iconColor: 'text-teal-600 dark:text-teal-400' },
];

const TEAM_ROLES = [
  { icon: ShieldCheck, title: 'Solution Architect', desc: 'Designs the overall technical architecture ensuring scalability and business alignment.', category: 'Technical', band: 'bg-[#0b4881]' },
  { icon: Lightbulb, title: 'ERP Consultant', desc: 'Bridges business requirements and platform capabilities with deep domain expertise.', category: 'Business', band: 'bg-violet-600' },
  { icon: Target, title: 'Business Analyst', desc: 'Maps current processes, identifies gaps, and defines functional requirements.', category: 'Business', band: 'bg-violet-600' },
  { icon: ClipboardList, title: 'Project Manager', desc: 'Owns the delivery timeline, manages risks, and ensures every milestone is met.', category: 'Delivery', band: 'bg-orange-500' },
  { icon: Code2, title: 'Software Developer', desc: 'Builds custom modules, integrations, and extensions for specific requirements.', category: 'Technical', band: 'bg-[#0b4881]' },
  { icon: Award, title: 'QA Engineer', desc: 'Validates every feature through rigorous testing and quality assurance protocols.', category: 'Technical', band: 'bg-[#0b4881]' },
  { icon: GraduationCap, title: 'Training Specialist', desc: 'Designs role-based training to maximise user adoption and system utilisation.', category: 'Support', band: 'bg-emerald-600' },
  { icon: Headphones, title: 'Support Engineer', desc: 'Provides technical assistance post-go-live, resolving issues and ensuring continuity.', category: 'Support', band: 'bg-emerald-600' },
];

const PROCESS_STEPS = [
  { num: '01', icon: Search, title: 'Discovery & Analysis', desc: 'Deep-dive workshops to understand your processes, pain points, and strategic goals. Produces a comprehensive requirements document.', color: 'bg-[#0b4881]', light: 'bg-blue-50 dark:bg-blue-900/20', textColor: 'text-[#0b4881] dark:text-blue-400' },
  { num: '02', icon: PenTool, title: 'Design & Planning', desc: 'System configuration, data model, and integration architecture. Detailed project plans and a go-live roadmap.', color: 'bg-violet-600', light: 'bg-violet-50 dark:bg-violet-900/20', textColor: 'text-violet-600 dark:text-violet-400' },
  { num: '03', icon: Hammer, title: 'Development & Testing', desc: 'Iterative sprint development with user acceptance testing after every sprint to keep you in control.', color: 'bg-orange-500', light: 'bg-orange-50 dark:bg-orange-900/20', textColor: 'text-orange-600 dark:text-orange-400' },
  { num: '04', icon: Rocket, title: 'Deployment & Training', desc: 'Risk-controlled go-live with data migration, parallel runs, and comprehensive staff training.', color: 'bg-emerald-600', light: 'bg-emerald-50 dark:bg-emerald-900/20', textColor: 'text-emerald-600 dark:text-emerald-400' },
  { num: '05', icon: LifeBuoy, title: 'Ongoing Support', desc: 'Post-launch monitoring, health checks, performance optimisation, and continuous improvement.', color: 'bg-teal-600', light: 'bg-teal-50 dark:bg-teal-900/20', textColor: 'text-teal-600 dark:text-teal-400' },
];

const BIG_STATS = [
  { value: '2010', sub: 'Year Founded', label: 'Over a decade of ERP excellence' },
  { value: '400+', sub: 'Daily Users', label: 'Across 15+ industry sectors' },
  { value: '30+', sub: 'Active Companies', label: 'And growing daily' },
  { value: '24/7', sub: 'Support', label: 'Dedicated support, any time, any day' },
];

export function ResourcesPage() {
  const { navigate } = useNavigation();

  return (
    <div className="bg-white dark:bg-[#0a1628]">
      <PageHead page="resources" />

      {/* ── Split Hero ── */}
      <section className="min-h-[85vh] grid lg:grid-cols-2">
        {/* Left dark content panel */}
        <div className="relative bg-[#0b4881] dark:bg-[#060f1e] flex flex-col justify-center px-8 sm:px-12 lg:px-16 py-24 overflow-hidden">
          {/* Decorative circle */}
          <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-white/5 pointer-events-none" />

          <div className="relative">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-10 bg-blue-400" />
              <span className="text-xs font-bold tracking-widest text-blue-400 uppercase">About Axiom</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold text-white leading-[1.05] mb-6">
              Your partner in{' '}
              <em className="not-italic text-blue-300">digital transformation.</em>
            </h1>
            <p className="text-xl text-blue-200 leading-relaxed mb-10 max-w-lg">
              We are a technology company dedicated to empowering organisations through intelligent ERP solutions making powerful enterprise software accessible, practical, and impactful for every business.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={() => navigate('contact')} className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all font-display">
                Start Now Free Trial
              </button>
              <button onClick={() => navigate('contact')} className="px-6 py-3 border-2 border-white/30 hover:border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all font-display">
                Book a Demo
              </button>
            </div>
          </div>
        </div>

        {/* Right full-bleed image */}
        <div className="relative min-h-[40vh] lg:min-h-0 bg-gray-200 dark:bg-gray-800">
          <img
            src="https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&h=800&fit=crop&auto=format"
            alt="AXIOM team working"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0b4881]/20" />
        </div>
      </section>

      {/* ── Big Stats ── */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1e36]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-border rounded-2xl overflow-hidden">
            {BIG_STATS.map((s) => (
              <div key={s.sub} className="bg-white dark:bg-[#0f2040] p-8 lg:p-10 flex flex-col justify-between">
                <div>
                  <div className="font-display text-5xl sm:text-6xl font-black text-[#0b4881] dark:text-blue-400 leading-none mb-2">{s.value}</div>
                  <div className="font-bold text-sm text-[#0f1c2e] dark:text-white uppercase tracking-wide mb-2">{s.sub}</div>
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── About ── */}
      <section className="py-20 bg-white dark:bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-14 items-start">
            <div className="lg:col-span-2">
              <h2 className="font-display text-4xl font-bold text-[#0f1c2e] dark:text-white mb-4 leading-tight sticky top-24">
                About<br />
                <span className="text-[#0b4881] dark:text-blue-400">AXIOM</span>
              </h2>
            </div>
            <div className="lg:col-span-3 space-y-5 text-gray-600 dark:text-gray-300 leading-relaxed text-lg">
              <p>AXIOM was founded with a clear vision: to give businesses of every size access to enterprise-grade digital tools that were previously only available to large corporations. We believe digital transformation shouldn't be complicated, expensive, or reserved for the few.</p>
              <p>Over the years, we have built deep expertise in ERP implementation, custom software development, and business process optimisation. Our certified consultants, developers, and support specialists have successfully delivered projects across manufacturing, retail, healthcare, construction, and more.</p>
              <p>We are not just a software vendor we are long-term partners. We invest time in understanding your business before writing a single line of code, and we remain by your side long after go-live to ensure you continue to extract maximum value from your investment.</p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                {[
                  { icon: Target, label: 'Our Mission', desc: 'Make enterprise technology accessible and impactful for every business' },
                  { icon: Heart, label: 'Our Values', desc: 'Integrity, innovation, partnership, and relentless focus on client success' },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.label} className="bg-gray-50 dark:bg-[#0f2040] rounded-2xl p-5 border border-border">
                      <Icon className="w-6 h-6 text-[#0b4881] dark:text-blue-400 mb-3" />
                      <div className="font-bold text-[#0f1c2e] dark:text-white mb-1 font-display">{item.label}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── What We Deliver ── */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1e36]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row justify-between items-end gap-6 mb-12">
            <h2 className="font-display text-4xl font-bold text-[#0f1c2e] dark:text-white leading-tight">
              What We<br />
              <span className="text-[#0b4881] dark:text-blue-400">Deliver</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-md">Tangible outcomes that drive operational efficiency, reduce costs, and accelerate growth.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {DELIVERABLES.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className={`group relative bg-white dark:bg-[#0f2040] rounded-2xl p-7 border border-border overflow-hidden hover:shadow-xl transition-all duration-300 ${i === 0 ? 'lg:col-span-2' : ''}`}>
                  {/* Decorative large icon in background */}
                  <div className="absolute right-4 top-4 opacity-5 pointer-events-none">
                    <Icon className="w-24 h-24" />
                  </div>
                  <div className={`w-12 h-12 rounded-xl ${item.color} flex items-center justify-center mb-5`}>
                    <Icon className={`w-6 h-6 ${item.iconColor}`} />
                  </div>
                  <h3 className="font-display font-bold text-lg text-[#0f1c2e] dark:text-white mb-2">{item.label}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Digital Transformation Feature Banner ── */}
      <section className="relative overflow-hidden bg-[#0f1c2e] dark:bg-[#060f1e] py-24">
        <div className="absolute inset-0">
          <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=1400&h=600&fit=crop&auto=format" alt="" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0f1c2e] via-[#0f1c2e]/80 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="h-px w-10 bg-blue-400" />
              <span className="text-xs font-bold tracking-widest text-blue-400 uppercase">Digital Transformation</span>
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-6 leading-tight">
              The journey starts with a single conversation.
            </h2>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              Digital transformation is not just about technology it's about changing how your organisation operates, competes, and grows. AXIOM guides you through every stage with a structured, people-first approach.
            </p>
            <div className="space-y-3">
              {[
                'Assess your current state and define a clear roadmap',
                'Replace inefficient manual processes with modern digital tools',
                'Train your team to embrace new ways of working with confidence',
                'Measure outcomes and continuously optimise for greater impact',
              ].map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                  <p className="text-gray-300 text-sm">{p}</p>
                </div>
              ))}
            </div>
          </div>
          {/* Large quote */}
          <div className="relative">
            <Quote className="absolute -top-4 -left-2 w-16 h-16 text-blue-400/20" />
            <blockquote className="text-2xl sm:text-3xl font-display font-bold text-white leading-snug pl-6 border-l-4 border-blue-400">
              "We measure our success by your success and we won't stop until your business is running better than ever."
            </blockquote>
            <p className="mt-5 pl-6 text-blue-300 text-sm font-medium">AXIOM Leadership Team</p>
          </div>
        </div>
      </section>

      {/* ── Team Structure ── */}
      <section className="py-20 bg-white dark:bg-[#0a1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-4">
            <h2 className="font-display text-4xl font-bold text-[#0f1c2e] dark:text-white mb-3">Team Structure</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">Every engagement is staffed with the right expertise at the right time.</p>
          </div>

          {/* Category legend */}
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {[
              { label: 'Technical', color: 'bg-[#0b4881]' },
              { label: 'Business', color: 'bg-violet-600' },
              { label: 'Delivery', color: 'bg-orange-500' },
              { label: 'Support', color: 'bg-emerald-600' },
            ].map((cat) => (
              <div key={cat.label} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <div className={`w-3 h-3 rounded-full ${cat.color}`} />
                {cat.label}
              </div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {TEAM_ROLES.map((role) => {
              const Icon = role.icon;
              return (
                <div key={role.title} className="bg-white dark:bg-[#0f2040] rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all group">
                  {/* Colored category band */}
                  <div className={`h-2 w-full ${role.band}`} />
                  <div className="p-6 text-center">
                    <div className={`w-14 h-14 rounded-2xl ${role.band} flex items-center justify-center mx-auto mb-4 group-hover:scale-105 transition-transform`}>
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="text-[10px] font-bold tracking-widest text-gray-400 dark:text-gray-500 uppercase mb-1">{role.category}</div>
                    <h3 className="font-display font-bold text-[#0f1c2e] dark:text-white mb-2">{role.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{role.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── How We Work Together ── */}
      <section className="py-20 bg-gray-50 dark:bg-[#0d1e36] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-[#0f1c2e] dark:text-white mb-3">How We Work Together</h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              A five-stage delivery methodology that ensures every project is on time, within budget, and to the highest quality.
            </p>
          </div>

          {/* Horizontal stepper */}
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden lg:block absolute top-10 left-0 right-0 h-0.5 bg-gray-200 dark:bg-gray-700 mx-[10%]" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
              {PROCESS_STEPS.map((step, i) => {
                const Icon = step.icon;
                return (
                  <div key={step.num} className="flex flex-col items-center text-center group">
                    {/* Step circle */}
                    <div className={`relative w-20 h-20 rounded-2xl ${step.color} flex flex-col items-center justify-center mb-5 shadow-lg group-hover:-translate-y-1 transition-transform duration-300 z-10`}>
                      <Icon className="w-7 h-7 text-white mb-0.5" />
                      <span className="text-white/70 text-[10px] font-black">{step.num}</span>
                    </div>

                    {/* Stage label tag */}
                    <div className={`text-[10px] font-bold tracking-widest uppercase mb-2 ${step.textColor}`}>{`STAGE ${step.num}`}</div>

                    <h3 className="font-display font-bold text-sm text-[#0f1c2e] dark:text-white mb-2 leading-snug">{step.title}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">{step.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Commitment ── */}
      <section className="py-24 bg-[#0f1c2e] dark:bg-[#060f1e]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Award className="w-12 h-12 text-blue-400 mx-auto mb-5" />
            <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
              Our Commitment to You
            </h2>
            <p className="text-blue-200 text-xl leading-relaxed max-w-2xl mx-auto">
              At AXIOM, we don't just deliver software we deliver outcomes. We will not stop until your business is running better than ever before.
            </p>
          </div>

          {/* Commitment stats grid */}
          <div className="grid sm:grid-cols-3 gap-4 mb-14">
            {[
              { value: '10x', label: 'Faster Workflows', sub: 'Automate the repetitive, focus on what matters' },
              { value: '98%', label: 'Accuracy', sub: 'Fewer errors, better decisions, cleaner data' },
              { value: '100%', label: 'Successful Deliveries', sub: 'Complete fulfillment, every single time' },
            ].map((s) => (
              <div key={s.label} className="relative bg-white/5 rounded-2xl p-7 text-center border border-white/10 overflow-hidden group hover:bg-white/10 transition-colors">
                <div className="font-display text-4xl font-black text-white mb-1">{s.value}</div>
                <div className="font-bold text-sm text-blue-300 mb-1">{s.label}</div>
                <div className="text-xs text-gray-400">{s.sub}</div>
              </div>
            ))}
          </div>

          {/* <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('contact')} className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all font-display text-lg">
              Start Now Free Trial
            </button>
            <button onClick={() => navigate('contact')} className="px-8 py-4 border-2 border-white/30 hover:border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all font-display text-lg">
              Book a Demo
            </button>
          </div> */}
        </div>
      </section>

      <CTASection />
    </div>
  );
}
