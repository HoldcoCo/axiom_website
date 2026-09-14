interface JsonLdProps {
  /** Schema.org JSON-LD object; serialized into a script tag for crawlers. */
  data: Record<string, unknown>;
}

/**
 * Embeds structured data for search engines and AI crawlers.
 */
export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
