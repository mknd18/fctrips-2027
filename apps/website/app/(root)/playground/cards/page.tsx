import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function CardDesign() {
  return (
    <section className="py-36 px-12">
      <div>
        <h1>Card Design</h1>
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
      </div>
      <div className="mt-6">
        <Button variant="default" size="lg" asChild>
          <Link href="/playground">
            <ArrowLeft size="24" /> Back
          </Link>
        </Button>
      </div>
    </section>
  );
}
