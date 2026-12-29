"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import axios from "axios";
import config from "@/app.config";
import { submitEnquiry } from "@/app/actions/enquiryAction";
import {
  enquirySchema,
  IGeoLocation,
  TEnquiryForm,
} from "@/schemas/enquirySchema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

import { Mail, User } from "lucide-react";
import { Textarea } from "../ui/textarea";

export default function ContactForm() {
  const [geoLocation, setGeoLocation] = useState<IGeoLocation>({});
  const [feedback, setFeedback] = useState<string | null>(null);

  const form = useForm<TEnquiryForm>({
    resolver: zodResolver(enquirySchema),
    defaultValues: { fullname: "", email: "", phone: "", message: "" },
  });
  const { isSubmitting } = form.formState;

  // A trade fair card links here with ?fair=<name>
  useEffect(() => {
    const fair = new URLSearchParams(window.location.search).get("fair");
    if (fair && !form.getValues("message"))
      form.setValue(
        "message",
        `I am interested in the ${fair.slice(0, 100)} package.`
      );
  }, [form]);

  // Location is a bonus for the sales team. The form works without it.
  useEffect(() => {
    if (!("geolocation" in navigator)) return;

    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        setGeoLocation({
          browserCoordinates: [coords.latitude, coords.longitude],
          allowBrowserGeolocation: true,
        }),
      async () => {
        try {
          const { data } = await axios.get("https://ipapi.co/json/");
          setGeoLocation({
            country: data.country_name,
            state: data.region,
            city: data.city,
            postalCode: data.postal,
            timezone: data.timezone,
            ip: data.ip,
            allowBrowserGeolocation: false,
          });
        } catch {
          // Send the enquiry without a location
        }
      }
    );
  }, []);

  const onSubmit = async ({ fullname, email, phone, message }: TEnquiryForm) => {
    setFeedback(null);
    const formData = new FormData();
    formData.append("fullname", fullname);
    formData.append("email", email);
    formData.append("phone", phone);
    formData.append("message", message ?? "");

    let sent = false;
    try {
      sent = (await submitEnquiry(formData, geoLocation)).success;
    } catch {
      // Reported below
    }

    if (sent) {
      form.reset();
      setFeedback("Thank you. We have received your enquiry.");
    } else {
      setFeedback(
        `Sorry, your enquiry was not sent. Please try again, or email ${config.WEBSITE.contact.email}.`
      );
    }
  };

  return (
    <Card id="contact-form" className="rounded-4xl py-8 px-4 scroll-mt-28">
      <CardHeader>
        <CardTitle className="h3">Get in Touch</CardTitle>
        <CardDescription>You can reach us anytime</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent>
            {/* Full Name */}
            <FormField
              control={form.control}
              name="fullname"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative">
                      <User
                        className="absolute left-3 top-3 text-gray-300"
                        size={20}
                      />
                      <Input
                        {...field}
                        placeholder="Enter your name*"
                        className="pl-10 rounded-4xl"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Email */}
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative">
                      <Mail
                        className="absolute left-3 top-3 text-gray-300"
                        size={20}
                      />
                      <Input
                        {...field}
                        placeholder="Enter your email*"
                        className="pl-10 rounded-4xl"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Phone */}
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        fill="currentColor"
                        viewBox="0 0 448 512"
                        className="absolute left-3 top-3 text-gray-300"
                      >
                        <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7 .9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                      </svg>
                      <Input
                        {...field}
                        placeholder="Enter your whatsApp No.*"
                        className="pl-10 rounded-4xl"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Message */}
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <div className="relative">
                      <Textarea
                        {...field}
                        placeholder="Enter your message"
                        className="rounded-4xl"
                      />
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="mt-8 flex-col gap-3">
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-4xl"
            >
              {isSubmitting ? "Sending..." : "Submit"}
            </Button>
            {feedback && (
              <p role="status" className="text-sm text-muted-foreground">
                {feedback}
              </p>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
