import { Button } from './ui/button';

export function CTA() {
  return (
    <section className="py-24 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-light text-gray-900 dark:text-white mb-6">
            Unleash{' '}
            <span className="font-semibold italic text-[#0b4881] dark:text-[#3b82f6]">
              your growth potential
            </span>
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10">
            Start using Axiom today. All apps included, no credit card required.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button className="bg-[#0b4881] hover:bg-[#094070] text-white px-8 py-3 rounded-lg text-base shadow-sm">
              Start now - It's free
            </Button>
            <Button
              variant="outline"
              className="border-2 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 dark:text-gray-200 px-8 py-3 rounded-lg text-base"
            >
              Schedule a demo
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}