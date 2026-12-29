import { Building2, CalendarDays, MapPin, Users } from "lucide-react";
import type { ITradeFair } from "@/types/package";
import { formatFairDates } from "@/lib/tradeFair";

export default function TradeFairDetails({
  tradeFair,
}: {
  tradeFair: ITradeFair;
}) {
  const details = [
    { icon: CalendarDays, label: "Dates", value: formatFairDates(tradeFair) },
    {
      icon: MapPin,
      label: "City",
      value: `${tradeFair.city}, ${tradeFair.country}`,
    },
    { icon: Building2, label: "Venue", value: tradeFair.venue },
    { icon: Users, label: "Exhibitors", value: tradeFair.exhibitorsNote },
  ].filter(({ value }) => value);

  return (
    <section
      aria-label={`${tradeFair.fairName} details`}
      className="border-b border-gray-100 bg-gray-50 py-6"
    >
      <dl className="container mx-auto grid grid-cols-1 gap-x-8 gap-y-4 px-4 sm:grid-cols-2 lg:flex lg:justify-between">
        {details.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-start gap-3">
            <Icon
              className="mt-0.5 h-5 w-5 shrink-0 text-secondary"
              aria-hidden="true"
            />
            <div>
              <dt className="text-xs text-gray-500">{label}</dt>
              <dd className="m-0 font-semibold text-gray-900">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </section>
  );
}
