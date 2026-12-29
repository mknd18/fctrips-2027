import config from "@/app.config";
import { ShareButtons } from "../blog/ShareButtons";
import ItineraryTimeline from "./ItineraryTimeline";
import { QuickEnquiryForm } from "./QuickEnquiryForm";

import { IPackageLayoutProps } from "@/types/package";

export default function ItinerarySectionWithForm({
  packageData,
}: IPackageLayoutProps) {
  const baseUrl = config.HOST;
  return (
    <section className="py-12" id="itinerary">
      <div className="container mx-auto px-4">
        <h2 className="text-[clamp(1.25rem,2.125vw,3rem)] font-bold text-neutral-800 mb-8">
          Travel Itinerary
        </h2>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="lg:w-2/3">
            <div className="relative">
              <div className="space-y-8">
                {packageData.itinerary.map((itineraryItem, index) => (
                  <ItineraryTimeline
                    key={itineraryItem._id}
                    itineraryItem={itineraryItem}
                    index={index}
                    isNotLastDay={
                      packageData.itinerary.length - 1 == index ? false : true
                    }
                  />
                ))}
              </div>
            </div>
            <ShareButtons
              slug={packageData.slug}
              title={packageData.title}
              baseUrl={baseUrl}
              type="package"
            />
          </div>

          <div className="md:pl-13 lg:pl-0 lg:w-1/3">
            <QuickEnquiryForm packageId={packageData._id} />
          </div>
        </div>
      </div>
    </section>
  );
}
