import { useNavigation } from '../../contexts/NavigationContext';

export function CTASection() {
  const { navigate } = useNavigation();

  return (
    <section className="py-20 bg-[#0b4881] dark:bg-[#060f1e]">
      <div className="max-w-3xl mx-auto px-4 text-center">
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
          Need a custom module?
        </h2>
        <p className="text-blue-200 text-lg mb-8">
          Our team builds bespoke ERP extensions tailored to your industry's unique workflows.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={() => navigate('contact')} className="px-7 py-3.5 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl transition-all font-display">
            Start Now Free Trial
          </button>
          <button onClick={() => navigate('contact')} className="px-7 py-3.5 border-2 border-white text-white font-bold rounded-xl hover:bg-white/10 transition-all font-display">
            Talk to Our Team
          </button>
        </div>
      </div>
    </section>
  );
}
