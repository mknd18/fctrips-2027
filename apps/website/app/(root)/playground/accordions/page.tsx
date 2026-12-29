import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function Accordions() {
  return (
    <section className="py-36 px-12">
      <div>
        <h1>Accordion Design</h1>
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
