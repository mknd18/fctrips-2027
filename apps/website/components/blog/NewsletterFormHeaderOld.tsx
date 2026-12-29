"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";

import { Mail } from "lucide-react";

// ✅ Define the validation schema using Zod
const newsletterSchema = z.object({
  email: z.string().email("Invalid email address"),
  location: z.string().optional(),
  ip: z.string().optional(),
});

type NewsletterFormValues = z.infer<typeof newsletterSchema>;
type IBrowserCoordinates = [latitude: number, longitude: number];

export default function NewsletterFormHeader() {
  const [browserCoordinates, setBrowserCoordinates] =
    useState<IBrowserCoordinates | null>(null);

  const [location, setLocation] = useState<string>("Fetching location...");
  const [ip, setIp] = useState<string>("");

  const form = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
    },
  });

  // ✅ Fetch Location
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setBrowserCoordinates([
            position.coords.latitude,
            position.coords.longitude,
          ]);
        },
        async () => {
          try {
            const res = await axios.get("https://ipapi.co/json/");
            setLocation(
              `${res.data.city}, ${res.data.region}, ${res.data.country_name}`
            );
            setIp(res.data.ip);
          } catch {
            setLocation("Unable to fetch location.");
          }
        }
      );
    } else {
      setLocation("Geolocation is not supported.");
    }
  }, []);

  // ✅ Fetch Location and IP Address
  //   useEffect(() => {
  //     async function fetchUserDetails() {
  //       try {
  //         const res = await axios.get("https://ipapi.co/json/");
  //         setLocation(
  //           `${res.data.city}, ${res.data.region}, ${res.data.country_name}`
  //         );
  //         setIp(res.data.ip);
  //       } catch (error) {
  //         console.error("Failed to fetch user details", error);
  //       }
  //     }
  //     fetchUserDetails();
  //   }, []);

  // ✅ Submit Form Data
  const onSubmit = async (data: NewsletterFormValues) => {
    const requestData = { ...data, browserCoordinates, location, ip }; // Add location & IP
    console.log("requestData", requestData);
    // try {
    //   const requestData = { ...data, location, ip }; // Add location & IP
    //   console.log(requestData);

    //   const response = await axios.post(
    //     "http://localhost:4012/api/v1/enquery",
    //     requestData
    //   );
    //   console.log("Response:", response.data);
    //   alert("Enquiry submitted successfully!");
    // } catch (error) {
    //   console.error("Submission failed:", error);
    //   alert("Failed to submit the enquiry. Please try again.");
    // }
  };
  return (
    <div>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {/* Email */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative  w-[clamp(250px,90vw,650px)] m-auto ">
                    <Mail
                      className="absolute left-3 top-3 text-gray-300"
                      size={20}
                    />
                    <Input
                      {...field}
                      placeholder="Your email*"
                      className="pl-10 pr-28 rounded-4xl bg-white"
                    />
                    <Button
                      type="submit"
                      className="rounded-4xl absolute top-0 right-0 h-full"
                    >
                      Subscribe
                    </Button>
                  </div>
                </FormControl>
                <FormMessage className="m" />
              </FormItem>
            )}
          />

          {/* <div className="flex gap-2 justify-center">
              <Input
                type="email"
                placeholder="Your email"
                className="max-w-xs py-5"
              />
              <Button className="whitespace-nowrap">Subscribe</Button>
            </div> */}
        </form>
      </Form>
    </div>
  );
}
