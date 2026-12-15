import { siteConfig } from "@/lib/site";

export default function OrganizationSchema() {
  const siteUrl = siteConfig.url;

  const schema = {
    "@context": "https://schema.org",
    "@type": "GeneralContractor",
    "@id": `${siteUrl}/#organization`,

    name: siteConfig.name,
    alternateName: "MBS Construction",

    url: `${siteUrl}/`,

    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}${siteConfig.logo}`,
    },

    image: `${siteUrl}${siteConfig.logo}`,

    description: siteConfig.description,

    telephone: [
      siteConfig.phone.replace(/\s/g, ""),
      siteConfig.alternatePhone.replace(/\s/g, ""),
    ],

    email: siteConfig.email,

    // Official Business Address

    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.streetAddress,
      addressLocality: siteConfig.addressLocality,
      addressRegion: siteConfig.addressRegion,
      postalCode: siteConfig.postalCode,
      addressCountry: siteConfig.addressCountry,
    },

    // Google Maps Location

    hasMap: siteConfig.googleMapsUrl,

    // Service Coverage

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

    // Business Hours

    openingHours: siteConfig.openingHours,

    // Contact Information

    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: siteConfig.phone.replace(/\s/g, ""),
        contactType: "sales",
        email: siteConfig.email,
        areaServed: "IN",
      },
      {
        "@type": "ContactPoint",
        telephone: siteConfig.alternatePhone.replace(/\s/g, ""),
        contactType: "customer service",
        email: siteConfig.email,
        areaServed: "IN",
      },
    ],

    // Official Social Media Profiles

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