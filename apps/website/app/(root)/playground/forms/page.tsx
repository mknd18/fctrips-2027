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
import { Calendar, MapPin, Mail, Phone, User } from "lucide-react";

// ✅ Define the validation schema using Zod
const enquirySchema = z.object({
  fullname: z.string().min(3, "Full Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid Indian phone number"),
  noOfTravelers: z.object({
    adult: z.number().min(1, "At least 1 adult required"),
    child: z.number().min(0),
    infant: z.number().min(0),
  }),
  travelDate: z.string().min(1, "Travel date is required"),
  message: z.string().optional(),
  location: z.string().optional(),
  ip: z.string().optional(),
});

type EnquiryFormValues = z.infer<typeof enquirySchema>;

export default function EnquiryForm() {
  const [location, setLocation] = useState<string>("");
  const [ip, setIp] = useState<string>("");

  const form = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullname: "",
      email: "",
      phone: "",
      noOfTravelers: { adult: 1, child: 0, infant: 0 },
      travelDate: "",
      message: "",
      location: "",
      ip: "",
    },
  });

  // ✅ Fetch Location and IP Address
  useEffect(() => {
    async function fetchUserDetails() {
      try {
        const res = await axios.get("https://ipapi.co/json/");
        setLocation(
          `${res.data.city}, ${res.data.region}, ${res.data.country_name}`
        );
        setIp(res.data.ip);
      } catch (error) {
        console.error("Failed to fetch user details", error);
      }
    }
    fetchUserDetails();
  }, []);

  // ✅ Submit Form Data
  const onSubmit = async (data: EnquiryFormValues) => {
    const requestData = { ...data, location, ip }; // Add location & IP
    console.log(requestData);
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
    <section className="py-36 px-12">
      <h1>Form Component</h1>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className="space-y-4 p-6 max-w-md mx-auto border rounded-lg shadow-md bg-white"
        >
          {/* Full Name */}
          <FormField
            control={form.control}
            name="fullname"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <User
                      className="absolute left-3 top-2.5 text-gray-400"
                      size={20}
                    />
                    <Input
                      {...field}
                      placeholder="Full Name"
                      className="pl-10"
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
                      className="absolute left-3 top-2.5 text-gray-400"
                      size={20}
                    />
                    <Input
                      {...field}
                      placeholder="Email Address"
                      className="pl-10"
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Phone Number */}
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <Phone
                      className="absolute left-3 top-2.5 text-gray-400"
                      size={20}
                    />
                    <Input
                      {...field}
                      placeholder="Phone Number"
                      className="pl-10"
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Number of Travelers */}
          <div className="grid grid-cols-3 gap-2">
            <Input
              {...form.register("noOfTravelers.adult", { valueAsNumber: true })}
              type="number"
              placeholder="Adults"
            />
            <Input
              {...form.register("noOfTravelers.child", { valueAsNumber: true })}
              type="number"
              placeholder="Children"
            />
            <Input
              {...form.register("noOfTravelers.infant", {
                valueAsNumber: true,
              })}
              type="number"
              placeholder="Infants"
            />
          </div>

          {/* Travel Date */}
          <FormField
            control={form.control}
            name="travelDate"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <Calendar
                      className="absolute left-3 top-2.5 text-gray-400"
                      size={20}
                    />
                    <Input {...field} type="date" className="pl-10" />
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
                  <textarea
                    {...field}
                    placeholder="Additional Message (Optional)"
                    className="w-full border rounded-md p-2"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Location (Read-only) */}
          <div className="relative">
            <MapPin
              className="absolute left-3 top-2.5 text-gray-400"
              size={20}
            />
            <Input value={location} readOnly className="pl-10 bg-gray-100" />
          </div>

          <Button type="submit" className="w-full">
            Submit Enquiry
          </Button>
        </form>
      </Form>
    </section>
  );
}

// "use client";
// import { Button } from "@/components/ui/button";
// import { ArrowLeft } from "lucide-react";
// import Link from "next/link";
// import NextForm from "next/form";

// import {
//   Card,
//   CardContent,
//   CardDescription,
//   CardFooter,
//   CardHeader,
//   CardTitle,
// } from "@/components/ui/card";

// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// import { z } from "zod";

// import {
//   Form,
//   FormControl,
//   FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Input } from "@/components/ui/input";

// const formSchema = z.object({
//   username: z.string().min(2, {
//     message: "Username must be at least 2 characters.",
//   }),
// });

// export default function FormDesign() {
//   // 1. Define your form.
//   const form = useForm<z.infer<typeof formSchema>>({
//     resolver: zodResolver(formSchema),
//     defaultValues: {
//       username: "",
//     },
//   });

//   // 2. Define a submit handler.
//   function onSubmit(values: z.infer<typeof formSchema>) {
//     // Do something with the form values.
//     // ✅ This will be type-safe and validated.
//     console.log(values);
//   }

//   return (
//     <section className="py-36 px-12">
//       <div>
//         <h1>Form Design</h1>
//       </div>
//       <div>
//         <h2>Form design - 1</h2>
//         <p>Basic from desin with card component</p>
//         <div className="max-w-sm mt-4">
//           <Card>
//             <CardHeader>
//               <CardTitle>Login</CardTitle>
//               <CardDescription>User login forn</CardDescription>
//             </CardHeader>
//             <CardContent>
//               <Form {...form}>
//                 <form
//                   onSubmit={form.handleSubmit(onSubmit)}
//                   className="space-y-8"
//                 >
//                   <FormField
//                     control={form.control}
//                     name="username"
//                     render={({ field }) => (
//                       <FormItem>
//                         <FormLabel>Username</FormLabel>
//                         <FormControl>
//                           <Input placeholder="shadcn" {...field} />
//                         </FormControl>
//                         <FormDescription>
//                           This is your public display name.
//                         </FormDescription>
//                         <FormMessage />
//                       </FormItem>
//                     )}
//                   />
//                   <Button type="submit">Submit</Button>
//                 </form>
//               </Form>
//             </CardContent>
//             <CardFooter>
//               <p>form button</p>
//             </CardFooter>
//           </Card>
//         </div>
//       </div>
//       <div>
//         <NextForm action="/search"></NextForm>
//       </div>
//       <div className="mt-6">
//         <Button variant="default" size="lg" asChild>
//           <Link href="/playground">
//             <ArrowLeft size="24" /> Back
//           </Link>
//         </Button>
//       </div>
//     </section>
//   );
// }
