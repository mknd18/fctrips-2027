"use client";

import { useEffect, useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";

interface TableOfContentsProps {
  content: string;
}

export function TableOfContents({ content }: TableOfContentsProps) {
  const [headings, setHeadings] = useState<
    { id: string; text: string; level: number }[]
  >([]);

  useEffect(() => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(content, "text/html");
    const headingElements = Array.from(doc.querySelectorAll("h2, h3"));

    const extractedHeadings = headingElements.map((heading) => ({
      id:
        heading.id ||
        heading.textContent
          ?.toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^\w-]/g, "") ||
        "",
      text: heading.textContent || "",
      level: parseInt(heading.tagName.substring(1)),
    }));

    setHeadings(extractedHeadings);
  }, [content]);

  if (headings.length === 0) return null;

  return (
    <div className="mb-8 p-4 border rounded-lg">
      <h3 className="font-semibold mb-2 mt-0">Table of Contents</h3>
      <ScrollArea className="h-[250px] overflow-hidden">
        <ul className="space-y-2">
          {headings.map((heading) => (
            <li key={heading.id}>
              <Link
                href={`#${heading.id}`}
                className="text-sm hover:text-secondary transition-colors"
              >
                {heading.text}
              </Link>
            </li>
          ))}
        </ul>
      </ScrollArea>
    </div>
  );
}
