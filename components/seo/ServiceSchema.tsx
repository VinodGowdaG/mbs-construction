
const BASE_URL = "https://mbsconstructions.com";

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
  const canonicalUrl = new URL(url, BASE_URL).href;

  const schema = {
    "@context": "https://schema.org",

    "@type": "Service",

    "@id": `${canonicalUrl}#service`,

    name,

    serviceType: name,

    description,

    url: canonicalUrl,

    provider: {
      "@type": "GeneralContractor",

      "@id": `${BASE_URL}/#organization`,

      name: "MBS Constructions",

      url: BASE_URL,
    },

    areaServed: {
      "@type": "State",
      name: "Karnataka",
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
