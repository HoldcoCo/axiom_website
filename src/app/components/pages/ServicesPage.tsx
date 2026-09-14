import { Code2, Lightbulb, GraduationCap, Headphones, ClipboardList, CheckCircle2, ArrowRight, MoveRight } from 'lucide-react';
import { useNavigation } from '../../contexts/NavigationContext';
import { CTASection } from '../common/CTASection';
import { PageHead } from '../common/PageHead';

const SERVICES = [
  {
    num: '01',
    icon: Code2,
    title: 'Application Design\n& Development',
    tagline: 'Tailored software built for your exact business needs',
    desc: 'Our development team designs and builds custom ERP modules, integrations, and business applications from the ground up. We deliver solutions that fit seamlessly into your Axiom environment no compromises, no workarounds.',
    points: [
      'Custom module development and ERP extensions',
      'Mobile and web application development',
      'API integration with third-party platforms',
      'UI/UX design focused on ease of use',
      'Scalable architecture for growing businesses',
    ],
    img: 'photo-1551288049-bebda4e38f71',
    accent: '#0b4881',
    tag: 'DEVELOPMENT',
  },
  {
    num: '02',
    icon: Lightbulb,
    title: 'ERP Consultancy\n& Implementation',
    tagline: 'Expert guidance from strategy to go-live',
    desc: 'Our certified ERP consultants work alongside your team to understand your business processes, configure the platform, and ensure a smooth, risk-free implementation using a proven methodology that minimises disruption.',
    points: [
      'Business process analysis and gap assessment',
      'System configuration and data migration',
      'Change management and stakeholder alignment',
      'Go-live planning and post-launch support',
      'Multi-site and multi-company rollouts',
    ],
    img: 'photo-1553877522-43269d4ea984',
    accent: '#7c3aed',
    tag: 'CONSULTING',
  },
  {
    num: '03',
    icon: GraduationCap,
    title: 'System Training',
    tagline: 'Empowering your team to get the most from Axiom ERP',
    desc: 'A great system only delivers value when your people know how to use it. We offer structured training tailored to different user roles from executives needing overview dashboards to warehouse staff managing daily operations.',
    points: [
      'Role-based training sessions (on-site or virtual)',
      'Custom training materials and video guides',
      'Train-the-trainer programs for internal champions',
      'Refresher courses and new feature onboarding',
      'Certification programs for power users',
    ],
    img: 'photo-1523580494863-6f3031224c94',
    accent: '#059669',
    tag: 'TRAINING',
  },
  {
    num: '04',
    icon: Headphones,
    title: 'Customer Support',
    tagline: 'Reliable support whenever you need it',
    desc: 'Our dedicated support team is available around the clock to resolve technical issues, answer questions, and keep your system running at peak performance. Multiple support tiers to match your SLA needs.',
    points: [
      '24/7 technical support via phone, email, and chat',
      'Dedicated account manager for enterprise clients',
      'Priority response SLA with guaranteed resolution times',
      'Proactive system monitoring and health checks',
      'Bug fixes and patch management',
    ],
    img: 'photo-1600880292203-757bb62b4baf',
    accent: '#d97706',
    tag: 'SUPPORT',
  },
  {
    num: '05',
    icon: ClipboardList,
    title: 'Project Management',
    tagline: 'Structured delivery from kickoff to completion',
    desc: 'Every Axiom engagement is managed by a certified project manager who ensures timelines are met, budgets are respected, and quality standards are upheld using an agile-adapted delivery approach.',
    points: [
      'Dedicated project manager for every engagement',
      'Weekly progress reports and milestone tracking',
      'Risk management and issue escalation protocols',
      'Agile delivery with defined sprint cycles',
      'Full documentation and knowledge transfer at handoff',
    ],
    img: 'photo-1454165804606-c3d57bc86b40',
    accent: '#0891b2',
    tag: 'DELIVERY',
  },
];

