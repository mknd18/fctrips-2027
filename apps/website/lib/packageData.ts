"use server";
import axios from "axios";
import {
  IPackageAPIResponse,
  IPackageListResponse,
  IPackagePaginatedResponse,
  ITradeFairPackage,
  ITradeFairPackageCard,
} from "@/types/package";
import { TRADE_FAIRS_WITHOUT_PAGE } from "@/constants/tradeFairs";
import { hasFairEnded } from "@/lib/tradeFair";
import {
  IBlogApiResponse,
  IBlogCategoryResponse,
  IBlogRecentPostResponse,
} from "@/types/blog";

const API_HOST = process.env.API_HOST;

export const fetchBlogPosts = async (
  page: number = 1,
  limit: number = 3,
  cursor?: string | null
): Promise<IBlogApiResponse> => {
  try {
    const response = await axios.get<IBlogApiResponse>(
      `${API_HOST}/api/v1/blog`,
      {
        params: {
          page,
          limit,
          ...(cursor && { cursor }),
        },
      }
    );
    return response.data;
  } catch (error) {
    // console.error("Error fetching blog posts:", error);
    throw error;
  }
};

export const fetchPackageBySlug = async (
  slug: string
): Promise<IPackageAPIResponse | null> => {
  try {
    const response = await axios.get<IPackageAPIResponse>(
      `${API_HOST}/api/v1/package/slug/${slug}`
    );
    // console.log("response ====>", response.data);

    return response.data;
  } catch {
    //console.error("Error fetching package:", error);
    // if (axios.isAxiosError(error)) {
    //   if ((error as AxiosError).response?.status === 404) return notFound();
    // }
    //throw error;
    return null; // return null so the page can handle notFound(
    // return undefined;
  }
};

export const fetchPackageList = async (): Promise<
  IPackageListResponse["data"]["result"]
> => {
  try {
    const response = await axios.get<IPackageListResponse>(
      `${API_HOST}/api/v1/package/list`
    );
    // console.log("response ====>", response.data);

    return response.data.data.result;
  } catch {
    return [];
  }
};

/**
 * Trade fairs that have not ended, soonest first: the published packages, then
 * the fairs in constants/tradeFairs.ts that have no published package yet.
 */
export const fetchTradeFairPackages = async (): Promise<
  ITradeFairPackageCard[]
> => {
  let published: ITradeFairPackageCard[] = [];
  try {
    const response = await axios.get<IPackagePaginatedResponse>(
      `${API_HOST}/api/v1/package`,
      { params: { category: "tradefair", limit: 50 } }
    );
    published = response.data.data.result
      .filter((pkg): pkg is ITradeFairPackage => Boolean(pkg.tradeFair))
      .map((pkg) => ({ ...pkg, hasPage: true }));
  } catch {
    // Show the fairs that do not come from the API
  }

  const unpublished = TRADE_FAIRS_WITHOUT_PAGE.filter(
    ({ slug, tradeFair }) =>
      !published.some(
        (pkg) =>
          pkg.slug === slug ||
          pkg.tradeFair.fairName.toLowerCase() ===
            tradeFair.fairName.toLowerCase()
      )
  );

  return [...published, ...unpublished]
    .filter((pkg) => !hasFairEnded(pkg.tradeFair))
    .sort((a, b) => a.tradeFair.startsOn.localeCompare(b.tradeFair.startsOn));
};

export const fetchAllCategories = async (): Promise<IBlogCategoryResponse> => {
  try {
    const response = await axios.get<IBlogCategoryResponse>(
      `${API_HOST}/api/v1/category?type=post`
    );
    return response.data;
  } catch (error) {
    // console.error("Error fetching blog categories:", error);
    throw error;
  }
};

export const fetchRecentPost = async (): Promise<IBlogRecentPostResponse> => {
  try {
    const response = await axios.get<IBlogRecentPostResponse>(
      `${API_HOST}/api/v1/blog/recent`
    );
    return response.data;
  } catch (error) {
    // console.error("Error fetching recent blog posts:", error);
    throw error;
  }
};

