import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import type { ITradeFairPackageCard } from "@/types/package";
import { formatFairDates } from "@/lib/tradeFair";
import { formatToIndianNumber } from "@/lib/utils";
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const TradeFairCard = ({ pkg }: { pkg: ITradeFairPackageCard }) => {
  const { tradeFair, price } = pkg;
  const href = pkg.hasPage ? `/package/${pkg.slug}` : `/tradefair#${pkg.slug}`;
  const amount = price?.discountedPrice ?? price?.listPrice;

  return (
    <Card className="h-full rounded-4xl overflow-hidden transition-all hover:shadow-lg pt-0">
      <CardHeader className="p-0">
        {/* The title and Details links lead to the same place */}
        <Link
          href={href}
          className="relative block h-56 w-full"
          tabIndex={-1}
          aria-hidden="true"
        >
          {pkg.featuredImage?.startsWith("/") && (
            <Image
              src={pkg.featuredImage}
              alt={pkg.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
        </Link>
      </CardHeader>
      <CardContent>
        <h3 className="text-xl font-bold mt-0">
          <Link href={href}>{pkg.title}</Link>
        </h3>
        <div className="flex items-center mt-2 text-sm text-gray-600 dark:text-gray-400">
          <MapPin className="w-4 h-4 mr-1" />
          {tradeFair.city}, {tradeFair.country}
        </div>
        <div className="flex items-center mt-1 text-sm text-gray-600 dark:text-gray-400">
          <Calendar className="w-4 h-4 mr-1" />
          {formatFairDates(tradeFair)}
        </div>
        {tradeFair.exhibitorsNote && (
          <div className="flex items-center mt-1 text-sm text-gray-600 dark:text-gray-400">
            <Users className="w-4 h-4 mr-1" />
            {tradeFair.exhibitorsNote}
          </div>
        )}
      </CardContent>
      <CardFooter className="flex justify-between items-center">
        <span className="text-lg font-bold text-primary">
          {amount ? `₹${formatToIndianNumber(amount)}` : "Price on request"}
        </span>
        <Button size="sm" className="gap-1 rounded-4xl" asChild>
          <Link href={href} aria-label={`Details of ${pkg.title} package`}>
            Details <ArrowRight className="w-4 h-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
};

export default TradeFairCard;
