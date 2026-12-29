import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function TableDesign() {
  return (
    <section className="py-36 px-12">
      <h1>Table Design</h1>
      <div>
        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Eveniet atque
        libero earum delectus ipsa omnis, quisquam quibusdam eaque.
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
