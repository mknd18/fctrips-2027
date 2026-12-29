"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { ScrollArea } from "@/components/ui/scroll-area";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import { IisScrolled } from "@/types/components";

// const packages = [
//   {
//     title: "Explore Georgia Tour – (Tbilisi, Kazbegi & Batumi)",
//     href: "/package/explore-georgia-in-6-days-tbilisi-kazbegi-and-batumi-tour-package",
//     description:
//       "Explore Georgia in 6 Days – Tbilisi, Kazbegi & Batumi Tour Package",
//   },
//   {
//     title: "Ladakh Adventure (Pangong Lake & Nubra Valley)",
//     href: "/package/leh-ladakh-adventure-with-pangong-lake-and-nubra-valley",
//     description:
//       "Explore Leh, Nubra & Pangong. Cross Khardung La, visit ancient monasteries & camp by lakeside in this thrilling 5 Nights Ladakh adventure.",
//   },
//   {
//     title: "Getaway to Bhutan",
//     href: "/package/getaway-to-bhutan-or-free-dochu-la-pass-and-tigers-nest-tour",
//     description:
//       "Escape to the spiritual kingdom of Bhutan. Enjoy a 6 nights and 7 days holiday featuring Thimphu, Punakha & Paro",
//   },
//   {
//     title: "Ladakh Expedition (Turtuk, Nubra & Pangong)",
//     href: "/package/ladakh-expedition-tour-turtuk-nubra-and-pangong",
//     description:
//       "Embark on a 7-day Himalayan odyssey to Leh Ladakh, exploring the remote village of Turtuk, camping at Pangong Lake. ",
//   },
//   // {
//   //   title: "Europe Highlights Tour (London - Paris - Rome)",
//   //   href: "/package/europ-highlights-tour-london-paris-rome",
//   //   description:
//   //     "Explore iconic cities, rich history, and cultural landmarks across Europe.",
//   // },
//   // {
//   //   title: "Mediterranean Cruise (Italy - Greece - Turkey)",
//   //   href: "/package/mediterranean-cruise-italy-greece-turkey",
//   //   description:
//   //     "Sail through historic ports, enjoying coastal beauty and ancient ruins.",
//   // },
//   // {
//   //   title: "Icelandic Adventure",
//   //   href: "/package/icelandic-adventure",
//   //   description:
//   //     "Witness geysers, hot springs, glaciers, and the mesmerizing Northern Lights.",
//   // },
//   // {
//   //   title: "Luxury Bali Escape",
//   //   href: "/package/luxury-bali-escape",
//   //   description:
//   //     "Indulge in the finest accommodations and exclusive experiences, such as private villa stays, personalized guided tours, and gourmet dining, all tailored to provide an opulent Balinese retreat.",
//   // },
//   // {
//   //   title: "Andaman Islands Getaway",
//   //   href: "/package/andaman-islands-getaway",
//   //   description:
//   //     "Discover pristine beaches, clear waters, and rich marine life, perfect for snorkeling and diving enthusiasts.",
//   // },
//   // {
//   //   title: "Himalayan Adventure in Himachal Pradesh (Shimla - Manali)",
//   //   href: "/package/himalayan-adventure-in-himachal-pradesh-shimla-manali)",
//   //   description:
//   //     "Enjoy scenic landscapes, trekking, and colonial charm in the hill stations of the Himalayas.",
//   // },
//   // {
//   //   title: "Goa Beach Holiday",
//   //   href: "/package/goa-beach-holiday",
//   //   description:
//   //     "Relax on sun-kissed beaches, enjoy vibrant nightlife, and explore Portuguese heritage in this coastal paradise.",
//   // },
// ];

