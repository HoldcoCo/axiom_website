import { Link } from "react-router-dom";
import { PAGE_ROUTES } from "../../routes";
import type { LegalSection } from "../common/LegalPageLayout";
import { LegalList, LegalPageLayout } from "../common/LegalPageLayout";
import { PageHead } from "../common/PageHead";

const LAST_UPDATED = "July 16, 2026";

/**
 * Cookie Policy page for Axiom ERP.
 * Explains cookie categories used on the marketing website.
 */
export function CookiePage() {
  const sections: LegalSection[] = [
    {
      id: "introduction",
      title: "1. Introduction",
      content: (
        <>
          <p>
            This Cookie Policy explains how Axiom ERP (&quot;Axiom,&quot;
            &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) uses cookies and
            similar technologies on axiomerp.com. It should be read together
            with our Privacy Policy.
          </p>
          <p>
            By continuing to use our website, you acknowledge this Policy. Where
            required by law, we will request your consent before placing
            non-essential cookies.
          </p>
        </>
      ),
    },
    {
      id: "what-are-cookies",
      title: "2. What Are Cookies?",
      content: (
        <p>
          Cookies are small text files stored on your device when you visit a
          website. They help sites remember preferences, keep sessions secure,
          understand traffic, and improve performance. Similar technologies
          include local storage, pixels, and tags that collect comparable
          information.
        </p>
      ),
    },
    {
      id: "how-we-use",
      title: "3. How We Use Cookies",
      content: (
        <>
          <p>We use cookies and similar technologies to:</p>
          <LegalList
            items={[
              "Enable core website functionality and navigation",
              "Remember preferences such as theme (light or dark mode)",
              "Understand how visitors use our pages so we can improve content and usability",
              "Measure marketing effectiveness where analytics or campaign tools are enabled",
              "Maintain security and prevent abuse",
            ]}
          />
        </>
      ),
    },
    {
      id: "types",
      title: "4. Types of Cookies We Use",
      content: (
        <>
          <p className="font-medium text-[#0f1c2e] dark:text-white">
            Strictly necessary cookies
          </p>
          <p>
            Required for the website to function. They enable basic features
            such as page navigation, security, and load balancing. These cookies
            cannot be switched off in our systems.
          </p>
          <p className="font-medium text-[#0f1c2e] dark:text-white">
            Preference cookies
          </p>
          <p>
            Remember choices you make, such as interface theme or language
            preferences, so we can provide a more personalized experience.
          </p>
          <p className="font-medium text-[#0f1c2e] dark:text-white">
            Analytics cookies
          </p>
          <p>
            Help us understand visitor traffic, popular pages, and technical
            performance. Information is typically aggregated. Where required, we
            only set these cookies with your consent.
          </p>
          <p className="font-medium text-[#0f1c2e] dark:text-white">
            Marketing cookies
          </p>
          <p>
            May be used to measure campaign performance or deliver relevant
            messages if we enable advertising or remarketing tools. These are
            optional and subject to consent where applicable.
          </p>
        </>
      ),
    },
    {
      id: "examples",
      title: "5. Examples of Cookies on This Site",
      content: (
        <>
          <p>
            Depending on configuration and your choices, cookies or local
            storage items may include:
          </p>
          <LegalList
            items={[
              "Theme preference storage (for example, remembering dark or light mode)",
              "Session or security-related identifiers needed for site operation",
              "Analytics identifiers from tools we may use to measure traffic",
              "Third-party cookies from embedded content (such as maps) when those embeds load",
            ]}
          />
          <p>
            The exact set of cookies can change as we update the website or
            third-party tools. Contact us if you need a current list for a
            compliance review.
          </p>
        </>
      ),
    },
    {
      id: "duration",
      title: "6. Cookie Duration",
      content: (
        <>
          <p>Cookies may be:</p>
          <LegalList
            items={[
              "Session cookies — deleted when you close your browser",
              "Persistent cookies — stored for a defined period or until you delete them",
            ]}
          />
          <p>
            Retention periods vary by purpose. Preference data may remain until
            you clear site data; analytics cookies typically expire within
            months according to the provider&apos;s settings.
          </p>
        </>
      ),
    },
    {
      id: "third-party",
      title: "7. Third-Party Cookies",
      content: (
        <p>
          Some cookies are set by third parties that provide services on our
          behalf or through embedded content (for example, analytics providers
          or map embeds on the Contact page). Those providers have their own
          privacy and cookie policies. We do not control third-party cookies
          once they are set on your device.
        </p>
      ),
    },
    {
      id: "managing",
      title: "8. Managing Cookies",
      content: (
        <>
          <p>You can control cookies in several ways:</p>
          <LegalList
            items={[
              "Browser settings — block or delete cookies via your browser preferences",
              "Private or incognito mode — limits stored cookies for that session",
              "Device settings — manage tracking preferences on mobile devices",
              "Opt-out tools — use industry opt-out pages for certain advertising cookies where available",
            ]}
          />
          <p>
            Blocking strictly necessary cookies may affect website
            functionality. Declining analytics or marketing cookies will not
            prevent you from browsing most of the site.
          </p>
        </>
      ),
    },
    {
      id: "updates",
      title: "9. Updates to This Policy",
      content: (
        <p>
          We may update this Cookie Policy to reflect changes in technology,
          law, or our practices. The &quot;Last updated&quot; date at the top of
          this page indicates the latest revision. Significant changes may be
          highlighted on the website.
        </p>
      ),
    },
    {
      id: "contact",
      title: "10. Contact Us",
      content: (
        <>
          <p>For questions about our use of cookies or this Policy, contact:</p>
          <LegalList
            items={[
              "Email: info@axiomerp.com",
              "Phone: 76 451 755",
              "Address: Sodeco Square, Block E, First Floor, Beirut, Lebanon",
            ]}
          />
          <p>
            For related information, see our{" "}
            <Link
              to={PAGE_ROUTES.privacy}
              className="text-[#0b4881] dark:text-blue-400 hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            and{" "}
            <Link
              to={PAGE_ROUTES.terms}
              className="text-[#0b4881] dark:text-blue-400 hover:underline"
            >
              Terms of Service
            </Link>
            .
          </p>
        </>
      ),
    },
  ];

  return (
    <>
      <PageHead page="cookies" />
      <LegalPageLayout
        eyebrow="Legal"
        title="Cookie Policy"
        description="How Axiom ERP uses cookies and similar technologies on this website."
        lastUpdated={LAST_UPDATED}
        sections={sections}
      />
    </>
  );
}
