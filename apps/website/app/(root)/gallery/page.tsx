import { Metadata } from "next";
import Image from "next/image";
import GalleryGrid from "@/components/gallery/GalleryGrid";

export const metadata: Metadata = {
  title: "Travel Gallery | FCTRIPS",
  description:
    "Browse real moments from FCTRIPS group tours and trade fair trips.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <main className="bg-gray-50 text-gray-900">
      <section className="relative isolate overflow-hidden bg-primary-dark">
        <Image
          src="/images/gallery/gallery-3.jpeg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="-z-10 object-cover opacity-40"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-dark via-primary-dark/60 to-primary-dark/30" />
        <div className="px-4 lg:px-12 pt-40 pb-20 lg:pt-48 lg:pb-24 max-w-screen-2xl mx-auto text-center">
          <p className="mb-3 m-auto text-sm font-semibold uppercase tracking-widest text-secondary">
            Gallery
          </p>
          <h1 className="mx-auto mb-5 text-white drop-shadow">
            Moments from Our Journeys
          </h1>
          <p className="mx-auto max-w-[60ch] text-lg text-white/90">
            Real moments from the trade fairs, islands and cities our travellers
            have explored with First Choice Trips.
          </p>
        </div>
      </section>
      <section className="px-4 lg:px-12 py-16 max-w-screen-2xl mx-auto">
        <GalleryGrid />
      </section>
    </main>
  );
}
