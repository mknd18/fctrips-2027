import config from "@/app.config";
import { Button } from "@/components/ui/button";
import { Mail, PhoneCall } from "lucide-react";
import Image from "next/image";

export default function CancellationPolicyPage() {
  const { contact, brandName } = config.WEBSITE;
  return (
    <main>
      <section className="py-40 px-12">
        <div className="grid grid-col-1 lg:grid-cols-5 gap-4">
          {/* grid div 1 */}
          <div className="lg:col-span-3 lg:order-1">
            <h1>Cancellation and Refund Policy</h1>
            <p>
              At First Choice Trips (FCTRIPS PVT LTD), we understand that plans
              can change unexpectedly. Our cancellation and refund policy is
              designed to be fair while ensuring that we can continue providing
              the best services to our travelers.
            </p>
          </div>

          {/* grid div 2 */}
          <div className="lg:col-span-2 lg:row-span-2 lg:order-2 flex lg:flex-col gap-4 items-center">
            <div>
              <Image
                src={"/images/cancellation-policy-1.jpg"}
                alt="Cancellation Policy"
                width={285}
                height={285}
              />
            </div>
            <div>
              <Image
                src={"/images/cancellation-policy-2.jpg"}
                alt="Cancellation Policy"
                width={285}
                height={285}
              />
            </div>
            <div>
              <Image
                src={"/images/cancellation-policy-3.jpg"}
                alt="Cancellation Policy"
                width={285}
                height={285}
              />
            </div>
          </div>

          {/* grid div 3 */}
          <div className="lg:col-span-3 lg:order-3">
            <div>
              <h3>1. Booking Amount</h3>
              <ul>
                <li>
                  <p>
                    The initial booking amount is non-refundable under any
                    circumstances.
                  </p>
                </li>
              </ul>
            </div>
            <div>
              <h3>2. Cancellation Charges</h3>
              <p className="mt-4">
                If you need to cancel your trip, the following charges will
                apply:
              </p>
              <ul>
                <li>
                  <p>
                    30 days or more before the trip start date – 50% of the
                    total trip cost will be deducted as a cancellation fee.
                  </p>
                </li>
                <li>
                  <p>
                    15 to 30 days before the trip start date – 75% of the total
                    trip cost will be deducted as a cancellation fee.
                  </p>
                </li>
                <li>
                  <p>
                    Within 0 to 15 days of the trip start date – 100% of the
                    total trip cost will be deducted as a cancellation fee (no
                    refund).
                  </p>
                </li>
              </ul>
            </div>
            <div>
              <h3>3. Cancellations Due to Unforeseen Circumstances</h3>
              <ul>
                <li>
                  <p>
                    In cases of unforeseen situations such as extreme weather
                    conditions, natural disasters, government restrictions, or
                    political disturbances, certain activities may be canceled
                    for safety reasons.
                  </p>
                </li>
                <li>
                  <p>
                    If such an event occurs, we will make every effort to
                    provide an alternative experience. However, no refunds will
                    be issued for canceled activities or trips due to these
                    external factors.
                  </p>
                </li>
              </ul>
            </div>
            <div>
              <h3>4. Refund Process</h3>
              <ul>
                <li>
                  <p>
                    Approved refunds (if applicable) will be processed within
                    7-10 business days from the date of cancellation.
                  </p>
                </li>
                <li>
                  <p>
                    Refunds will be issued to the original payment method used
                    during booking.
                  </p>
                </li>
              </ul>
            </div>
            <div>
              <h3>5. Important Notes</h3>
              <ul>
                <li>
                  <p>
                    Any change in travel dates or rescheduling is subject to
                    availability and additional charges.
                  </p>
                </li>
                <li>
                  <p>
                    The cancellation policy applies to all bookings, including
                    group tours and customized trips.
                  </p>
                </li>
              </ul>
            </div>
            <div>
              <p>
                For any cancellation requests or further assistance, please
                contact our customer support team at
              </p>
              <ul className="lg:block list-none m-0 mt-4 leading-8">
                <li>
                  <Button variant={"ghost"} asChild>
                    <a
                      target="_blank"
                      href={`mailto:${contact.email}`}
                      className="flex items-center text-nowrap p-0 link-primary"
                      rel="noreferrer"
                    >
                      <Mail />
                      {contact.email}
                    </a>
                  </Button>
                </li>
                <li>
                  <Button variant={"ghost"} asChild>
                    <a
                      target="_blank"
                      className="flex items-center text-nowrap  p-0 link-primary"
                      rel="noreferrer"
                      href={`https://wa.me/${contact.whatsApp}?text=Hi ${brandName}! I have a travel requirement. Please assist me`}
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
                      Connect over whatsapp
                    </a>
                  </Button>
                </li>
                <li>
                  <Button variant={"ghost"} asChild>
                    <a
                      href={`tel:${contact.countryCode}${contact.phone}`}
                      className="flex items-center text-nowrap p-0 link-primary"
                      rel="noreferrer"
                    >
                      <PhoneCall />
                      {contact.countryCode} {contact.phone}
                    </a>
                  </Button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
