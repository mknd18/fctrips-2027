import Image from "next/image";
import { IPackageLayoutProps } from "@/types/package";
import { Calendar, Map } from "lucide-react";

export default function PackageHero({ packageData }: IPackageLayoutProps) {
  return (
    <section className="relative h-[50vh] min-h-[300px] bg-neutral-900 text-neutral-50">
      <div className="absolute inset-0 z-0">
        {packageData.featuredImage ? (
          <Image
            src={packageData.featuredImage}
            alt={packageData.title}
            fill
            className="object-cover opacity-80"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        ) : (
          <></>
        )}
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/35 to-transparent z-10">
        <div className="container mx-auto px-4 h-full flex flex-col justify-end pb-8 relative z-30">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2 text-[1px_1px_2px_#0000007d] drop-shadow-[2px_2px_6px_rgba(0,0,0,0.6)]">
            {packageData.title}
          </h1>
          <div className="flex flex-wrap items-center gap-2 md:gap-4 text-sm lg:text-base font-medium">
            <span className="flex items-center">
              <Map className="mr-2" />{" "}
              {`${packageData.destination?.location.country}, ${packageData.destination?.location.region}`}
            </span>
            <span className="flex items-center">
              <Calendar className="mr-2" /> {packageData.durationNights} Nights
              / {Number(packageData.durationNights) + 1} Days
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