const packages: { title: string; href: string; description: string }[] = [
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

const trendingItems = [
  {
    title: "Explore Georgia",
    href: "/package/explore-georgia-in-6-days-tbilisi-kazbegi-and-batumi-tour-package",
    description:
      "Explore Georgia in 6 Days – Tbilisi, Kazbegi & Batumi Tour Package",
  },
  {
    title: "Getaway to Bhutan",
    href: "/package/getaway-to-bhutan-or-free-dochu-la-pass-and-tigers-nest-tour",
    description:
      "Escape to the spiritual kingdom of Bhutan. Enjoy a 6 nights and 7 days holiday featuring Thimphu, Punakha & Paro",
  },
  {
    title: "Ladakh Adventure",
    href: "/package/leh-ladakh-adventure-with-pangong-lake-and-nubra-valley",
    description:
      "Explore Leh, Nubra & Pangong. Cross Khardung La, visit ancient monasteries & camp by lakeside in this thrilling 5 Nights Ladakh adventure.",
  },
  // {
  //   title: "Canton fair 2025",
  //   href: "/package/canton-fair-2025",
  //   description:
  //     "Comprehensive international trade event (China Import and Export Fair) held in Guangzhou",
  // },
  // {
  //   title: "Thailand - Phuket and Krabi",
  //   href: "/package/blissful-thai-getaway-tours-package",
  //   description:
  //     "Experience the best of Krabi and Phuket on this 5-day adventure, featuring stunning islands, cultural landmarks, and relaxation.",
  // },
  // {
  //   title: "Romantic Escape to Kashmir",
  //   href: "/package/kashmir-tours-package",
  //   description:
  //     "Kashmir has always been referred to as the paradise on earth for its immense natural beauty.",
  // },
];
export default function MobileMenu({ isScrolled }: IisScrolled) {
  return (
    <Drawer direction="right">
      <DrawerTrigger asChild>
        <div className="flex items-center gap-2">
          <div
            className={`font-light tracking-widest text-base ${
              isScrolled ? "text-foreground text-xs" : "text-neutral-50"
            }`}
          >
            Menu
          </div>
          <Button
            variant={isScrolled ? "ghost" : "navTab"}
            size="icon"
            className="md:hidden"
            aria-haspopup="dialog"
            aria-expanded="false"
            aria-controls="radix-«R26tb»"
            data-state="closed"
            data-slot="drawer-trigger"
          >
            <Menu width={24} height={24} />
            <VisuallyHidden>Toggle menu</VisuallyHidden>
          </Button>
        </div>
      </DrawerTrigger>
      <DrawerContent className="h-full w-[85%] ml-auto mt-0 rounded-none">
        <DrawerClose asChild>
          <div className="absolute top-2 right-2 z-50">
            <Button
              variant="outline"
              size={"icon"}
              className="mt-0 text-destructive rounded-full"
            >
              <X />
            </Button>
          </div>
        </DrawerClose>
        <ScrollArea className="h-full">
          <div className="space-y-4 p-6">
            <DrawerHeader className="p-0">
              <DrawerTitle className="font-semibold flex flex-col">
                <span className="text-primary-dark w-fit text-xs">
                  First Choice Trips
                </span>
                <span className="bg-gradient-to-r from-primary-dark to-secondary text-transparent bg-clip-text font-extrabold w-fit text-xl tracking-wider">
                  FCTRIPS
                </span>
              </DrawerTitle>
            </DrawerHeader>

            <Accordion type="single" collapsible className="w-full">
              {/* Trending Accordion */}

              <AccordionItem value="trending">
                <AccordionTrigger className="text-left hover:no-underline tracking-wide drop-shadow-md p-2">
                  Trending
                </AccordionTrigger>
                <AccordionContent className="pb-0">
                  {/* <div className="mb-4 rounded-lg bg-muted/50 p-4">
                    <h4 className="text-sm font-medium">
                      Ongoing Trending Travel Packages
                    </h4>
                    <p className="text-xs text-muted-foreground leading-4 mt-0">
                      Discover breathtaking destinations with luxury beach
                      resorts, adventure tours, cultural escapes, and exclusive
                      deals!
                    </p>
                  </div> */}
                  <div className="space-y-2">
                    {trendingItems.map((item) => (
                      <DrawerClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className="block p-2 text-sm hover:bg-accent mb-4 rounded-lg bg-muted/70"
                        >
                          <div className="text-sm font-medium">
                            {item.title}
                          </div>
                          <p className="text-xs text-muted-foreground leading-4 mt-1">
                            {item.description}
                          </p>
                        </Link>
                      </DrawerClose>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Packages Accordion */}
              <AccordionItem value="packages" className="last:border-b ">
                <AccordionTrigger className="text-left hover:no-underline tracking-wide drop-shadow-md p-2">
                  Packages
                </AccordionTrigger>
                <AccordionContent className="pb-0">
                  <div className="space-y-2">
                    {packages.map((item) => (
                      <DrawerClose asChild key={item.href}>
                        <Link
                          href={item.href}
                          className="block p-2 text-sm hover:bg-accent mb-4 rounded-lg bg-muted/70"
                        >
                          <div className="text-sm font-medium">
                            {item.title}
                          </div>
                          <p className="text-xs text-muted-foreground leading-4 mt-1">
                            {item.description}
                          </p>
                        </Link>
                      </DrawerClose>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            {/* Simple Links */}
            <div className="space-y-2 pt-2">
              <DrawerClose asChild>
                <Link
                  href="/tradefair"
                  className="block rounded-md p-2 text-sm font-medium hover:bg-accent"
                >
                  Tradefairs
                </Link>
              </DrawerClose>
              <DrawerClose asChild>
                <Link
                  href="/gallery"
                  className="block rounded-md p-2 text-sm font-medium hover:bg-accent"
                >
                  Gallery
                </Link>
              </DrawerClose>
              <DrawerClose asChild>
                <Link
                  href="/contact"
                  className="block rounded-md p-2 text-sm font-medium hover:bg-accent"
                >
                  Contact
                </Link>
              </DrawerClose>
            </div>

            {/* Send Query Button */}
            <DrawerClose asChild>
              <div className="mt-12 text-center">
                <Button
                  variant="primaryGradient"
                  size="default"
                  className="rounded-4xl mt-4"
                  asChild
                >
                  <Link href="/contact">Send Query</Link>
                </Button>
              </div>
            </DrawerClose>
          </div>
        </ScrollArea>
        {/* <DrawerClose asChild>
          <Button
            variant="outline"
            className="mt-0 rounded-none text-destructive"
          >
            <X /> Close Menu
          </Button>
        </DrawerClose> */}
      </DrawerContent>
    </Drawer>
  );
}

// width: 2rem;
// height: 2rem;
// color: #000;
