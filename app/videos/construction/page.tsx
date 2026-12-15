
import type { Metadata } from "next";
import Link from "next/link";

import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";
import { siteConfig } from "@/lib/site";

const siteUrl = siteConfig.url;

const video = {
  title: "Industrial Construction & Project Execution",

  description:
    "Watch industrial construction work and project execution by MBS Constructions in Bengaluru and Karnataka.",

  page: `${siteUrl}/videos/construction`,

  thumbnail: `${siteUrl}/images/video-thumbnails/construction.jpg`,

  content: `${siteUrl}/videos/home-slider/construction.mp4`,

  uploadDate: "2026-11-11T10:00:00+05:30",
};

export const metadata: Metadata = {
  title: "Industrial Construction & Project Execution Video",

  description: video.description,

  alternates: {
    canonical: video.page,
  },

  openGraph: {
    title: `${video.title} | MBS Constructions`,

    description: video.description,

    url: video.page,

    type: "video.other",

    siteName: "MBS Constructions",

    locale: "en_IN",

    images: [
      {
        url: video.thumbnail,
        width: 1280,
        height: 720,
        alt: "MBS Constructions industrial construction video",
      },
    ],

    videos: [
      {
        url: video.content,
        type: "video/mp4",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: `${video.title} | MBS Constructions`,

    description: video.description,

    images: [video.thumbnail],
  },
};

export default function ConstructionVideoPage() {
  const videoSchema = {
    "@context": "https://schema.org",

    "@type": "VideoObject",

    "@id": `${video.page}#video`,

    name: video.title,

    description: video.description,

    uploadDate: video.uploadDate,

    thumbnailUrl: [video.thumbnail],

    contentUrl: video.content,

    url: video.page,

    inLanguage: "en-IN",

    publisher: {
      "@type": "GeneralContractor",

      "@id": `${siteUrl}/#organization`,

      name: siteConfig.name,

      url: siteUrl,
    },

    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
  };

  return (
    <>
      {/* BREADCRUMB STRUCTURED DATA */}

      <BreadcrumbSchema
        items={[
          {
            name: "Home",
            url: "/",
          },
          {
            name: "Videos",
            url: "/videos",
          },
          {
            name: "Industrial Construction",
            url: "/videos/construction",
          },
        ]}
      />

      {/* VIDEO STRUCTURED DATA */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(videoSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <main className="min-h-screen bg-white pt-20 lg:pt-24">

        {/* MAIN VIDEO SECTION */}

        <section className="mx-auto max-w-6xl px-5 py-10 sm:px-6 md:py-16">

          <div className="mb-6 flex flex-wrap items-center gap-2 text-sm text-slate-500">

            <Link
              href="/"
              className="hover:text-[#D62828]"
            >
              Home
            </Link>

            <span>/</span>

            <Link
              href="/videos"
              className="hover:text-[#D62828]"
            >
              Videos
            </Link>

            <span>/</span>

            <span className="font-medium text-[#0B4EA2]">
              Industrial Construction
            </span>

          </div>

          <h1 className="mb-4 text-3xl font-bold text-[#0B4EA2] sm:text-4xl md:text-5xl">
            Industrial Construction & Project Execution
          </h1>

          <p className="mb-8 max-w-3xl leading-7 text-slate-600">
            Watch industrial construction work and project
            execution by MBS Constructions in Bengaluru
            and across Karnataka.
          </p>

          {/* VIDEO PLAYER */}

          <video
            controls
            playsInline
            preload="metadata"
            poster="/images/video-thumbnails/construction.jpg"
            className="aspect-video w-full rounded-xl bg-black shadow-xl"
            aria-label="MBS Constructions industrial construction video"
          >
            <source
              src="/videos/home-slider/construction.mp4"
              type="video/mp4"
            />

            Your browser does not support HTML video.
          </video>

          {/* VIDEO INFORMATION */}

          <div className="mt-10">

            <h2 className="text-2xl font-bold text-[#D62828] md:text-3xl">
              About This Construction Video
            </h2>

            <p className="mt-4 max-w-4xl leading-8 text-slate-600">
              Explore the industrial construction and project
              execution capabilities of MBS Constructions.
              We provide Pre-Engineered Buildings (PEB),
              warehouse construction, industrial sheds,
              civil construction, steel fabrication and
              turnkey construction solutions across
              Bengaluru and Karnataka.
            </p>

          </div>

          {/* INTERNAL LINKS */}

          <div className="mt-8 flex flex-wrap gap-4">

            <Link
              href="/projects"
              className="rounded-lg bg-[#D62828] px-6 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              Explore Our Projects
            </Link>

            <Link
              href="/services"
              className="rounded-lg border border-[#0B4EA2] px-6 py-3 font-semibold text-[#0B4EA2] transition hover:bg-[#0B4EA2] hover:text-white"
            >
              Our Services
            </Link>

            <Link
              href="/videos/roofing"
              className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Watch Roofing Video
            </Link>

            <Link
              href="/videos"
              className="rounded-lg border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              All Videos
            </Link>

          </div>

        </section>

      </main>
    </>
  );
}
