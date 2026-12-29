import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function ButtonDesigns() {
  return (
    <section className="py-36 px-12">
      <div>
        <h1>Button Designs</h1>
        <div>
          <ul>
            <li>
              <Button variant="default">Default</Button>
            </li>
          </ul>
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
