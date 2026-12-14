
import { siteConfig } from "@/lib/site";

const BASE_URL = siteConfig.url;

export default function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",

    "@type": "GeneralContractor",

    "@id": `${BASE_URL}/#organization`,

    name: siteConfig.name,

    url: BASE_URL,

    logo: {
      "@type": "ImageObject",
      url: `${BASE_URL}${siteConfig.logo}`,
    },

    image: `${BASE_URL}${siteConfig.logo}`,

    telephone: [
      "+918147826165",
      "+918147826169",
    ],

    email: siteConfig.email,

    description: siteConfig.description,

    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },

    areaServed: {
      "@type": "State",
      name: "Karnataka",
    },

    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+918147826165",
        contactType: "customer service",
        email: siteConfig.email,
        areaServed: "IN",
      },
      {
        "@type": "ContactPoint",
        telephone: "+918147826169",
        contactType: "customer service",
        email: siteConfig.email,
        areaServed: "IN",
      },
    ],

    sameAs: [
      "https://www.instagram.com/mbs_constructions_/",
      "https://www.facebook.com/profile.php?id=61581771645935",
      "https://www.linkedin.com/company/143974101/",
      "https://www.youtube.com/@MBSCONSTRUCTIONS",
    ],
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
