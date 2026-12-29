import { Card, CardContent } from "@/components/ui/card";
import { Globe, Mail } from "lucide-react";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <main>
      <section className="py-40 px-6 md:px-12">
        <div className="max-w-[50rem] m-auto">
          <Card className="rounded-4xl">
            <CardContent>
              {/* grid div 1 */}
              <div>
                <h1>Privacy Policy</h1>
                <p className="mt-4">
                  At{" "}
                  <b>
                    <span className="link-primary">
                      First Choice Trips (FCTRIPS)
                    </span>
                  </b>
                  , your privacy is of utmost importance to us. We are committed
                  to protecting the personal information you share with us
                  through our website, <Link href="/">fctrips.com</Link>{" "}
                  (“Website”), and ensuring transparency in how we collect, use,
                  and safeguard your data.
                </p>
                <p className="mt-4">
                  This Privacy Policy (“Policy”) explains how we collect, store,
                  use, and disclose your information when you engage with our
                  services. By using our Website and services, you agree to the
                  practices outlined in this Policy. If you do not agree with
                  any part of this Policy, we respectfully request that you
                  discontinue the use of our Website.
                </p>
                <p className="mt-4">
                  For any questions or concerns regarding this policy, please
                  contact our Customer Support at{" "}
                  <a
                    href="mailto:connect@fctrips.com."
                    className="link-primary"
                  >
                    connect@fctrips.com.
                  </a>
                </p>
              </div>

              {/* grid div 3 */}
              <div>
                <div>
                  <h3>1. Information We Collect</h3>
                  <p className="mt-4">
                    We collect the following types of information:
                  </p>
                  <div>
                    <h4 className="mt-4 font-bold">a. Personal Information</h4>
                    <p>
                      When you interact with us (e.g., through inquiries,
                      bookings, or newsletters), we may collect personal data
                      such as:
                    </p>
                    <ul className="list-disc ml-6">
                      <li>Full Name</li>
                      <li>Phone Number</li>
                      <li>Email Address</li>
                      <li>Travel preferences</li>
                      <li>IP address</li>
                      <li>Other details you voluntarily provide</li>
                    </ul>
                  </div>
                  <div>
                    <h4>b. Log Data</h4>
                    <p className="mt-4">
                      We collect information your browser sends during your
                      visit, which may include:
                    </p>
                    <ul>
                      <li>IP address</li>
                      <li>Browser type and version</li>
                      <li>Time and date of your visit</li>
                      <li>Pages viewed</li>
                      <li>Time spent on pages</li>
                      <li>Referring pages or search queries</li>
                    </ul>
                  </div>
                  <div>
                    <h4>c. Cookies and Tracking Technologies</h4>
                    <p className="mt-4">
                      We use cookies to enhance user experience, track website
                      performance, and understand user preferences. Cookies are
                      small data files stored on your device. You may disable
                      cookies through your browser settings, though some
                      features of the site may not function correctly without
                      them.
                    </p>
                  </div>
                </div>
                <div>
                  <h3>2. Use of Collected Information</h3>
                  <p className="mt-4">The information we collect is used to:</p>
                  <ul>
                    <li>Process bookings and inquiries</li>
                    <li>Improve our website and services</li>
                    <li>Communicate with you regarding your trips or offers</li>
                    <li>Customize your experience based on preferences</li>
                    <li>Comply with legal obligations</li>
                  </ul>
                </div>
                <div>
                  <h3>3. Data Sharing and Third Parties</h3>
                  <p className="mt-4">
                    We do not sell or trade your personal information. However,
                    we may share your data with trusted third-party service
                    providers solely for the following purposes:
                  </p>
                  <ul>
                    <li>Facilitating travel-related services</li>
                    <li>Payment processing</li>
                    <li>IT and analytical services</li>
                  </ul>
                  <p className="mt-4">
                    These service providers are bound by confidentiality
                    agreements and are prohibited from using your data for any
                    purpose other than what is necessary to support our
                    services.
                  </p>
                </div>
                <div>
                  <h3>4. Data Security</h3>
                  <p className="mt-4">
                    We use industry-standard practices to protect your personal
                    data from unauthorized access, disclosure, alteration, or
                    destruction. However, no digital transmission or storage
                    method can be guaranteed 100% secure. While we strive to
                    protect your data, we cannot guarantee absolute security.
                  </p>
                </div>
                <div>
                  <h3>5. GDPR Compliance</h3>
                  <p className="mt-4">
                    If you are located in the European Economic Area (EEA), we
                    collect and process your personal data in accordance with
                    the General Data Protection Regulation (GDPR).
                  </p>
                  <ul>
                    <li>
                      You have rights to access, rectify, delete, or restrict
                      processing of your data
                    </li>
                    <li>
                      You can withdraw consent at any time without affecting the
                      lawfulness of processing before withdrawal
                    </li>
                    <li>
                      You have the right to data portability and to lodge a
                      complaint with a supervisory authority
                    </li>
                  </ul>
                  <p className="mt-4">
                    To exercise your rights or contact our Data Protection
                    Officer, please write to us at{" "}
                    <a
                      href="mailto:connect@fctrips.com"
                      className="link-primary"
                    >
                      connect@fctrips.com
                    </a>
                    .
                  </p>
                </div>
                <div>
                  <h3>6. Data Retention Policy</h3>
                  <p className="mt-4">
                    We retain your personal information only for as long as
                    necessary to:
                  </p>
                  <ul>
                    <li>Fulfill the purposes described in this Policy</li>
                    <li>
                      Comply with applicable legal, accounting, or reporting
                      obligations
                    </li>
                    <li>Resolve disputes and enforce our agreements</li>
                  </ul>
                  <p className="mt-4">In general:</p>
                  <ul>
                    <li>Inquiry data is retained for up to 12 months</li>
                    <li>
                      Booking and transaction-related data is retained for up to
                      7 years (as required by financial laws)
                    </li>
                    <li>
                      Marketing-related data is retained until you opt-out or
                      withdraw consent
                    </li>
                  </ul>
                  <p className="mt-4">
                    After the applicable retention period, your data will be
                    securely deleted or anonymized.
                  </p>
                </div>
                <div>
                  <h3>7. User Consent</h3>
                  <p className="mt-4">
                    By using our Website, submitting forms, or providing
                    information, you explicitly consent to:
                  </p>
                  <ul>
                    <li>
                      The collection and use of your personal data as outlined
                      in this Policy
                    </li>
                    <li>
                      Receiving communication (email, SMS, etc.) related to our
                      services
                    </li>
                  </ul>
                  <p className="mt-4">
                    You may revoke your consent at any time by contacting us at{" "}
                    <a href="mailto:onnect@fctrips.com.">
                      connect@fctrips.com.
                    </a>
                  </p>
                </div>
                <div>
                  <h3>8. Opt-Out Options</h3>
                  <p className="mt-4">
                    You have the right to control your data:
                  </p>
                  <ul>
                    <li>
                      <b>Marketing Communication:</b> You can unsubscribe from
                      promotional emails at any time by clicking the
                      “Unsubscribe” link at the bottom of the email or
                      contacting us.
                    </li>
                    <li>
                      <b>Cookies:</b> You can block or delete cookies through
                      your browser settings.
                    </li>
                    <li>
                      <b>Data Access or Deletion:</b> Email us at
                      connect@fctrips.com to request access, correction, or
                      deletion of your personal information.
                    </li>
                  </ul>
                </div>

                <div>
                  <h3>9. Links to Third-Party Websites</h3>
                  <p className="mt-4">
                    Our Website may contain links to external websites not
                    operated by us. We are not responsible for the privacy
                    practices or content of those sites. Please review their
                    policies before sharing any information.
                  </p>
                </div>

                <div>
                  <h3>10. Children’s Privacy</h3>
                  <p className="mt-4">
                    Our services are not intended for individuals under the age
                    of 13. We do not knowingly collect data from children. If
                    you believe a child has submitted personal data, contact us,
                    and we will promptly delete it.
                  </p>
                </div>

                <div>
                  <h3>11. Updates to This Policy</h3>
                  <p className="mt-4">
                    We may update this Privacy Policy from time to time to
                    reflect legal, operational, or technological changes. The
                    latest version will always be posted on this page with the
                    effective date updated.
                  </p>

                  <p className="mt-4">
                    <b>Effective Date:</b> April 2, 2025
                  </p>
                </div>

                <div>
                  <h3>12. Contact Us</h3>
                  <p className="mt-4">
                    If you have any questions or concerns about this Privacy
                    Policy or wish to exercise your rights, contact:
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
