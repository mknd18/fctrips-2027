import * as React from "react";
import Link from "next/link";

import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { IisScrolled } from "@/types/components";

const components: { title: string; href: string; description: string }[] = [
  {
    title: "Explore Georgia Tour – (Tbilisi, Kazbegi & Batumi)",
    href: "/package/explore-georgia-in-6-days-tbilisi-kazbegi-and-batumi-tour-package",
    description:
      "Explore Georgia in 6 Days – Tbilisi, Kazbegi & Batumi Tour Package",
  },
  {
    title: "Ladakh Adventure (Pangong Lake & Nubra Valley)",
    href: "/package/leh-ladakh-adventure-with-pangong-lake-and-nubra-valley",
    description:
      "Explore Leh, Nubra & Pangong. Cross Khardung La, visit ancient monasteries & camp by lakeside in this thrilling 5 Nights Ladakh adventure.",
  },
  {
    title: "Getaway to Bhutan",
    href: "/package/getaway-to-bhutan-or-free-dochu-la-pass-and-tigers-nest-tour",
    description:
      "Escape to the spiritual kingdom of Bhutan. Enjoy a 6 nights and 7 days holiday featuring Thimphu, Punakha & Paro",
  },
  {
    title: "Vibrant Vietnam",
    href: "/package/vibrant-vietnam-7-nights-of-culture-coast-and-cuisine",
    description:
      "Experience Vietnam’s rich culture, iconic landscapes, and cuisine  on this 7-night tour covering Hanoi, Halong Bay, Da Nang, Hoi An, and Ho Chi Minh City.",
  },
  {
    title: "Ladakh Expedition (Turtuk, Nubra & Pangong)",
    href: "/package/ladakh-expedition-tour-turtuk-nubra-and-pangong",
    description:
      "Embark on a 7-day Himalayan odyssey to Leh Ladakh, exploring the remote village of Turtuk, camping at Pangong Lake. ",
  },
  {
    title: "Thailand - Phuket & Krabi ",
    href: "/package/thailand-phuket-and-krabi-tour-with-island-hopping-beaches-and-nightlife",
    description:
      "Explore the best of Thailand in 6 days! Discover Krabi’s scenic islands, Phuket’s beaches, and vibrant nightlife. Perfect for couples, adventurers, and first-time travelers.",
  },
  // {
  //   title: "Europe Highlights Tour (London - Paris - Rome)",
  //   href: "/package/europ-highlights-tour-london-paris-rome",
  //   description:
  //     "Explore iconic cities, rich history, and cultural landmarks across Europe.",
  // },
  // {
  //   title: "Mediterranean Cruise (Italy - Greece - Turkey)",
  //   href: "/package/mediterranean-cruise-italy-greece-turkey",
  //   description:
  //     "Sail through historic ports, enjoying coastal beauty and ancient ruins.",
  // },
  // {
  //   title: "Icelandic Adventure",
  //   href: "/package/icelandic-adventure",
  //   description:
  //     "Witness geysers, hot springs, glaciers, and the mesmerizing Northern Lights.",
  // },
  // {
  //   title: "Luxury Bali Escape",
  //   href: "/package/luxury-bali-escape",
  //   description:
  //     "Indulge in the finest accommodations and exclusive experiences, such as private villa stays, personalized guided tours, and gourmet dining, all tailored to provide an opulent Balinese retreat.",
  // },
  {
    title: "Andaman Islands Getaway",
    href: "/package/andaman-islands-getaway-port-blair-havelock-and-neil-island",
    description:
      "Discover pristine beaches, clear waters, and rich marine life, perfect for snorkeling and diving enthusiasts.",
  },

  // {
  //   title: "Himalayan Adventure in Himachal Pradesh (Shimla - Manali)",
  //   href: "/package/himalayan-adventure-in-himachal-pradesh-shimla-manali)",
  //   description:
  //     "Enjoy scenic landscapes, trekking, and colonial charm in the hill stations of the Himalayas.",
  // },
  // {
  //   title: "Goa Beach Holiday",
  //   href: "/package/goa-beach-holiday",
  //   description:
  //     "Relax on sun-kissed beaches, enjoy vibrant nightlife, and explore Portuguese heritage in this coastal paradise.",
  // },
];

// Define routes that need white text (hero sections, etc.)
const whiteTextRoutes = [
  "/",
  "/tradefair",
  "world",
  "india",
  "/package",
  "/blog",
  "/gallery",
];

const matchPatternRoutes = [
  "/package/", // covers /package/[slug]
  "/world/",
  "/india/",
  "/tradefair/",
];

