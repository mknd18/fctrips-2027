"use client";
// import { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { z } from "zod";
// import axios from "axios";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
// import {
//   Form,
//   FormField,
//   FormItem,
//   FormControl,
//   FormMessage,
// } from "@/components/ui/form";
// import { Calendar, MapPin, Mail, Phone, User } from "lucide-react";

// // ✅ Define the validation schema using Zod
// const enquirySchema = z.object({
//   fullname: z.string().min(3, "Your name must be at least 3 characters"),
//   email: z.string().email("Invalid email address"),
//   phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid Indian phone number"),
//   noOfTravelers: z.object({
//     adult: z.number().min(1, "At least 1 adult required"),
//     child: z.number().min(0),
//     infant: z.number().min(0),
//   }),
//   travelDate: z.string().min(1, "Travel date is required"),
//   message: z.string().optional(),
//   location: z.string().optional(),
//   ip: z.string().optional(),
// });

// type EnquiryFormValues = z.infer<typeof enquirySchema>;

export default function EnquiryForm() {
  //   const [location, setLocation] = useState<string>("");
  //   const [ip, setIp] = useState<string>("");

  //   const form = useForm<EnquiryFormValues>({
  //     resolver: zodResolver(enquirySchema),
  //     defaultValues: {
  //       fullname: "",
  //       email: "",
  //       phone: "",
  //       noOfTravelers: { adult: 1, child: 0, infant: 0 },
  //       travelDate: "",
  //       message: "",
  //       location: "",
  //       ip: "",
  //     },
  //   });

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

  //   // ✅ Submit Form Data
  //   const onSubmit = async (data: EnquiryFormValues) => {
  //     const requestData = { ...data, location, ip }; // Add location & IP
  //     console.log(requestData);
  //     // try {
  //     //   const requestData = { ...data, location, ip }; // Add location & IP
  //     //   console.log(requestData);

  //     //   const response = await axios.post(
  //     //     "http://localhost:4012/api/v1/enquery",
  //     //     requestData
  //     //   );
  //     //   console.log("Response:", response.data);
  //     //   alert("Enquiry submitted successfully!");
  //     // } catch (error) {
  //     //   console.error("Submission failed:", error);
  //     //   alert("Failed to submit the enquiry. Please try again.");
  //     // }
  //   };

  return (
    <div>
      <Card>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>Card Description</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Card Content</p>
        </CardContent>
        <CardFooter>
          <p>Card Footer</p>
        </CardFooter>
      </Card>
    </div>
  );
}

/*

I already made an API based on Node js, express and mongoose (MongoDB for database). I want a model schema for user enquiry and contact us form queries. As of now some important field data is mentioned-below

fullname (required),
email (required),
phone (required)
message (optional),
type (Lead - enquiry from package, Contact- query from contact us from],
package slug,
traveler count (adults, child, infant),
travel date,
req ip,
geolocation data and user city,
status - assign, pending, assigned, working, cancelled, garbage, missed
userid - (employee who working on it)
log - (save enquery log here)
timestamp

Please make a production-grade shema design. User will send enquiry from website package page or contact us page. If user allow geolocation data then its of other wise i want his location data from his ip.
*/
