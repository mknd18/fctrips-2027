import { IPackageData, IPrice } from "@/types/package";
import Image from "next/image";
import { Button } from "../ui/button";
import { IndianRupee, PhoneCall } from "lucide-react";
// import Link from "next/link";
import config from "@/app.config";
import { formatToIndianNumber } from "@/lib/utils";

export default function PackageOverview({
  packageData,
}: {
  packageData: IPackageData;
}) {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="text-[clamp(1.25rem,2.125vw,3rem)] font-bold text-neutral-800 mb-4">
              Package Overview
            </h2>
            <p className="text-neutral-800 tracking-widest mb-8">
              {packageData.content}
            </p>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              <InfoCard
                value={`${packageData.durationNights} Nights`}
                label="Duration"
              />
              {packageData.price?.discountedPrice ? (
                <InfoCard
                  value={`${formatToIndianNumber(
                    packageData.price.discountedPrice
                  )}*`}
                  label="Discounted Price"
                />
              ) : (
                <InfoCard
                  value={`${
                    packageData.price?.listPrice
                      ? formatToIndianNumber(packageData.price.listPrice)
                      : "Not Available"
                  }`}
                  label="Starting Price"
                />
              )}

              <InfoCard value={`4.5`} label="Rating" />
            </div>
            {Boolean(packageData.images?.length) && (
              <ImageGallery images={packageData.images!.slice(0, 3)} />
            )}
          </div>

          {packageData.price && <PriceBox {...packageData.price} />}
        </div>
      </div>
    </section>
  );
}

function InfoCard({ value, label }: { value: string; label: string }) {
  return (
    <div className="bg-gray-50 p-4 rounded-lg">
      <div className="text-primary-400 font-bold text-xl mb-1">{value}</div>
      <div className="text-neutral-900 font-bold text-sm">{label}</div>
    </div>
  );
}

function ImageGallery({ images }: { images: string[] }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
      {images.map((image, index) => (
        <div key={index} className="relative h-40 rounded-lg overflow-hidden">
          <Image
            src={image}
            alt={`Gallery image ${index + 1}`}
            fill
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}

function PriceBox({
  listPrice,
  discountedPrice = undefined,
  currency,
  priceNote = "Starting price per person",
}: IPrice) {
  const { contact, brandName } = config.WEBSITE;
  return (
    <div className="bg-gray-50 p-6 rounded-xl shadow-sm h-fit sticky top-4 text-center">
      <h3 className="text-xl font-bold text-neutral-800 mb-2">Package Price</h3>
      <div className="relative w-fit mx-auto">
        {discountedPrice ? (
          <>
            <div className="absolute right-6">
              <span className="line-through text-neutral-700 text-sm">
                {formatToIndianNumber(listPrice)}
              </span>
            </div>
            <div className="text-[2.5rem] font-bold text-primary-400 pt-2">
              {currency === "INR" && (
                <IndianRupee className="inline-block align-middle" />
              )}
              {formatToIndianNumber(discountedPrice)}*
            </div>
          </>
        ) : (
          <>
            <div className="text-[2.5rem] font-bold text-primary-400">
              {currency === "INR" && (
                <IndianRupee className="inline-block align-middle" />
              )}
              {formatToIndianNumber(listPrice)}*
            </div>
          </>
        )}
      </div>
      <div className="text-neutral-700 text-xs mb-6">{priceNote}</div>

      <div className="flex flex-col gap-2">
        <EnquireButton />
        <WhatsAppButton whatsApp={contact.whatsApp} brandName={brandName} />
        <PhoneButton countryCode={contact.countryCode} phone={contact.phone} />
      </div>
    </div>
  );
}

function EnquireButton() {
  return (
    <Button variant="primary" asChild>
      <a href="#quick-enquiry">Enquire Now</a>
    </Button>
  );
}

function WhatsAppButton({
  whatsApp,
  brandName,
}: {
  whatsApp: string;
  brandName: string;
}) {
  return (
    <Button variant={"ghost"} asChild>
      <a
        target="_blank"
        className="flex items-center text-nowrap"
        rel="noreferrer"
        href={`https://wa.me/${whatsApp}?text=Hi ${brandName}! I have a travel requirement. Please assist me`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          fill="currentColor"
          viewBox="0 0 448 512"
        >
          <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
        </svg>
        Chat on WhatsApp
      </a>
    </Button>
  );
}

function PhoneButton({
  countryCode,
  phone,
}: {
  countryCode: string;
  phone: string;
}) {
  return (
    <Button variant={"ghost"} asChild>
      <a
        href={`tel:${countryCode}${phone}`}
        className="flex items-center text-nowrap"
        rel="noreferrer"
      >
        <PhoneCall /> Call Us Now
      </a>
    </Button>
  );
}
