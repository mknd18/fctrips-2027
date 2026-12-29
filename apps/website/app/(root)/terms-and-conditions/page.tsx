import { Card, CardContent } from "@/components/ui/card";
import { Globe, Mail } from "lucide-react";

export default function TermsAndConditionsPage() {
  return (
    <main>
      <section className="py-40 px-12">
        <div className="max-w-[50rem] m-auto">
          <Card className="rounded-4xl py-6">
            <CardContent className="py-6">
              {/* grid div 1 */}
              <div>
                <h1 className="mt-6">Terms and Conditions</h1>
                <p className="mt-4">
                  Welcome to First Choice Trips (FCTRIPS). These Terms and
                  Conditions (“Terms”) govern your access to and use of our
                  website, fctrips.com (“Website”), and the services we offer.
                  By using our website or availing our services, you agree to be
                  bound by these Terms. If you do not agree, you must
                  discontinue use of the Website.
                </p>
                <p className="mt-4">
                  For any queries, feel free to contact us at{" "}
                  <a href="mailto:connect@fctrips.com" className="link-primary">
                    connect@fctrips.com.
                  </a>
                </p>
              </div>
              {/* grid div 2 */}
              <div>
                <div>
                  <h3>1. Definitions</h3>
                  <ul>
                    <li>
                      “Company” / “We” / “Us” / “Our” refers to{" "}
                      <b>First Choice Trips (FCTRIPS)</b>, a travel agency
                      operating in India.
                    </li>
                    <li>
                      “Customer” / “You” / “Your” refers to the individual or
                      group booking travel services through our Website.
                    </li>
                    <li>
                      “Services” refers to tour packages, travel booking,
                      itineraries, and related travel services provided by
                      FCTRIPS.
                    </li>
                  </ul>
                </div>
                <div>
                  <h3>2. Booking and Confirmation</h3>
                  <ul>
                    <li>
                      All bookings must be made via our website or through
                      authorized representatives.
                    </li>
                    <li>
                      A booking is considered confirmed only upon receipt of the
                      booking amount and written confirmation from our team.
                    </li>
                    <li>
                      Customers must provide accurate personal information at
                      the time of booking.
                    </li>
                  </ul>
                </div>
                <div>
                  <h3>3. Payments and Pricing</h3>
                  <ul>
                    <li>
                      Prices mentioned are per person and may vary depending on
                      group size, travel dates, or inclusions.
                    </li>
                    <li>
                      Full or partial payment (as applicable) must be made in
                      accordance with the payment terms mentioned at the time of
                      booking.
                    </li>
                    <li>
                      All payments must be made in Indian Rupees (INR) unless
                      otherwise specified.
                    </li>
                    <li>
                      Prices are subject to change without prior notice due to
                      fluctuations in currency, tax changes, or third-party rate
                      adjustments.
                    </li>
                  </ul>
                </div>
                <div>
                  <h3>4. Cancellations and Refunds</h3>
                  <p className="mt-4">
                    Please refer to our Cancellation and Refund Policy for
                    detailed information on:
                  </p>
                  <ul>
                    <li>Cancellation charges based on timing</li>
                    <li>Non-refundable initial booking amount</li>
                    <li>
                      Refunds in case of unforeseen events or force majeure
                    </li>
                  </ul>
                </div>

                <div>
                  <h3>5. Travel Documents and Requirements</h3>
                  <ul>
                    <li>
                      It is the responsibility of the customer to ensure all
                      travel documents (valid ID, passport, visa, permits) are
                      in order before the trip.
                    </li>
                    <li>
                      We are not liable for any issues arising from denied
                      boarding, visa rejection, or invalid documentation.
                    </li>
                  </ul>
                </div>

                <div>
                  <h3>6. Health and Safety</h3>
                  <ul>
                    <li>
                      Travelers are responsible for ensuring they are medically
                      fit to travel.
                    </li>
                    <li>
                      You must comply with health advisories, safety protocols,
                      and local regulations during the trip.
                    </li>
                    <li>
                      We may deny service if a traveler poses a risk to the
                      safety of others.
                    </li>
                  </ul>
                </div>

                <div>
                  <h3>7. Travel Insurance</h3>
                  <ul>
                    <li>
                      We strongly recommend that all travelers purchase travel
                      insurance (including health, baggage, and cancellation
                      coverage) before commencing the trip.
                    </li>
                    <li>
                      FCTRIPS is not liable for loss of baggage, accidents,
                      medical issues, or delays during travel.
                    </li>
                  </ul>
                </div>
                <div>
                  <h3>8. Itinerary and Inclusions</h3>
                  <ul>
                    <li>
                      Itineraries may be subject to change due to weather,
                      government regulations, or other unavoidable
                      circumstances.
                    </li>
                    <li>
                      Inclusions and exclusions will be clearly mentioned in
                      each tour/package. Any optional or additional services
                      will be charged separately.
                    </li>
                    <li>No refunds will be given for unused services.</li>
                  </ul>
                </div>

                <div>
                  <h3>9. Intellectual Property</h3>
                  <ul>
                    <li>
                      All content on the Website including text, graphics,
                      logos, images, videos, and software is the intellectual
                      property of FCTRIPS or its partners.
                    </li>
                    <li>
                      You may not reproduce, modify, distribute, or use any
                      content from the Website without prior written permission.
                    </li>
                  </ul>
                </div>

                <div>
                  <h3>10. User Conduct</h3>
                  <p className="mt-4">
                    By using our Website or services, you agree to:
                  </p>
                  <ul>
                    <li>Provide accurate and current information</li>
                    <li>
                      Not engage in unlawful, fraudulent, or harmful activities
                    </li>
                    <li>
                      Respect the rights of other travelers and service
                      providers
                    </li>
                  </ul>
                  <p className="mt-4">
                    FCTRIPS reserves the right to refuse service to anyone
                    violating these Terms.
                  </p>
                </div>

                <div>
                  <h3>11. Limitation of Liability</h3>
                  <p className="mt-4">FCTRIPS shall not be liable for:</p>
                  <ul>
                    <li>
                      Delays or service failures due to natural disasters,
                      weather, or force majeure
                    </li>
                    <li>
                      Loss, theft, or damage to personal belongings during the
                      trip
                    </li>
                    <li>
                      Any indirect, incidental, or consequential damages
                      resulting from your use of the Website or services.
                    </li>
                  </ul>
                  <p className="mt-4">
                    Our liability is limited to the amount paid by the customer
                    for the specific service booked.
                  </p>
                </div>

                <div>
                  <h3>12. Changes to the Terms</h3>
                  <p className="mt-4">
                    We reserve the right to update or modify these Terms at any
                    time without prior notice. Changes will be effective upon
                    posting on the Website. Continued use of our Website and
                    services constitutes acceptance of the revised Terms.
                  </p>
                </div>

                <div>
                  <h3>13. Governing Law and Jurisdiction</h3>
                  <p className="mt-4">
                    These Terms are governed by and construed in accordance with
                    the laws of India. Any disputes arising shall be subject to
                    the exclusive jurisdiction of the courts located in New
                    Delhi.
                  </p>
                </div>

                <div>
                  <h3>14. Contact Us</h3>
                  <p className="mt-4">
                    If you have any questions about these Terms and Conditions,
                    please contact:
                  </p>
                  <ul className="list-none m-0 mt-4">
                    <li className="flex gap-2">
                      <Mail /> Email: connect@fctrips.com
                    </li>
                    <li className="flex gap-2">
                      <Globe /> Website: fctrips.com
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