export function ServicesPage() {
  const { navigate } = useNavigation();

  return (
    <div className="bg-white dark:bg-[#0a1628]">
      <PageHead page="services" />
      {/* ── Hero ── */}
      <section className="relative bg-[#0b4881] dark:bg-[#060f1e] overflow-hidden py-24 lg:py-32">
        {/* Decorative oversized word */}
        <div
          className="absolute right-0 top-1/2 -translate-y-1/2 leading-none select-none pointer-events-none font-black text-white/[0.04] dark:text-white/[0.03]"
          style={{ fontSize: 'clamp(8rem, 22vw, 22rem)' }}
          aria-hidden
        >
          SERVICES
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-px w-12 bg-blue-400" />
              <span className="text-xs font-bold tracking-widest text-blue-300 uppercase">Our Services</span>
            </div>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-8">
              We don't just deploy software.{' '}
              <em className="not-italic text-blue-300">We transform businesses.</em>
            </h1>
            <p className="text-xl text-blue-200 leading-relaxed max-w-2xl mb-10">
              From strategy and implementation through training and ongoing support AXIOM provides a complete suite of services to make your digital transformation succeed.
            </p>
            <div className="flex flex-wrap gap-3">
              {SERVICES.map((s) => (
                <span key={s.num} className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-blue-200 tracking-wider">
                  {s.tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Service Sections ── */}
      {SERVICES.map((svc, idx) => {
        const Icon = svc.icon;
        const isEven = idx % 2 === 1;
        const titleLines = svc.title.split('\n');
        return (
          <section
            key={svc.num}
            className={`relative overflow-hidden ${isEven ? 'bg-gray-50 dark:bg-[#0d1e36]' : 'bg-white dark:bg-[#0a1628]'}`}
          >
            {/* Decorative large number */}
            <div
              className="absolute top-0 right-0 leading-none font-black select-none pointer-events-none text-gray-100 dark:text-white/[0.03]"
              style={{ fontSize: 'clamp(6rem, 18vw, 18rem)', lineHeight: 0.85 }}
              aria-hidden
            >
              {svc.num}
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
              <div className={`grid lg:grid-cols-2 gap-14 lg:gap-20 items-center ${isEven ? 'lg:flex-row-reverse' : ''}`}>
                {/* Content */}
                <div className={isEven ? 'lg:order-2' : ''}>
                  {/* Tag + number */}
                  <div className="flex items-center gap-4 mb-6">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg"
                      style={{ backgroundColor: svc.accent }}
                    >
                      <Icon className="w-7 h-7 text-white" />
                    </div>
                    <div>
                      <div className="text-xs font-bold tracking-widest text-gray-400 dark:text-gray-500 uppercase mb-0.5">{svc.tag}</div>
                      <div className="font-display text-4xl font-black text-gray-100 dark:text-white/10 leading-none">{svc.num}</div>
                    </div>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#0f1c2e] dark:text-white mb-2 leading-tight">
                    {titleLines.map((line, i) => (
                      <span key={i}>{line}{i < titleLines.length - 1 && <br />}</span>
                    ))}
                  </h2>

                  {/* Accent line + tagline */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="h-0.5 w-8 rounded-full" style={{ backgroundColor: svc.accent }} />
                    <p className="font-semibold text-sm" style={{ color: svc.accent }}>{svc.tagline}</p>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-7 text-lg">{svc.desc}</p>

                  <ul className="space-y-3 mb-8">
                    {svc.points.map((p) => (
                      <li key={p} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" style={{ color: svc.accent }} />
                        <span className="text-gray-600 dark:text-gray-300 text-sm">{p}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => navigate('contact')}
                    className="group inline-flex items-center gap-2 font-bold text-sm transition-all"
                    style={{ color: svc.accent }}
                  >
                    Get Started
                    <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>

                {/* Image */}
                <div className={`${isEven ? 'lg:order-1' : ''} relative`}>
                  {/* Color swatch backdrop */}
                  <div
                    className="absolute -inset-3 rounded-3xl opacity-15 blur-2xl"
                    style={{ backgroundColor: svc.accent }}
                  />
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                    <img
                      src={`https://images.unsplash.com/${svc.img}?w=680&h=480&fit=crop&auto=format`}
                      alt={svc.title.replace('\n', ' ')}
                      className="w-full h-80 lg:h-96 object-cover"
                    />
                    {/* Bottom overlay with service number */}
                    <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 right-5 font-display text-5xl font-black text-white/20 leading-none select-none">
                      {svc.num}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom rule */}
            <div className="absolute bottom-0 left-4 right-4 h-px bg-border" />
          </section>
        );
      })}

      {/* ── CTA ── */}
      <section className="relative bg-[#0b4881] dark:bg-[#060f1e] py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-5 pointer-events-none select-none flex items-center justify-center">
          <span className="font-black text-white" style={{ fontSize: '30rem' }}>A</span>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight">
            Ready to start your transformation?
          </h2>
          <p className="text-blue-200 text-xl mb-10 max-w-xl mx-auto">
            Let our experts design a service plan tailored to your goals, timeline, and budget.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={() => navigate('contact')} className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all font-display text-lg shadow-xl">
              Start Now Free Trial
            </button>
            <button onClick={() => navigate('contact')} className="px-8 py-4 border-2 border-white/40 hover:border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all font-display text-lg">
              Book a Demo
            </button>
          </div>
        </div>
      </section>

      {/* <CTASection /> */}
    </div>
  );
}
