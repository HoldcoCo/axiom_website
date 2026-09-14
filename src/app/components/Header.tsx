import axiomLogo from "figma:asset/dd98c7cae14ab0868abbc1f82d71a2cfd0debc73.png";
import { ChevronDown, Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { useNavigation } from "../contexts/NavigationContext";
import { useTheme } from "../contexts/ThemeContext";
import type { Page } from "../routes";

/**
 * Solution product entries shown in the Solutions dropdown.
 * Page keys match camelCase entries in routes.ts.
 */
const SOLUTIONS_ITEMS: { label: string; page: Page; desc: string }[] = [
  {
    label: "Axiom Express",
    page: "solutionsExpress",
    desc: "Entry-level plan for up to 2 users",
  },
  {
    label: "Axiom SBE",
    page: "solutionsSbe",
    desc: "Small business edition with core modules",
  },
  {
    label: "Axiom Enterprise",
    page: "solutionsEnterprise",
    desc: "Full suite with unlimited modules",
  },
];

/** Flat nav items excluding Home and Solutions (handled separately). */
const NAV_ITEMS: { label: string; page: Page }[] = [
  { label: "Services", page: "services" },
  { label: "Business Sectors", page: "sectors" },
  { label: "Pricing", page: "pricing" },
  { label: "Resources", page: "resources" },
  { label: "Contact Us", page: "contact" },
];

/** Pages that highlight the Solutions nav control as active. */
const SOLUTIONS_ACTIVE_PAGES: Page[] = [
  "solutions",
  "solutionsExpress",
  "solutionsSbe",
  "solutionsEnterprise",
];

/**
 * Shared class helpers for active vs idle nav buttons.
 */
function navButtonClass(isActive: boolean): string {
  return [
    "px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200",
    isActive
      ? "text-[#0b4881] dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30"
      : "text-gray-600 dark:text-gray-300 hover:text-[#0b4881] dark:hover:text-blue-400 hover:bg-gray-50 dark:hover:bg-white/5",
  ].join(" ");
}

/**
 * Shared class helpers for mobile menu rows.
 */
function mobileItemClass(isActive: boolean): string {
  return [
    "w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-all",
    isActive
      ? "bg-blue-50 dark:bg-blue-900/30 text-[#0b4881] dark:text-blue-400"
      : "text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/5",
  ].join(" ");
}

/**
 * Site header with theme toggle, Solutions hover dropdown, and mobile menu.
 */
export function Header() {
  const { theme, toggleTheme } = useTheme();
  const { currentPage, navigate } = useNavigation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  const isSolutionsActive =
    currentPage !== null && SOLUTIONS_ACTIVE_PAGES.includes(currentPage);

  /**
   * Navigate to a page and close open menus.
   */
  const goTo = (page: Page): void => {
    navigate(page);
    setSolutionsOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="bg-white dark:bg-[#0a1628] border-b border-border sticky top-0 z-50 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <button
            type="button"
            onClick={() => goTo("home")}
            className="flex items-center shrink-0"
            aria-label="Axiom ERP home"
          >
            <img
              src={axiomLogo}
              alt="Axiom ERP"
              className="h-8 dark:brightness-0 dark:invert transition-all duration-300"
            />
          </button>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary">
            <button
              type="button"
              onClick={() => goTo("home")}
              className={navButtonClass(currentPage === "home")}
            >
              Home
            </button>

            <div
              className="relative"
              onMouseEnter={() => setSolutionsOpen(true)}
              onMouseLeave={() => setSolutionsOpen(false)}
            >
              <button
                type="button"
                className={`flex items-center gap-1 ${navButtonClass(isSolutionsActive)}`}
                onClick={() => goTo("solutions")}
                aria-expanded={solutionsOpen}
                aria-haspopup="menu"
              >
                Solutions
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    solutionsOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {solutionsOpen ? (
                <div
                  role="menu"
                  className="absolute top-full left-0 mt-1 w-56 bg-white dark:bg-[#0f2040] rounded-xl shadow-xl border border-border overflow-hidden z-50"
                >
                  {SOLUTIONS_ITEMS.map((item) => {
                    const isActive = currentPage === item.page;
                    return (
                      <button
                        key={item.page}
                        type="button"
                        role="menuitem"
                        onClick={() => goTo(item.page)}
                        className={`w-full text-left px-4 py-3 transition-all duration-150 ${
                          isActive
                            ? "bg-blue-50 dark:bg-blue-900/30"
                            : "hover:bg-gray-50 dark:hover:bg-white/5"
                        }`}
                      >
                        <div
                          className={`text-sm font-semibold ${
                            isActive
                              ? "text-[#0b4881] dark:text-blue-400"
                              : "text-[#0f1c2e] dark:text-white"
                          }`}
                        >
                          {item.label}
                        </div>
                        <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                          {item.desc}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ) : null}
            </div>

            {NAV_ITEMS.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => goTo(item.page)}
                className={navButtonClass(currentPage === item.page)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200"
              aria-label="Toggle theme"
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </button>

            <button
              type="button"
              onClick={() => goTo("contact")}
              className="hidden md:block px-4 py-2 text-sm font-semibold text-[#0b4881] dark:text-blue-400 border border-[#0b4881] dark:border-blue-400 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-200"
            >
              Book a Demo
            </button>

            <button
              type="button"
              onClick={() => goTo("contact")}
              className="hidden md:block px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-all duration-200 shadow-sm"
            >
              Start Now Free Trial
            </button>

            <button
              type="button"
              className="lg:hidden p-2 rounded-lg text-gray-600 dark:text-gray-300"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {mobileOpen ? (
        <div className="lg:hidden bg-white dark:bg-[#0f2040] border-t border-border px-4 py-4 space-y-1">
          <button
            type="button"
            onClick={() => goTo("home")}
            className={mobileItemClass(currentPage === "home")}
          >
            Home
          </button>

          <div className="pl-2 border-l-2 border-blue-100 dark:border-blue-900/40 space-y-1">
            <p className="px-2 pt-1 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              Solutions
            </p>
            <button
              type="button"
              onClick={() => goTo("solutions")}
              className={mobileItemClass(currentPage === "solutions")}
            >
              All Solutions
            </button>
            {SOLUTIONS_ITEMS.map((item) => (
              <button
                key={item.page}
                type="button"
                onClick={() => goTo(item.page)}
                className={mobileItemClass(currentPage === item.page)}
              >
                {item.label}
              </button>
            ))}
          </div>

          {NAV_ITEMS.map((item) => (
            <button
              key={item.page}
              type="button"
              onClick={() => goTo(item.page)}
              className={mobileItemClass(currentPage === item.page)}
            >
              {item.label}
            </button>
          ))}

          <div className="pt-3 flex flex-col gap-2">
            <button
              type="button"
              onClick={() => goTo("contact")}
              className="w-full py-2.5 text-sm font-semibold text-[#0b4881] border border-[#0b4881] rounded-lg"
            >
              Book a Demo
            </button>
            <button
              type="button"
              onClick={() => goTo("contact")}
              className="w-full py-2.5 text-sm font-semibold text-white bg-red-600 rounded-lg"
            >
              Start Now Free Trial
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
