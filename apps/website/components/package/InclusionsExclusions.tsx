import { IPackageLayoutProps } from "@/types/package";
import { Check, X } from "lucide-react";

export default function InclusionsExclusions({
  packageData,
}: IPackageLayoutProps) {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <h2 className="text-neutral-800 text-center mb-4 max-w-full">
          What&apos;s Included & Excluded
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {packageData.inclusions && (
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-gray-900 mb-4 flex items-center">
                Inclusions
              </h3>
              <ul className="space-y-2 text-sm tracking-wide list-none m-0">
                {packageData.inclusions.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="text-green-500 mt-1 mr-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {packageData.exclusions && (
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className=" text-gray-900 mb-4 flex items-center">
                Exclusions
              </h3>
              <ul className="space-y-2 text-sm tracking-wide list-none m-0">
                {packageData.exclusions.map((item, index) => (
                  <li key={index} className="flex items-start">
                    <X className="text-red-500 mt-1 mr-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
