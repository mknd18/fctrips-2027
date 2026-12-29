import config from "@/app.config";
import ContactForm from "@/components/contact/ContactForm";
import { Button } from "@/components/ui/button";
import { Mail, PhoneCall } from "lucide-react";

export default function ContactPage() {
  const { contact, social, brandName } = config.WEBSITE;
  return (
    <main>
      <section className="py-40 px-12 bg-slate-200">
        <div className="grid grid-col-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3 p-4">
            <h1 className="text-4xl font-bold">Contact Us</h1>
            <p className="mt-4 text-lg">
              If you have any questions or feedback, please feel free to reach
              out to us.
            </p>
            <div>
              <div className="list-none mt-4">
                <div>
                  <address className="max-w-[350px]">
                    <strong>Branch Office:</strong> <br />
                    {config.WEBSITE.contact.address}
                  </address>
                </div>
                <div>
                  <ul className="flex gap-2 mx-0 list-none">
                    <li>
                      <Button
                        variant={"gray"}
                        className="hover:bg-blue-900"
                        asChild
                      >
                        <a
                          href={social.facebook}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Visit FCTRIPS on Facebook"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                          </svg>
                        </a>
                      </Button>
                    </li>

                    <li>
                      <Button
                        variant={"gray"}
                        className="hover:bg-pink-600"
                        asChild
                      >
                        <a
                          href={social.instagram}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Visit FCTRIPS on Instagram"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <rect
                              width="20"
                              height="20"
                              x="2"
                              y="2"
                              rx="5"
                              ry="5"
                            />
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                          </svg>
                        </a>
                      </Button>
                    </li>
                    <li>
                      <Button
                        variant={"gray"}
                        className="hover:bg-black"
                        asChild
                      >
                        <a
                          href={social.twitter}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Visit FCTRIPS on X"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 512 512"
                            fill="currentColor"
                            aria-hidden="true"
                          >
                            <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z" />
                          </svg>
                        </a>
                      </Button>
                    </li>
                    {/* <li>
                      <Button variant={"gray"} asChild>
                        <a
                          href={social.linkedin}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                            <rect width="4" height="12" x="2" y="9" />
                            <circle cx="4" cy="4" r="2" />
                          </svg>
                        </a>
                      </Button>
                    </li> */}
                    <li>
                      <Button
                        variant={"gray"}
                        className="hover:bg-red-500"
                        asChild
                      >
                        <a
                          href={social.youtube}
                          target="_blank"
                          rel="noreferrer"
                          aria-label="Visit FCTRIPS on Youtube"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="24"
                            height="24"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                            <path d="m10 15 5-3-5-3z" />
                          </svg>
                        </a>
                      </Button>
                    </li>
                  </ul>
                </div>
              </div>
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
          <div className="lg:col-span-2 p-4">
            <ContactForm />
          </div>
        </div>
      </section>
    </main>
  );
}
