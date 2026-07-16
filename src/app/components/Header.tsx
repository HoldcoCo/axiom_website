import { useState } from 'react';
import { Sun, Moon, Menu, X, ChevronDown } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';
import { useNavigation } from '../contexts/NavigationContext';
import type { Page } from '../routes';
import axiomLogo from 'figma:asset/dd98c7cae14ab0868abbc1f82d71a2cfd0debc73.png';

const NAV_ITEMS: { label: string; page: Page }[] = [
  { label: 'Home', page: 'home' },
  { label: 'Solutions', page: 'solutions' },
  { label: 'Services', page: 'services' },
  { label: 'Business Sectors', page: 'sectors' },
  { label: 'Pricing', page: 'pricing' },
  { label: 'Resources', page: 'resources' },
  { label: 'Contact Us', page: 'contact' },
];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { currentPage, navigate } = useNavigation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="bg-white dark:bg-[#0a1628] border-b border-border sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => navigate('home')}
            className="flex items-center shrink-0"
          >
            <img
              src={axiomLogo}
              alt="Axiom ERP"
              className="h-8 dark:brightness-0 dark:invert transition-all duration-300"
            />
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.page}
                onClick={() => navigate(item.page)}
                className={`px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  currentPage === item.page
                    ? 'text-[#0b4881] dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30'
                    : 'text-gray-600 dark:text-gray-300 hover:text-[#0b4881] dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-white/5'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>

            <button
              onClick={() => navigate('contact')}
              className="hidden md:block px-4 py-2 text-sm font-semibold text-[#0b4881] dark:text-blue-400 border border-[#0b4881] dark:border-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-200"
            >
              Book a Demo
            </button>

            <button
              onClick={() => navigate('contact')}
              className="hidden md:block px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-all duration-200 shadow-sm"
            >
              Start Now Free Trial
            </button>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-white dark:bg-[#0f2040] border-t border-border px-4 py-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.page}
              onClick={() => { navigate(item.page); setMobileOpen(false); }}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
                currentPage === item.page
                  ? 'bg-blue-50 dark:bg-blue-900/30 text-[#0b4881] dark:text-blue-400'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5'
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-3 flex flex-col gap-2">
            <button
              onClick={() => { navigate('contact'); setMobileOpen(false); }}
              className="w-full py-2.5 text-sm font-semibold text-[#0b4881] border border-[#0b4881] rounded-lg"
            >
              Book a Demo
            </button>
            <button
              onClick={() => { navigate('contact'); setMobileOpen(false); }}
              className="w-full py-2.5 text-sm font-semibold text-white bg-red-600 rounded-lg"
            >
              Start Now Free Trial
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
