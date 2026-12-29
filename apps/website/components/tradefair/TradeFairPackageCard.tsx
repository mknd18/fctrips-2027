import { ArrowRight, CalendarDays, Check, MapPin, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import type { ITradeFairPackageCard } from "@/types/package";
import { formatFairDates } from "@/lib/tradeFair";
import { formatToIndianNumber } from "@/lib/utils";

export function TradeFairPackageCard({ pkg }: { pkg: ITradeFairPackageCard }) {
  const { tradeFair, price } = pkg;
  const location = `${tradeFair.city}, ${tradeFair.country}`;
  const packageHref = `/package/${pkg.slug}`;
  const enquiryHref = pkg.hasPage
    ? `${packageHref}#quick-enquiry`
    : `/contact?fair=${encodeURIComponent(pkg.title)}#contact-form`;
  const amount = price?.discountedPrice ?? price?.listPrice;

  return (
    <article
      id={pkg.slug}
      className="group scroll-mt-28 flex h-full flex-col overflow-hidden rounded-3xl bg-white text-gray-900 shadow-md ring-1 ring-gray-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {pkg.featuredImage?.startsWith("/") && (
          <Image
            src={pkg.featuredImage}
            alt={`${tradeFair.fairName} trade fair in ${location}`}
            fill
            sizes="(min-width:1024px) 33vw, (min-width:768px) 50vw, 100vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        {pkg.hasPage && (
          <Link
            href={packageHref}
            className="absolute inset-0 z-10"
            tabIndex={-1}
            aria-hidden="true"
          />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary shadow">
          {tradeFair.region}
        </span>
        <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-sm font-semibold text-white shadow">
          <CalendarDays className="h-4 w-4" aria-hidden="true" />
          {formatFairDates(tradeFair)}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="mt-0 mb-2 text-xl font-bold text-primary-dark">
          {pkg.hasPage ? (
            <Link href={packageHref}>{pkg.title}</Link>
          ) : (
            pkg.title
          )}
        </h3>

        <div className="mb-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600">
          <span className="flex items-center gap-1">
            <MapPin className="h-4 w-4 text-secondary" aria-hidden="true" />
            {location}
          </span>
          {tradeFair.exhibitorsNote && (
            <span className="flex items-center gap-1">
              <Users className="h-4 w-4 text-secondary" aria-hidden="true" />
              {tradeFair.exhibitorsNote}
            </span>
          )}
        </div>

        <div className="mb-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-500">
            Package includes
          </p>
          <ul className="m-0 grid list-none grid-cols-2 gap-x-3 gap-y-1.5 p-0 text-sm text-gray-700">
            {pkg.inclusions?.slice(0, 6).map((item) => (
              <li key={item} className="m-0 flex items-center gap-1.5">
                <Check
                  className="h-4 w-4 shrink-0 text-green-600"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
          {pkg.hasPage && (
            <Link
              href={packageHref}
              aria-label={`Itinerary and details of ${pkg.title} package`}
              className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary underline underline-offset-4"
            >
              View itinerary and details
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </div>

        <div className="mt-auto flex items-end justify-between gap-3 border-t border-gray-100 pt-4">
          <div>
            {amount ? (
              <>
                <p className="m-0 text-xs text-gray-500">Starting from</p>
                <p className="m-0 text-2xl font-extrabold text-primary">
                  ₹{formatToIndianNumber(amount)}
                </p>
                <p className="m-0 text-xs text-gray-500">per person</p>
              </>
            ) : (
              <p className="m-0 text-sm text-gray-600">Price on request</p>
            )}
          </div>
          {/* A plain link: with next/link the page opens but does not scroll to the form */}
          <Button asChild className="rounded-4xl gap-1">
            <a
              href={enquiryHref}
              aria-label={`Enquire about ${pkg.title} package`}
            >
              Enquire <ArrowRight className="h-4 w-4" />
            </a>
          </Button>
        </div>
      </div>
    </article>
  );
}
