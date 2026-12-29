"use client";
import { useState, useEffect } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import Link from "next/link";

const FooterAccordion = () => {
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1024);
    };

    // Set initial value
    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="lg:col-span-3">
      {isMobile ? (
        // Accordion for mobile screens
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="item-1" className="px-4 border-neutral-50/5">
            <AccordionTrigger className="text-lg font-extrabold tracking-wide drop-shadow-md ">
              Trending
            </AccordionTrigger>
            <AccordionContent>
              <div className="text-sm">
                <div className="footer-list">
                  <div className="font-bold mt-4 mb-2">India</div>
                  <ul className="list-none m-0 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-2">
                    <li>
                      <Link href="/india/goa">Goa</Link>
                    </li>
                    <li>
                      <Link href="/package/andaman-tour-package-coral-country-of-india">
                        Andaman
                      </Link>
                    </li>
                    <li>
                      <Link href="/package/kashmir-tour-package-gateway-to-the-paradise">
                        Kashmir
                      </Link>
                    </li>
                    <li>
                      <Link href="/package/sikkim-gangtok-darjeeling-tour-package">
                        Sikkim-Darjeeling
                      </Link>
                    </li>
                  </ul>
                </div>
                <div className="footer-list">
                  <div className="font-bold mt-4 mb-2">World</div>
                  <ul className="list-none m-0  grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-2">
                    <li>
                      <Link href="/package/canton-fair">
                        Canton Fair
                      </Link>
                    </li>
                    <li>
                      <Link href="/world/dubai">Dubai</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2" className="px-4 border-neutral-50/5">
            <AccordionTrigger className="text-lg font-extrabold tracking-wide drop-shadow-md ">
              Destination
            </AccordionTrigger>
            <AccordionContent>
              <div className="text-sm">
                <div className="lg:block footer-list">
                  <ul className="list-none m-0 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-1 gap-2">
                    <li>
                      {/* <Link href="/world/maldives">Maldives</Link> */}
                      <Link href="/package/explore-georgia-in-6-days-tbilisi-kazbegi-and-batumi-tour-package">
                        Georgia
                      </Link>
                    </li>
                    <li>
                      {/* <Link href="/india/ladakh">Ladakh</Link> */}
                      <Link href="/package/leh-ladakh-adventure-with-pangong-lake-and-nubra-valley">
                        Ladakh
                      </Link>
                    </li>
                    <li>
                      {/* <Link href="/world/dubai">Dubai</Link> */}
                      <Link href="/package/thailand-phuket-and-krabi-tour-with-island-hopping-beaches-and-nightlife">
                        Thailand
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
          <AccordionItem
            value="item-3"
            className="px-4 last:border-b-2 border-neutral-50/5"
          >
            <AccordionTrigger className="text-lg font-extrabold tracking-wide drop-shadow-md ">
              Company
            </AccordionTrigger>
            <AccordionContent>
              <div className="text-sm">
                <div>
                  <ul className="list-none m-0 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-1 gap-2">
                    <li>
                      <Link href="/about">About</Link>
                    </li>
                    <li>
                      <Link href="/contact">Contact</Link>
                    </li>
                    <li>
                      <Link href="/blog">Blog</Link>
                    </li>
                    <li>
                      <Link href="/gallery">Gallery</Link>
                    </li>
                  </ul>
                </div>
                <div>
                  <div className="font-bold mt-4">MICE</div>
                  <ul className="list-none m-0 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-1 gap-2">
                    <li>
                      <Link href="/corporate">Corporate</Link>
                    </li>
                    <li>
                      <Link href="/tradefair">Tradefairs</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      ) : (
        // Column layout for larger screens
        <div className="grid grid-cols-4 gap-4">
          <div className="col-span-2 px-4 border-r-2 border-double border-neutral-50/20">
            <div className="text-lg font-extrabold tracking-wide drop-shadow-md ">
              Trending
            </div>
            <div className="text-sm">
              <div className="footer-list">
                <div className="font-bold mt-4 mb-2">India</div>
                <ul className="list-none m-0 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-2">
                  <li>
                    <Link href="/india/goa">Goa</Link>
                  </li>
                  <li>
                    <Link href="/package/andaman-tour-package-coral-country-of-india">
                      Andaman
                    </Link>
                  </li>
                  <li>
                    <Link href="/package/kashmir-tour-package-gateway-to-the-paradise">
                      Kashmir
                    </Link>
                  </li>
                  <li>
                    <Link href="/package/sikkim-gangtok-darjeeling-tour-package">
                      Sikkim-Darjeeling
                    </Link>
                  </li>
                </ul>
              </div>
              <div className="footer-list">
                <div className="font-bold mt-4 mb-2">World</div>
                <ul className="list-none m-0  grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-2">
                  <li>
                    <Link href="/package/canton-fair">Canton Fair</Link>
                  </li>
                  <li>
                    <Link href="/world/dubai">Dubai</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="px-4">
            <div className="text-lg font-extrabold tracking-wide drop-shadow-md mb-2">
              Destination
            </div>

            <div className="text-sm">
              <div className="lg:block footer-list">
                <ul className="list-none m-0 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-1 gap-2">
                  <li>
                    {/* <Link href="/world/maldives">Maldives</Link> */}
                    <Link href="/package/explore-georgia-in-6-days-tbilisi-kazbegi-and-batumi-tour-package">
                      Georgia
                    </Link>
                  </li>
                  <li>
                    {/* <Link href="/india/ladakh">Ladakh</Link> */}
                    <Link href="/package/leh-ladakh-adventure-with-pangong-lake-and-nubra-valley">
                      Ladakh
                    </Link>
                  </li>
                  <li>
                    {/* <Link href="/world/dubai">Dubai</Link> */}
                    <Link href="/package/thailand-phuket-and-krabi-tour-with-island-hopping-beaches-and-nightlife">
                      Thailand
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <div className="px-4 border-r-2 border-double border-neutral-50/20">
            <div className="text-lg font-extrabold tracking-wide drop-shadow-md mb-2">
              Company
            </div>
            <div className="text-sm">
              <div>
                <ul className="list-none m-0 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-1 gap-2">
                  <li>
                    <Link href="/about">About</Link>
                  </li>
                  <li>
                    <Link href="/contact">Contact</Link>
                  </li>
                  <li>
                    <Link href="/blog">Blog</Link>
                  </li>
                  <li>
                    <Link href="/gallery">Gallery</Link>
                  </li>
                </ul>
              </div>
              <div>
                <div className="font-bold mt-4">MICE</div>
                <ul className="list-none m-0 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-1 gap-2">
                  <li>
                    <Link href="/corporate">Corporate</Link>
                  </li>
                  <li>
                    <Link href="/tradefair">Tradefairs</Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FooterAccordion;

// .footer-heading {
//     @apply flex justify-between py-6 px-0 text-lg font-semibold cursor-pointer lg:cursor-default tracking-wide drop-shadow-md;
//   }

// .footer-cell {
//     @apply lg:border-none lg:p-0;
//   }

//   .footer-cell:last-child ul.footer-list {
//     @apply leading-8;
//   }
