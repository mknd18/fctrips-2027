"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { newsletterSchema, TNewsletterForm } from "@/schemas/newsletterSchema";
import { submitEnquiry } from "@/app/actions/newsletterAction";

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

const SubmitButton = ({ isSubmitting }: { isSubmitting: boolean }) => (
  <Button
    type="submit"
    disabled={isSubmitting}
    className="rounded-4xl absolute top-0 right-0 h-full"
  >
    {isSubmitting ? "Submitting..." : "Subscribe"}
  </Button>
);

export default function NewsletterFormHeader() {
  const form = useForm<TNewsletterForm>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: {
      email: "",
      name: undefined,
    },
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const router = useRouter();

  const onSubmit = async (data: TNewsletterForm) => {
    setIsSubmitting(true);
    const enrichedData = { ...data };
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

    try {
      const response = await submitEnquiry(formData);

      if (response.success) {
        form.reset();
        // setFeedback("You are subscribed successfully!");
        router.push("/newsletter-thank-you");
      } else {
        setFeedback(response.message || "Failed to subcription.");
      }
    } catch {
      // console.error("Error submitting enquiry:", error);
      setFeedback("Failed to subcription. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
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
                    <SubmitButton isSubmitting={isSubmitting} />
                  </div>
                </FormControl>
                {feedback && (
                  <p className="text-sm text-muted-foreground">{feedback}</p>
                )}
                <FormMessage />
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
