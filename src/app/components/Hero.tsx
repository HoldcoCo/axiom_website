import { ArrowRight } from 'lucide-react';
import { Button } from './ui/button';

export function Hero() {
  return (
    <section className="bg-white dark:bg-gray-900 pt-20 pb-16 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl lg:text-6xl font-light text-gray-900 dark:text-white mb-6 leading-tight transition-colors duration-300">
            All your business in{' '}
            <span className="font-bold italic bg-gradient-to-r from-[#0b4881] to-red-600 bg-clip-text text-transparent">
              one platform
            </span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed transition-colors duration-300">
            Simple, powerful ERP software for growing businesses.
            Everything you need to manage sales, inventory, accounting, and more.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-6">
            <Button className="bg-[#0b4881] hover:bg-[#094070] text-white px-8 py-3 rounded-lg shadow-sm text-base">
              Start now - It's free
            </Button>
            <Button
              variant="outline"
              className="border-2 border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500 dark:text-gray-200 px-8 py-3 rounded-lg text-base transition-all duration-300"
            >
              Schedule a demo
            </Button>
          </div>

          <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors duration-300">
            No credit card required • Instant access
          </p>
        </div>
      </div>
    </section>
  );
}