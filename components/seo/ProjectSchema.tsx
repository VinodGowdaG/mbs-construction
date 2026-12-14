
const BASE_URL = "https://mbsconstructions.com";

interface ProjectSchemaProps {
  name: string;
  description: string;
  image: string;
  url: string;
  location: string;
  client: string;
  year: string;
}

export default function ProjectSchema({
  name,
  description,
  image,
  url,
  location,
  client,
  year,
}: ProjectSchemaProps) {
  const schema = {
    "@context": "https://schema.org",

    "@type": "CreativeWork",

    name,

    description,

    image: new URL(image, BASE_URL).href,

    url: new URL(url, BASE_URL).href,

    creator: {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      name: "MBS Constructions",
      url: BASE_URL,
    },

    about: {
      "@type": "Thing",
      name: "Industrial Construction",
    },

    locationCreated: {
      "@type": "Place",
      name: location,
    },

    ...(year && {
      temporalCoverage: year,
    }),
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
