export function IntegrationSection() {
  return (
    <section className="py-20 bg-gradient-to-br from-blue-50 to-red-50 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-light text-gray-900 dark:text-white mb-4">
              Seamlessly{' '}
              <span className="font-semibold italic text-[#0b4881] dark:text-[#3b82f6]">
                integrated
              </span>
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Connect all your favorite tools and let data flow between them
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Integration Card 1 */}
            <div className="bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#0b4881]/10 dark:bg-[#3b82f6]/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[#0b4881] dark:text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Email & Calendar</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Sync with Gmail, Outlook, and other email providers
              </p>
            </div>

            {/* Integration Card 2 */}
            <div className="bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-600 dark:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Payment Gateways</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Accept payments via Stripe, PayPal, and more
              </p>
            </div>

            {/* Integration Card 3 */}
            <div className="bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#0b4881]/10 dark:bg-[#3b82f6]/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[#0b4881] dark:text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Analytics Tools</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Connect Google Analytics, Mixpanel, and others
              </p>
            </div>

            {/* Integration Card 4 */}
            <div className="bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-600 dark:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 8v8m-4-5v5m-4-2v2m-2 4h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Accounting Software</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Import data from QuickBooks, Xero, and more
              </p>
            </div>

            {/* Integration Card 5 */}
            <div className="bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#0b4881]/10 dark:bg-[#3b82f6]/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[#0b4881] dark:text-[#3b82f6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">E-commerce</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Sync with Shopify, WooCommerce, and more
              </p>
            </div>

            {/* Integration Card 6 */}
            <div className="bg-white dark:bg-gray-700 rounded-xl p-6 border border-gray-200 dark:border-gray-600 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-red-100 dark:bg-red-500/20 rounded-lg flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-red-600 dark:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Communication</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Integrate Slack, Teams, and messaging apps
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <button className="text-[#0b4881] dark:text-[#3b82f6] hover:text-[#094070] dark:hover:text-[#2563eb] font-medium inline-flex items-center gap-2">
              View all integrations
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}