export default function DesktopMenu({ isScrolled }: IisScrolled) {
  const pathname = usePathname();

  // Helper: check if pathname matches a pattern
  const isWhiteTextRoute = React.useMemo(() => {
    return (
      whiteTextRoutes.includes(pathname) ||
      matchPatternRoutes.some((route) => pathname.startsWith(route))
    );
  }, [pathname]);

  // Text class
  const textClass =
    isScrolled || !isWhiteTextRoute ? "text-primary-dark" : "text-white";

  return (
    <NavigationMenu className="hidden md:flex">
      <NavigationMenuList className="m-0">
        <NavigationMenuItem>
          <NavigationMenuTrigger className={cn(textClass, "bg-transparent")}>
            Trending
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="list-none m-0 grid gap-3 p-4 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
              <li className="row-span-3">
                <NavigationMenuLink asChild>
                  <div className="flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md">
                    {/* <Icons.logo className="h-6 w-6" /> */}
                    <div className="mb-2 mt-4 text-lg font-medium">
                      Ongoing Trending Travel Packages
                    </div>
                    <p className="text-sm leading-tight text-muted-foreground">
                      Discover breathtaking destinations with luxury beach
                      resorts, adventure tours, cultural escapes, and exclusive
                      deals!
                    </p>
                  </div>
                </NavigationMenuLink>
              </li>
              <ListItem
                href="/package/explore-georgia-in-6-days-tbilisi-kazbegi-and-batumi-tour-package"
                title="Explore Georgia"
                className="mt-0"
              >
                Explore Georgia in 6 Days – Tbilisi, Kazbegi & Batumi Tour
                Package
              </ListItem>
              <ListItem
                href="/package/getaway-to-bhutan-or-free-dochu-la-pass-and-tigers-nest-tour"
                title="Getaway to Bhutan"
                className="mt-0"
              >
                Escape to the spiritual kingdom of Bhutan. Enjoy a 6 nights and
                7 days holiday featuring Thimphu, Punakha & Paro
              </ListItem>
              <ListItem
                href="/package/leh-ladakh-adventure-with-pangong-lake-and-nubra-valley"
                title="Ladakh Adventure"
                className="mt-0"
              >
                Explore Leh, Nubra & Pangong. Cross Khardung La, visit ancient
                monasteries & camp by lakeside in this thrilling 5 Nights Ladakh
                adventure.
              </ListItem>
              {/* <ListItem
                href="/package/canton-fair-2025"
                title="Canton fair 2025"
                className="mt-0"
              >
                Comprehensive international trade event (China Import and Export
                Fair) held in Guangzhou
              </ListItem> */}
              {/* <ListItem
                href="/package/blissful-thai-getaway-tours-package"
                title="Thailand - Phuket and Krabi"
                className="mt-0"
              >
                Experience the best of Krabi and Phuket on this 5-day adventure,
                featuring stunning islands, cultural landmarks, and relaxation.
              </ListItem>
              <ListItem
                href="/package/kashmir-tours-package"
                title="Romantic Escape to Kashmir"
                className="mt-0"
              >
                Kashmir has always been referred to as the paradise on earth for
                its immense natural beauty.
              </ListItem> */}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuTrigger className={cn(textClass, "bg-transparent")}>
            Packages
          </NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="list-none m-0 grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px] ">
              {components.map((component) => (
                <ListItem
                  key={component.title}
                  title={component.title}
                  href={component.href}
                >
                  {component.description}
                </ListItem>
              ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link
              href="/tradefair"
              className={cn(
                textClass,
                navigationMenuTriggerStyle(),
                "bg-transparent",
              )}
            >
              Tradefairs
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link
              href="/gallery"
              className={cn(
                textClass,
                navigationMenuTriggerStyle(),
                "bg-transparent",
              )}
            >
              Gallery
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>

        <NavigationMenuItem>
          <NavigationMenuLink asChild>
            <Link
              href="/contact"
              className={cn(
                textClass,
                navigationMenuTriggerStyle(),
                "bg-transparent",
              )}
            >
              Contact
            </Link>
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

const ListItem = React.forwardRef<
  React.ComponentRef<typeof Link>,
  React.ComponentPropsWithoutRef<typeof Link> & { title: string }
>(({ className, title, children, ...props }, ref) => {
  return (
    <li className="mt-0">
      <NavigationMenuLink asChild>
        <Link
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className,
          )}
          {...props}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
          <p className="line-clamp-2 mt-0 text-xs leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});

ListItem.displayName = "ListItem";
