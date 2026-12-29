export const GALLERY_CATEGORIES = [
  "Trade Fairs",
  "Beaches & Islands",
  "City Tours",
  "Group Moments",
] as const;

export type GalleryCategory = (typeof GALLERY_CATEGORIES)[number];

export interface IGalleryItem {
  id: number;
  /** Path under /public or an allowed remote URL */
  src: string;
  alt: string;
  title: string;
  category: GalleryCategory;
  /** Intrinsic pixel size – used to reserve space and avoid layout shift */
  width: number;
  height: number;
}

/**
 * To add an image: drop the file in /public/images/gallery/ and append an entry.
 * width/height only need the correct ratio (actual pixel size is ideal).
 */
export const GALLERY_ITEMS: IGalleryItem[] = [
  { id: 1, src: "/images/gallery/gallery-8.jpeg", alt: "FCTRIPS trade fair delegation posing with a banner outside the exhibition centre", title: "Trade Fair Delegation", category: "Trade Fairs", width: 4032, height: 3024 },
  { id: 2, src: "/images/gallery/gallery-9.jpeg", alt: "Delegates holding a welcome banner outside Dashatou Ferry Terminal at dusk", title: "Arrival at Dashatou Terminal", category: "Trade Fairs", width: 4032, height: 3024 },
  { id: 3, src: "/images/gallery/gallery-1.jpeg", alt: "Large FCTRIPS group with a banner at night under red lanterns", title: "Night Arrival Group Photo", category: "Trade Fairs", width: 4032, height: 3024 },
  { id: 4, src: "/images/gallery/gallery-3.jpeg", alt: "Travellers cheering on a beach with limestone islands and turquoise water", title: "Island Beach Day", category: "Beaches & Islands", width: 4032, height: 2268 },
  { id: 5, src: "/images/gallery/gallery-4.jpeg", alt: "Group in orange life jackets snorkelling in clear blue sea", title: "Snorkelling Adventure", category: "Beaches & Islands", width: 4032, height: 2268 },
  { id: 6, src: "/images/gallery/gallery-6.jpeg", alt: "Travellers seated inside a speedboat during an island-hopping trip", title: "Island Hopping by Speedboat", category: "Beaches & Islands", width: 4032, height: 2268 },
  { id: 7, src: "/images/gallery/gallery-7.jpeg", alt: "Tour group standing at a hilltop viewpoint beside a modern observation building", title: "City Viewpoint", category: "City Tours", width: 4032, height: 3024 },
  { id: 8, src: "/images/gallery/gallery-5.jpeg", alt: "Travellers sitting on steps along a city waterfront at night", title: "Waterfront by Night", category: "City Tours", width: 4032, height: 3024 },
  { id: 9, src: "/images/gallery/gallery-2.jpeg", alt: "Family group sitting together beside an illuminated moon sculpture at night", title: "Evening Stroll", category: "Group Moments", width: 4032, height: 3024 },
  { id: 10, src: "/images/gallery/gallery-10.jpeg", alt: "Travellers enjoying dinner together at a long restaurant table", title: "Group Dinner", category: "Group Moments", width: 3024, height: 4032 },
];
