
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { services } from "@/data/servicesData";
import { siteConfig } from "@/lib/site";

import ServiceHero from "@/components/services/ServiceHero";
import ServiceOverview from "@/components/services/ServiceOverview";
import ServiceBenefits from "@/components/services/ServiceBenefits";
import ServiceApplications from "@/components/services/ServiceApplications";
import ServiceCTA from "@/components/services/ServiceCTA";
import ServiceHowItWorks from "@/components/services/ServiceHowItWorks";
import ServiceFeatures from "@/components/services/ServiceFeatures";
import ServiceIndustries from "@/components/services/ServiceIndustries";
import ServiceFAQ from "@/components/services/ServiceFAQ";
import ServiceComparison from "@/components/services/ServiceComparison";
import RelatedServices from "@/components/services/RelatedServices";
import ServiceBreadcrumb from "@/components/services/ServiceBreadcrumb";
import ServiceQuickNav from "@/components/services/ServiceQuickNav";
import WhyChooseUs from "@/components/services/WhyChooseUs";
import ServiceProjects from "@/components/services/ServiceProjects";
import ServiceSchema from "@/components/seo/ServiceSchema";

const BASE_URL = siteConfig.url;

interface Props {
  params: Promise<{
    slug: string;
  }>;
}

// Generate all existing service pages at build time
export function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

// Unknown service URLs return 404
export const dynamicParams = false;

// Individual Service SEO Metadata
export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const service = services.find(
    (item) => item.slug === slug
  );

  if (!service) {
    return {
      title: "Service Not Found",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const canonicalUrl =
    `${BASE_URL}/services/${service.slug}`;

  // Prevent duplicate company name in page titles
  const metaTitle = (service.metaTitle ?? service.title)
  .replace(/\s*\|\s*MBS Constructions\s*$/i, "")
  .trim();;

  const socialTitle =
    `${metaTitle} | ${siteConfig.name}`;

  const imageUrl = new URL(
    service.heroImage,
    BASE_URL
  ).toString();

  return {
    title: metaTitle,

    description: service.metaDescription,

    keywords: service.keywords,

    alternates: {
      canonical: canonicalUrl,
    },

    robots: {
      index: true,
      follow: true,

      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      title: socialTitle,
      description: service.metaDescription,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: "en_IN",
      type: "website",

      images: [
        {
          url: imageUrl,
          alt: `${service.title} - ${siteConfig.name}`,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description: service.metaDescription,
      images: [imageUrl],
    },
  };
}

// Individual Service Page
export default async function ServicePage({
  params,
}: Props) {
  const { slug } = await params;

  const service = services.find(
    (item) => item.slug === slug
  );

  if (!service) {
    notFound();
  }

  const canonicalUrl =
    `${BASE_URL}/services/${service.slug}`;

  return (
    <>
      {/* Service Structured Data */}
      <ServiceSchema
        name={service.title}
        description={
          service.shortDescription ??
          service.metaDescription
        }
        url={canonicalUrl}
      />

      <main className="bg-white">

        <ServiceBreadcrumb title={service.title} />

        <ServiceHero service={service} />

        <ServiceQuickNav />

        <ServiceOverview service={service} />

        <ServiceHowItWorks
          steps={service.howItWorks}
        />

        <ServiceFeatures
          features={service.features}
        />

        <ServiceBenefits
          benefits={service.benefits}
        />

        <ServiceApplications
          applications={service.applications}
        />

        <ServiceIndustries
          industries={service.industries}
        />

        <ServiceProjects
          serviceSlug={service.slug}
        />

        <WhyChooseUs />

        <ServiceComparison
          comparison={service.comparison}
        />

        <ServiceFAQ
          faqs={service.faqs ?? []}
        />

        <RelatedServices
          currentSlug={service.slug}
          relatedServices={
            service.relatedServices ?? []
          }
        />

        <ServiceCTA />

      </main>
    </>
  );
}
