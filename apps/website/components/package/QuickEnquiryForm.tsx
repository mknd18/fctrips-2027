"use client";
import axios from "axios";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format, addDays } from "date-fns";

import {
  enquirySchema,
  IGeoLocation,
  TEnquiryForm,
} from "@/schemas/enquirySchema";
import { submitEnquiry } from "@/app/actions/enquiryAction";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Card Components
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";

// Form Components
import {
  Form,
  FormField,
  FormItem,
  FormControl,
  FormMessage,
} from "@/components/ui/form";
import { IQuickEnquiryFormProps } from "@/types/package";

import { CalendarIcon, Mail, User } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";

const SubmitButton = ({ isSubmitting }: { isSubmitting: boolean }) => (
  <Button type="submit" disabled={isSubmitting} className="w-full">
    {isSubmitting ? "Submitting..." : "Submit Enquiry"}
  </Button>
);

export function QuickEnquiryForm({ packageId }: IQuickEnquiryFormProps) {
  const form = useForm<TEnquiryForm>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      fullname: "",
      email: "",
      phone: "",
      travelDate: undefined,
      packageId: packageId || undefined,
      geoLocation: undefined,
    },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [date, setDate] = useState<Date>();

  // Initialize GeoLocation state
  const [geoLocation, setGeoLocation] = useState<IGeoLocation>({
    loc: undefined,
    country: undefined,
    state: undefined,
    city: undefined,
    postalCode: undefined,
    ip: undefined,
    timezone: undefined,
    allowBrowserGeolocation: false,
    browserCoordinates: undefined,
  });

  // Fetch geoLocation data
  useEffect(() => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        const browserCoordinates: [number, number] = [latitude, longitude];
        setGeoLocation((prev) => ({
          ...prev,
          browserCoordinates,
          allowBrowserGeolocation: true,
        }));

        async function fetchLocationDetails() {
          await axios
            .get(
              `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
            )
            .then((res) => {
              if (res.status === 200) {
                const data = res.data;
                setGeoLocation((prev) => ({
                  ...prev,
                  country: data.address.country,
                  state: data.address.state,
                  city:
                    data.address.city ||
                    data.address.town ||
                    data.address.village,
                  postalCode: data.address.postcode,
                  timezone: data.address.timezone,
                }));
              }
            });
        }

        fetchLocationDetails();
      });
    } else {
      async function fetchUserDetails() {
        await axios.get("https://ipapi.co/json/").then((res) => {
          if (res.status === 200) {
            setGeoLocation((prev) => ({
              ...prev,
              country: res.data.country_name,
              state: res.data.region,
              city: res.data.city,
              postalCode: res.data.postal,
              timezone: res.data.timezone,
              loc: res.data.latitude
                ? `${res.data.latitude},${res.data.longitude}`
                : undefined,
              ip: res.data.ip,
              allowBrowserGeolocation: false,
            }));
          }
        });
      }
      fetchUserDetails();
    }
  }, []);

  const onSubmit = async (data: TEnquiryForm) => {
    setIsSubmitting(true);
    const enrichedData = { ...data, geoLocation, packageId };
    const formData = new FormData();
    // Helper: recursively flatten and append object data
    const appendFormData = (
      formData: FormData,
      data: Record<string, unknown>,
      parentKey = ""
    ) => {
      Object.entries(data).forEach(([key, value]) => {
        const formKey = parentKey ? `${parentKey}.${key}` : key;

        if (value === undefined || value === null) return;

        if (typeof value === "object" && !Array.isArray(value)) {
          appendFormData(formData, value as Record<string, unknown>, formKey);
        } else if (Array.isArray(value)) {
          formData.append(formKey, JSON.stringify(value));
        } else {
          formData.append(formKey, String(value));
        }
      });
    };

    appendFormData(formData, enrichedData);
    formData.append("travelDate", date ? date.toISOString() : "");

    try {
      const response = await submitEnquiry(formData, geoLocation);

      if (response.success) {
        form.reset();
        setFeedback("Enquiry submitted successfully!");
      } else {
        setFeedback(response.message || "Failed to submit enquiry.");
      }
    } catch {
      // console.error("Error submitting enquiry:", error);
      setFeedback("Failed to submit enquiry. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card className="rounded-4xl py-8 px-4 sticky top-10 scroll-mt-24" id="quick-enquiry">
      <CardHeader>
        <CardTitle className="h3">Quick Enquiry</CardTitle>
        <CardDescription>Feel Free to drop us a line below</CardDescription>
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

            {/* Travel Dates */}
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "justify-start text-left font-normal rounded-4xl w-full h-11 mb-4",
                    !date && "text-muted-foreground"
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  fromDate={addDays(new Date(), 1)} // Disable past dates
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>

            {/* travellers Count */}
            {/* <Popover>
              <div>No of travellers</div>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className="justify-start text-left font-normal rounded-4xl w-full h-11 mb-4"
                >
                  <Users /> Adult: 2 || <Baby /> Child: 0
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80">
                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <div className="grid grid-cols-11 items-center justify-between">
                      <Label htmlFor="width" className="col-span-6">
                        Adult
                        <span className="text-muted-foreground text-xs">
                          (Above 12 years):
                        </span>
                      </Label>
                      <div className="col-span-5 flex items-center justify-end gap-1">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => setAdultCount((prev) => prev + 1)}
                        >
                          <Plus />
                        </Button>
                        <Input
                          id="adult"
                          type="number"
                          max={9}
                          min={1}
                          value={adultCount}
                          className="p-2 h-9 w-9 text-center"
                        />
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => setAdultCount((prev) => prev - 1)}
                        >
                          <Minus />
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-11 items-center justify-between">
                      <Label htmlFor="maxWidth" className="col-span-6">
                        Child{" "}
                        <span className="text-muted-foreground text-xs">
                          (below 12 years):
                        </span>
                      </Label>
                      <div className="col-span-5 flex items-center justify-end gap-1">
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => setChildCount((prev) => prev + 1)}
                        >
                          <Plus />
                        </Button>
                        <Input
                          id="adult"
                          type="number"
                          max={9}
                          min={1}
                          value={childCount}
                          className="p-2 h-9 w-9 text-center"
                        />
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => setChildCount((prev) => prev - 1)}
                        >
                          <Minus />
                        </Button>
                      </div>
                    </div>
                    <div className="grid grid-cols-3 items-center gap-4">
                      <Label htmlFor="height">Child Age</Label>
                      <Input
                        id="height"
                        type="number"
                        defaultValue="25px"
                        className="col-span-2 h-8"
                      />
                    </div>
                  </div>
                </div>
              </PopoverContent>
            </Popover> */}
          </CardContent>
          <CardFooter className="mt-8 flex-col">
            <SubmitButton isSubmitting={isSubmitting} />
            {feedback && (
              <p className="text-sm text-muted-foreground">{feedback}</p>
            )}
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
