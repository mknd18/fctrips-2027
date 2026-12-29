import { TradeFairPackageCard } from "@/components/tradefair/TradeFairPackageCard";
import TradefairHeroHeader from "@/components/tradefair/TradefairHeroHeader";
import { fetchTradeFairPackages } from "@/lib/packageData";
import { Metadata } from "next";
import Link from "next/link";

// Newly published fairs appear within five minutes
export const revalidate = 300;

export const metadata: Metadata = {
  title: "Trade Fair Travel Packages",
  description:
    "Find all-inclusive travel packages for major trade fairs worldwide",
};

export default async function TradeFairPackagesPage() {
  const packages = await fetchTradeFairPackages();

  return (
    <div className="bg-gray-50">
      <TradefairHeroHeader />

      <section className="container px-4 mx-auto py-12 md:py-16">
        <div className="mb-8 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="mt-0 mb-1 text-gray-900">
              Upcoming Trade Fair Packages
            </h2>
            <p className="m-0 text-gray-600">
              Flights, hotel, visa assistance and fair entry handled for you.
            </p>
          </div>
          {packages.length > 0 && (
            <p className="m-0 text-sm text-gray-500">
              {packages.length} {packages.length === 1 ? "package" : "packages"}
            </p>
          )}
        </div>

        {packages.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((pkg) => (
              <TradeFairPackageCard key={pkg._id} pkg={pkg} />
            ))}
          </div>
        ) : (
          <p className="max-w-full text-gray-600">
            New trade fair packages are being prepared.{" "}
            <Link href="/contact" className="text-primary underline">
              Tell us which fair you want to visit
            </Link>{" "}
            and we will plan it for you.
          </p>
        )}
      </section>
    </div>
  );
}
