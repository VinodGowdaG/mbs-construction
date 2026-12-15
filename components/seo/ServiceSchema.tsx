
import { siteConfig } from "@/lib/site";

interface ServiceSchemaProps {
  name: string;
  description: string;
  url: string;
}

export default function ServiceSchema({
  name,
  description,
  url,
}: ServiceSchemaProps) {
  const canonicalUrl = new URL(url, siteConfig.url).href;

  const schema = {
    "@context": "https://schema.org",

    "@type": "Service",

    "@id": `${canonicalUrl}#service`,

    name,

    serviceType: name,

    description,

    url: canonicalUrl,

    provider: {
      "@id": `${siteConfig.url}/#organization`,
    },

    areaServed: [
      {
        "@type": "City",
        name: "Bengaluru",
      },
      {
        "@type": "State",
        name: "Karnataka",
      },
    ],

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(
          /</g,
          "\\u003c"
        ),
      }}
    />
  );
}
