"use client";
export default function JsonLDSchema({ jsonLD }: { jsonLD: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLD) }}
    />
  );
}
