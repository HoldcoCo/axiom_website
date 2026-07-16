export function QualityPrice() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Quality */}
            <div>
              <h2 className="text-3xl font-light text-gray-900 dark:text-white mb-6">
                Leading your{' '}
                <span className="font-semibold italic text-[#0b4881] dark:text-[#3b82f6]">
                  quality of work
                </span>
              </h2>

              <div className="space-y-8">
                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 bg-[#0b4881]/10 dark:bg-[#3b82f6]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#0b4881] dark:text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Fully integrated</h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        All apps work seamlessly together. One database, one interface, unlimited possibilities.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 bg-[#0b4881]/10 dark:bg-[#3b82f6]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#0b4881] dark:text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Open Source</h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        Built with open-source technology. No vendor lock-in, full transparency, community-driven innovation.
                      </p>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-10 h-10 bg-[#0b4881]/10 dark:bg-[#3b82f6]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <svg className="w-6 h-6 text-[#0b4881] dark:text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Beautiful design</h3>
                      <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                        Clean, modern interface designed for productivity. Your team will actually enjoy using it.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Price */}
            <div>
              <h2 className="text-3xl font-light text-gray-900 dark:text-white mb-6">
                Fair{' '}
                <span className="font-semibold italic text-red-600 dark:text-red-500">
                  pricing
                </span>
              </h2>

              <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
                <div className="mb-6">
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-4xl font-bold text-gray-900 dark:text-white">$24.90</span>
                    <span className="text-gray-600 dark:text-gray-400">/ user / month</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">One price, all apps included</p>
                </div>

                <ul className="space-y-3 mb-8">
                  <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <svg className="w-5 h-5 text-green-600 dark:text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    All apps included
                  </li>
                  <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <svg className="w-5 h-5 text-green-600 dark:text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Unlimited users on free plan
                  </li>
                  <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <svg className="w-5 h-5 text-green-600 dark:text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    No setup fees
                  </li>
                  <li className="flex items-center gap-3 text-gray-700 dark:text-gray-300">
                    <svg className="w-5 h-5 text-green-600 dark:text-green-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    Cancel anytime
                  </li>
                </ul>

                <button className="w-full bg-[#0b4881] hover:bg-[#094070] text-white py-3 rounded-lg font-medium transition-colors">
                  Start now - It's free
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}