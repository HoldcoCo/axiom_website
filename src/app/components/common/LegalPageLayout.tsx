import type { ReactNode } from "react";

/**
 * Structured section used by legal policy pages.
 */
export interface LegalSection {
  /** Unique section identifier for keys and optional anchors. */
  id: string;
  /** Section heading displayed as an H2. */
  title: string;
  /** One or more body paragraphs or nested lists. */
  content: ReactNode;
}

/**
 * Props for the shared legal page shell.
 */
interface LegalPageLayoutProps {
  /** Short eyebrow label (e.g. "Legal"). */
  eyebrow: string;
  /** Primary page title. */
  title: string;
  /** One-line summary under the title. */
  description: string;
  /** Human-readable last-updated date. */
  lastUpdated: string;
  /** Ordered policy sections. */
  sections: LegalSection[];
}

/**
 * Renders a consistent hero + prose layout for Privacy, Terms, and Cookie pages.
 * Matches Axiom ERP marketing design tokens (brand blue, display font, dark mode).
 */
export function LegalPageLayout({
  eyebrow,
  title,
  description,
  lastUpdated,
  sections,
}: LegalPageLayoutProps) {
  if (!Array.isArray(sections) || sections.length === 0) {
    return (
      <div className="py-20 text-center text-gray-600 dark:text-gray-300">
        Policy content is unavailable.
      </div>
    );
  }

  return (
    <div>
      <section className="bg-gradient-to-br from-[#eff6ff] to-white dark:from-[#0a1628] dark:to-[#0d1e36] py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block px-3 py-1 text-xs font-semibold bg-blue-100 dark:bg-blue-900/40 text-[#0b4881] dark:text-blue-300 rounded-full mb-5 tracking-wide uppercase">
            {eyebrow}
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-[#0f1c2e] dark:text-white mb-4">
            {title}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-3">
            {description}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Last updated: {lastUpdated}
          </p>
        </div>
      </section>

      <section className="py-14 bg-white dark:bg-[#0a1628]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
          {sections.map((section) => (
            <article key={section.id} id={section.id} className="scroll-mt-24">
              <h2 className="font-display text-xl font-bold text-[#0f1c2e] dark:text-white mb-3">
                {section.title}
              </h2>
              <div className="text-gray-600 dark:text-gray-300 leading-relaxed space-y-3">
                {section.content}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

/**
 * Renders a bullet list inside a legal section with consistent styling.
 */
export function LegalList({ items }: { items: string[] }) {
  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <ul className="list-disc pl-5 space-y-2">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
