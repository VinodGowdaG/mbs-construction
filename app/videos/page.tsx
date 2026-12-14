
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Industrial Construction, PEB & Roofing Videos",

  description:
    "Watch MBS Constructions project videos showcasing industrial construction, PEB buildings, warehouse construction, steel structures and roofing solutions across Bengaluru and Karnataka.",

  alternates: {
    canonical: "https://mbsconstructions.com/videos",
  },

  openGraph: {
    title:
      "Industrial Construction, PEB & Roofing Videos | MBS Constructions",

    description:
      "Explore construction activities, PEB installation, industrial roofing solutions and project execution by MBS Constructions.",

    url: "https://mbsconstructions.com/videos",

    siteName: "MBS Constructions",

    locale: "en_IN",

    type: "website",

    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "MBS Constructions Project Videos",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Construction & Roofing Videos | MBS Constructions",

    description:
      "Watch industrial construction and roofing project videos across Karnataka.",

    images: ["/images/og-image.jpg"],
  },
};

const videos = [
  {
    title: "Industrial Construction & Project Execution",

    description:
      "Explore industrial construction activities and project execution by MBS Constructions.",

    thumbnail: "/images/video-thumbnails/construction.jpg",

    href: "/videos/construction",
  },
  {
    title: "Industrial Roofing Solutions",

    description:
      "Discover industrial roofing solutions and on-site project work by MBS Constructions.",

    thumbnail: "/images/video-thumbnails/roofing.jpg",

    href: "/videos/roofing",
  },
];

export default function VideosPage() {
  return (
    <>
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
        ]}
      />

      <main className="min-h-screen bg-white pt-20 lg:pt-24">

        {/* PAGE HERO */}

        <section className="bg-slate-950 px-5 py-16 text-center text-white md:py-24">

          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-red-500">
            MBS Constructions
          </p>

          <h1 className="text-3xl font-extrabold sm:text-4xl md:text-5xl lg:text-6xl">
            Construction & Roofing Videos
          </h1>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-gray-300">
            Explore our industrial construction, PEB buildings,
            warehouse construction and roofing project videos
            across Bengaluru and Karnataka.
          </p>

        </section>

        {/* VIDEO CARDS */}

        <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-2 md:py-20">

          {videos.map((video) => (
            <Link
              key={video.href}
              href={video.href}
              className="group overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-xl"
            >

              <div className="relative aspect-video overflow-hidden bg-gray-900">

                <Image
                  src={video.thumbnail}
                  alt={video.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                <span className="absolute inset-0 flex items-center justify-center">

                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#D62828] text-2xl text-white shadow-lg">
                    ▶
                  </span>

                </span>

              </div>

              <div className="p-6">

                <h2 className="mb-3 text-xl font-bold text-gray-900 md:text-2xl">
                  {video.title}
                </h2>

                <p className="text-sm leading-7 text-gray-600">
                  {video.description}
                </p>

                <span className="mt-5 inline-block font-semibold text-[#D62828]">
                  Watch Video →
                </span>

              </div>

            </Link>
          ))}

        </section>

        {/* MORE PROJECT VIDEOS */}

        <section className="bg-slate-50 px-6 py-14 text-center">

          <h2 className="text-2xl font-bold text-[#0B4EA2] md:text-3xl">
            Explore More Construction Projects
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-7 text-slate-600">
            Discover more warehouse construction, PEB installation,
            roofing, steel fabrication and industrial construction
            projects by MBS Constructions.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-4">

            <Link
              href="/gallery/videos"
              className="rounded-lg bg-[#D62828] px-6 py-3 font-semibold text-white transition hover:bg-red-700"
            >
              View Video Gallery
            </Link>

            <Link
              href="/projects"
              className="rounded-lg border border-[#0B4EA2] px-6 py-3 font-semibold text-[#0B4EA2] transition hover:bg-[#0B4EA2] hover:text-white"
            >
              Explore Our Projects
            </Link>

          </div>

        </section>

      </main>
    </>
  );
}
