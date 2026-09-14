import type { LegalSection } from "../common/LegalPageLayout";
import { LegalList, LegalPageLayout } from "../common/LegalPageLayout";
import { PageHead } from "../common/PageHead";

const LAST_UPDATED = "July 16, 2026";

/**
 * Privacy Policy page for Axiom ERP.
 * Covers data collected via the marketing site and ERP platform services.
 */
export function PrivacyPage() {
  const sections: LegalSection[] = [
    {
      id: "introduction",
      title: "1. Introduction",
      content: (
        <>
          <p>
            Axiom ERP (&quot;Axiom,&quot; &quot;we,&quot; &quot;us,&quot; or
            &quot;our&quot;) respects your privacy. This Privacy Policy explains
            how we collect, use, store, and protect personal information when
            you visit axiomerp.com, contact us, request a demo or trial, or use
            our ERP and related digital services.
          </p>
          <p>
            By using our website or services, you acknowledge that you have read
            and understood this Policy. If you do not agree, please discontinue
            use of our website and services.
          </p>
        </>
      ),
    },
    {
      id: "who-we-are",
      title: "2. Who We Are",
      content: (
        <>
          <p>
            Axiom ERP provides business software and related implementation,
            support, and consulting services. Our principal place of business
            is:
          </p>
          <LegalList
            items={[
              "Address: Sodeco Square, Block E, First Floor, Beirut, Lebanon",
              "Email: info@axiomerp.com",
              "Phone: 76 451 755",
            ]}
          />
        </>
      ),
    },
    {
      id: "information-we-collect",
      title: "3. Information We Collect",
      content: (
        <>
          <p>We may collect the following categories of information:</p>
          <p className="font-medium text-[#0f1c2e] dark:text-white">
            Information you provide
          </p>
          <LegalList
            items={[
              "Name, company name, job title, email address, and phone number",
              "Messages, inquiry reasons, and other details submitted via contact or demo forms",
              "Account and billing details when you become a customer",
              "Support tickets, feedback, and correspondence with our team",
            ]}
          />
          <p className="font-medium text-[#0f1c2e] dark:text-white">
            Information collected automatically
          </p>
          <LegalList
            items={[
              "IP address, browser type, device type, and operating system",
              "Pages visited, referral source, time spent, and interaction data",
              "Cookie and similar technology identifiers (see our Cookie Policy)",
            ]}
          />
          <p className="font-medium text-[#0f1c2e] dark:text-white">
            Customer platform data
          </p>
          <p>
            When you use Axiom ERP as a customer, business data you or your
            authorized users enter into the platform (such as accounting,
            inventory, HR, or CRM records) is processed on your behalf under
            your service agreement. We do not use that customer content for
            marketing without your instruction or consent.
          </p>
        </>
      ),
    },
    {
      id: "how-we-use",
      title: "4. How We Use Your Information",
      content: (
        <>
          <p>We use personal information to:</p>
          <LegalList
            items={[
              "Respond to inquiries, demos, trials, and support requests",
              "Provide, operate, maintain, and improve our website and services",
              "Create and manage customer accounts and contracts",
              "Send service-related notices, security alerts, and administrative messages",
              "Send marketing communications where permitted by law (you may opt out at any time)",
              "Analyze usage to improve performance, usability, and content",
              "Detect, prevent, and address fraud, abuse, or security issues",
              "Comply with legal obligations and enforce our Terms of Service",
            ]}
          />
        </>
      ),
    },
    {
      id: "legal-bases",
      title: "5. Legal Bases for Processing",
      content: (
        <>
          <p>
            Where applicable data-protection laws require a legal basis, we
            process personal data on one or more of the following grounds:
          </p>
          <LegalList
            items={[
              "Performance of a contract or steps prior to entering a contract",
              "Legitimate interests in operating and improving our business, provided those interests are not overridden by your rights",
              "Your consent, where required (for example, certain cookies or marketing)",
              "Compliance with a legal obligation",
            ]}
          />
        </>
      ),
    },
    {
      id: "sharing",
      title: "6. How We Share Information",
      content: (
        <>
          <p>
            We do not sell your personal information. We may share information
            with:
          </p>
          <LegalList
            items={[
              "Service providers who assist with hosting, email, analytics, CRM, payment, or IT support, under confidentiality and data-processing terms",
              "Professional advisors such as lawyers, auditors, or insurers when reasonably required",
              "Authorities or third parties when required by law, court order, or to protect rights, safety, or security",
              "A successor entity in connection with a merger, acquisition, or asset transfer, subject to appropriate safeguards",
            ]}
          />
        </>
      ),
    },
    {
      id: "international",
      title: "7. International Transfers",
      content: (
        <p>
          Axiom is based in Lebanon and may use infrastructure or vendors in
          other countries. Where personal data is transferred across borders, we
          take reasonable steps to ensure appropriate safeguards consistent with
          applicable law and our contractual commitments to customers.
        </p>
      ),
    },
    {
      id: "retention",
      title: "8. Data Retention",
      content: (
        <p>
          We retain personal information only as long as needed for the purposes
          described in this Policy, including to provide services, resolve
          disputes, enforce agreements, and meet legal, tax, or accounting
          requirements. Retention periods vary by data type and relationship
          (for example, inquiry leads versus active customer records). When data
          is no longer required, we delete or anonymize it where reasonably
          practicable.
        </p>
      ),
    },
    {
      id: "security",
      title: "9. Security",
      content: (
        <p>
          We implement administrative, technical, and organizational measures
          designed to protect personal information against unauthorized access,
          loss, misuse, or alteration. No method of transmission or storage is
          completely secure; we cannot guarantee absolute security. Customers
          remain responsible for safeguarding their account credentials and for
          configuring access controls within their Axiom ERP environment.
        </p>
      ),
    },
    {
      id: "your-rights",
      title: "10. Your Rights",
      content: (
        <>
          <p>
            Depending on applicable law, you may have the right to request
            access, correction, deletion, restriction, or portability of your
            personal data, and to object to certain processing or withdraw
            consent where processing is based on consent.
          </p>
          <p>
            To exercise these rights, contact us at{" "}
            <a
              href="mailto:info@axiomerp.com"
              className="text-[#0b4881] dark:text-blue-400 hover:underline"
            >
              info@axiomerp.com
            </a>
            . We may need to verify your identity before responding. You may
            also lodge a complaint with a competent supervisory authority where
            applicable.
          </p>
        </>
      ),
    },
    {
      id: "children",
      title: "11. Children",
      content: (
        <p>
          Our website and services are directed to businesses and adults. We do
          not knowingly collect personal information from children under 16. If
          you believe we have collected such information, please contact us and
          we will take appropriate steps to delete it.
        </p>
      ),
    },
    {
      id: "third-party",
      title: "12. Third-Party Links",
      content: (
        <p>
          Our website may contain links to third-party sites or services. We are
          not responsible for the privacy practices of those third parties. We
          encourage you to review their privacy policies before providing
          personal information.
        </p>
      ),
    },
    {
      id: "changes",
      title: "13. Changes to This Policy",
      content: (
        <p>
          We may update this Privacy Policy from time to time. The &quot;Last
          updated&quot; date at the top of this page reflects the latest
          revision. Material changes may be communicated via the website or by
          email where appropriate. Continued use of our website or services
          after changes become effective constitutes acceptance of the updated
          Policy.
        </p>
      ),
    },
    {
      id: "contact",
      title: "14. Contact Us",
      content: (
        <>
          <p>For privacy-related questions or requests, contact Axiom ERP:</p>
          <LegalList
            items={[
              "Email: info@axiomerp.com",
              "Phone: 76 451 755",
              "Address: Sodeco Square, Block E, First Floor, Beirut, Lebanon",
            ]}
          />
        </>
      ),
    },
  ];

  return (
    <>
      <PageHead page="privacy" />
      <LegalPageLayout
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Axiom ERP collects, uses, and protects your personal information."
        lastUpdated={LAST_UPDATED}
        sections={sections}
      />
    </>
  );
}
