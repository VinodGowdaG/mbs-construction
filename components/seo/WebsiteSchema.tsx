
const BASE_URL = "https://mbsconstructions.com";

export default function WebsiteSchema() {
  const schema = {
    "@context": "https://schema.org",

    "@type": "WebSite",

    "@id": `${BASE_URL}/#website`,

    name: "MBS Constructions",

    url: BASE_URL,

    description:
      "Explore MBS Constructions' PEB buildings, warehouse construction, industrial sheds, steel fabrication, civil construction and roofing solutions across Bengaluru and Karnataka.",

    inLanguage: "en-IN",

    publisher: {
      "@id": `${BASE_URL}/#organization`,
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