// export function getPackageData(slug: string): IPackageData {
//   const packages: Record<string, IPackageData> = {
//     "leh-ladakh-fixed-departure-tour-package": {
//       id: "leh-ladakh",
//       title: "Leh Ladakh Fixed Departure Tour",
//       destination: "Ladakh, India",
//       duration: "7 Nights / 8 Days",
//       price: "₹45,999",
//       priceNote: "Starting price per person",
//       slug: "leh-ladakh-tour-package-with-turtuk-and-tso-moriri-lake",
//       shortDescription:
//         "Experience the breathtaking landscapes of Ladakh with our fixed departure tour package covering Leh, Nubra Valley, Pangong Lake and more.",
//       images: [
//         "/images/packages/ladakh-tour.jpg",
//         "/images/packages/ladakh-2.jpg",
//         "/images/packages/ladakh-3.jpg",
//       ],
//       itinerary: [
//         {
//           day: "Day 1",
//           title: "Arrival in Leh",
//           description:
//             "Arrive at Leh Airport where our representative will greet you. Transfer to hotel for acclimatization. Rest of the day at leisure to adjust to the high altitude.",
//           highlights: [
//             "Airport pickup",
//             "Acclimatization day",
//             "Shanti Stupa",
//             "Leh local market visit (optional)",
//           ],
//         },
//         {
//           day: "Day 2",
//           title: "Leh Local Sightseeing",
//           description:
//             "After breakfast, visit Shey Palace, Thiksey Monastery and Hemis Monastery. Evening at leisure to explore Leh market.",
//           highlights: ["Shey Palace", "Thiksey Monastery", "Hemis Monastery"],
//         },
//         {
//           day: "Day 3",
//           title: "Leh - Khardung La - Nubra Valley (145 Kms / 5 - 6 Hrs)",
//           description:
//             "After breakfast, visit Shey Palace, Thiksey Monastery and Hemis Monastery. Evening at leisure to explore Leh market.",
//           highlights: ["Shey Palace", "Thiksey Monastery", "Hemis Monastery"],
//         },
//         {
//           day: "Day 4",
//           title: "Nubra Valley - Turtuk - Nubra",
//           description:
//             "After breakfast, visit Shey Palace, Thiksey Monastery and Hemis Monastery. Evening at leisure to explore Leh market.",
//           highlights: ["Shey Palace", "Thiksey Monastery", "Hemis Monastery"],
//         },
//         {
//           day: "Day 5",
//           title: "Nubra Valley to Pangong Lake (270 kms/7- 8 hrs)",
//           description:
//             "After breakfast, visit Shey Palace, Thiksey Monastery and Hemis Monastery. Evening at leisure to explore Leh market.",
//           highlights: ["Shey Palace", "Thiksey Monastery", "Hemis Monastery"],
//         },
//         {
//           day: "Day 6",
//           title: "Pangong Lake to Tso Moriri Lake",
//           description:
//             "Wake up &amp; post breakfast we will start our journey to another hidden gem of the Leh Ladakh, the Tso Moriri Lake. The Tsomoriri Lake is located at 14,000 ft. near the small village of Korzok. Recently opened to foreigners due to the proximity of the Chinese border, the Changthang is a land of wilderness and magnificent landscapes, Road to Tsomoriri Lake will first drive you along the Pangong lake and later you drive totally on an off-road passing through vast valleys. Overnight stay at Campsite at Tso Moriri.",
//           highlights: ["Tso Moriri Lake"],
//         },
//         {
//           day: "Day 7",
//           title: "Tso Moriri - Tsokar – Tanglang La – Leh (240 kms/8 hrs)",
//           description:
//             "After an early breakfast, we will check out from our camp and visit Korzok village with its houses and its Gompa appearing like a mirage. Later we start to Tsokar, where you can experience the life of Changpa's people who are also known as the Nomadic tribe in the Leh Ladakh region. The life of Changpa's will give you a glimpse of a primitive living that is still very far away from the comfortable life of our mainstream world. Reach Leh by evening. Overnight in Leh.",
//           highlights: ["Korzok village"],
//         },
//         {
//           day: "Day 8",
//           title: "Departure",
//           description:
//             "Wake up and enjoy your breakfast. Transfer to Leh airport, and don't forget to share your awesome pics with us.",
//           highlights: ["Departure from Leh Airport"],
//         },
//       ],
//       inclusions: [
//         "7 Nights accommodation in hotel/camps on a twin or double sharing basis",
//         "Morning Tea daily",
//         "Entire travel by private vehicle for the mentioned itinerary",
//         "A total of 14 meals – 7 Breakfast & 7 Dinner",
//         "All transfers, sightseeing & overland journey by non-air-conditioned private vehicle",
//         "Airport pick up & drop service",
//         "Meet & greet assistance at the airport",
//         "All inner lines and routes permit",
//         "Driver, toll, and parking charges",
//         "Medial kit during the journey",
//       ],
//       exclusions: [
//         "GST 5 %",
//         "All expenses of personal nature like tips, telephone calls, laundry, room services, use of the minibar",
//         "Sightseeing entry tickets for the mentioned itinerary",
//         "Gratitude & porterage",
//         "Vehicle service is not included on leisure days & after finishing the sightseeing tour as per the itinerary",
//         "AirFare or Bus Fare",
//         "Heater charges",
//         "Anything other than mentioned in the itinerary",
//       ],
//       similarPackages: [
//         {
//           id: "ladakh-with-tso-moriri",
//           title: "Ladakh with Tso Moriri Lake",
//           duration: "7 Nights / 8 Days",
//           price: "₹28,999",
//           image: "/images/packages/ladakh-tso-moriri.jpg",
//           link: "/package/leh-ladakh-tour-package-with-turtuk-and-tso-moriri-lake",
//         },
//         {
//           id: "ladakh-bike-tour",
//           title: "Ladakh Bike Tour Adventure",
//           duration: "8 Nights / 9 Days",
//           price: "₹32,999",
//           image: "/images/packages/ladakh-bike.jpg",
//           link: "/package/ladakh-bike-tour-adventure",
//         },
//       ],
//     },
//   };

//   return packages[slug] || packages["leh-ladakh-fixed-departure-tour-package"];
// }
