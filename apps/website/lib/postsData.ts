"use server";

import axios from "axios";
import {
  IBlogApiResponse,
  IBlogCategoryResponse,
  IBlogPostResponse,
  IBlogRecentPostResponse,
  IBlogRelatedPostResponse,
} from "@/types/blog";
import config from "@/app.config";

const API_HOST = config.API_HOST;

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
    console.error("Error fetching blog posts:", error);
    throw error;
  }
};

export const fetchBlogPostBySlug = async (
  slug: string
): Promise<IBlogPostResponse> => {
  try {
    const response = await axios.get<IBlogPostResponse>(
      `${API_HOST}/api/v1/blog/slug/${slug}`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching blog post:", error);
    throw error;
  }
};

export const fetchAllCategories = async (): Promise<IBlogCategoryResponse> => {
  try {
    const response = await axios.get<IBlogCategoryResponse>(
      `${API_HOST}/api/v1/category?type=post`
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching blog categories:", error);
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
    console.error("Error fetching recent blog posts:", error);
    throw error;
  }
};

export const fetchRelatedPost = async (
  postId: string,
  limit?: number
): Promise<IBlogRelatedPostResponse> => {
  try {
    const response = await axios.get<IBlogRelatedPostResponse>(
      `${API_HOST}/api/v1/blog/related?postId=${postId}&limit=${limit || 3}`,
      {
        headers: { "Content-Type": "application/json" },
      }
    );
    return response.data;
  } catch (error) {
    console.error("Error fetching recent blog posts:", error);
    throw error;
  }
};

// export const incrementViewCount = async (slug: string): Promise<void> => {
//   try {
//     await axios.post(`${API_HOST}/api/v1/blog/${slug}/view`);
//   } catch (error) {
//     console.error('Error incrementing view count:', error);
//   }
// };

// import { IAuthor, IBlogPost } from "@/types/blog";

// const author: IAuthor = {
//   id: "nd18",
//   name: "Mukesh Kumar",
//   role: "Travel Writer & Photographer",
//   bio: "Exploring the world and sharing stories for over a decade. Join me on my adventures!",
//   image: "/images/profile/mukesh.jpeg",
//   posts: 42,
//   social: {
//     twitter: "https://twitter.com",
//     linkedin: "https://www.linkedin.com/in/mukesh-kumar-33a467329/",
//     website: "https://webavtar.com",
//   },
// };

// const allPosts: IBlogPost[] = [
//   {
//     id: "1",
//     slug: "top-10-tradefairs-to-attend-in-2025",
//     title: "Top 10 Trade Fairs to Attend in 2025",
//     excerpt:
//       "Discover the most impactful international trade fairs for business growth this year.",
//     content: `<p>Attending trade fairs is an excellent way to stay updated on industry trends, network with professionals, and discover new business opportunities. Here are the top 10 trade fairs to consider attending in 2025:</p>
// <ol>
// 	<li><h3 id="1.-CES-Consumer-Electronics-Show">1. CES (Consumer Electronics Show)</h3></li>
// 	<li>
// 		<ul>
// 			<li><b>Date:</b> January 7–10, 2025 ￼</li>
// 			<li><b>Location:</b> Las Vegas, USA ￼</li>
// 			<li><b>Focus:</b> AI, IoT, Consumer Electronics ￼</li>
// 			<li><b>Overview:</b> CES is a premier tech event that shapes the future of technology across industries, bringing together innovators, policymakers, and media. </li>
// 		</ul>
// 	</li>
// 	<li><h3 id="2-Mobile-World-Congress-MWC">2.	Mobile World Congress (MWC)</h3></li>
// 	<li>
// 		<ul>
// 			<li><b>Date: </b>February 24–27, 2025 ￼</li>
// 	<li><b>Location:</b> Barcelona, Spain</li>
// 	<li><b>Focus:</b> Connectivity, 5G, Telecom Innovation ￼</li>
// 	<li><b>Overview:</b> MWC is the largest mobile event globally, featuring the latest innovations and leading-edge technology from more than 2,400 exhibitors.  ￼</li>
// 		</ul>
// 	</li>
//   <li>
//     <h3 id="3-Hannover-Messe">3. Hannover Messe</h3>
// </li>
// <li>
//     <ul>
//         <li><b>Date: </b>March 31–April 4, 2025 ￼</li>
// 	<li><b>Location:</b> Hannover, Germany ￼</li>
// 	<li><b>Focus: </b>Manufacturing, Automation, Robotics, Energy Solutions ￼</li>
// 	<li><b>Overview:</b> Hannover Messe is the world&apos;s leading industrial trade show, focusing on manufacturing, automation, robotics, and energy solutions. It’s a pivotal event for professionals in the industrial and tech sectors.  ￼</li>
//     </ul>
// </li>
// <li>
//         <h3 id="4-GITEX-Asia">4.	GITEX Asia</h3>
//     </li>
//     <li>
//         <ul>
//             <li><b>Date:</b> April 23–25, 2025</li>
//             <li><b>Location:</b> Marina Bay Sands Expo & Convention Centre, Singapore ￼</li>
//             <li><b>Focus:</b> AI, Machine Learning, 5G, Smart Cities, Blockchain, Cybersecurity, IoT, Green Technology ￼</li>
//             <li><b>Overview:</b> GITEX Asia brings together businesses, governments, and innovators to present and explore new technologies influencing the future of the digital world.</li>
//         </ul>
//     </li>

//     <li>
//         <h3 id="5-IMEX-Frankfurt">5. IMEX Frankfurt</h3>
//     </li>
//     <li>
//         <ul>
//             <li><b>Date:</b> May 20–22, 2025 ￼</li>
//             <li><b>Location:</b> Messe Frankfurt, Germany ￼</li>
//             <li><b>Focus:</b> Global Business Events, Meeting Planning</li>
//             <li><b>Overview:</b> IMEX Frankfurt is where the global business events industry comes together, offering opportunities to meet and do business with destinations, venues, and suppliers from around the world.  ￼</li>
//         </ul>
//     </li>

//     <li>
//         <h3 id="6-IFA-Berlin">6. IFA Berlin</h3>
//     </li>
//     <li>
//         <ul>
//             <li><b>Date:</b> September 5–9, 2025 ￼</li>
//             <li><b>Location:</b> Berlin, Germany</li>
//             <li><b>Focus:</b> Consumer Electronics, Smart Home, AI ￼</li>
//             <li><b>Overview:</b> IFA is a leading event for consumer electronics, providing insights into the latest smart home and AI-driven technologies.  ￼
//             </li>
//         </ul>
//     </li>

//     <li>
//         <h3 id="7-DMEXCO-Cologne">7. DMEXCO Cologne</h3>
//     </li>
//     <li>
//         <ul>
//             <li><b>Date:</b> September 17–18, 2025</li>
//             <li><b>Location:</b> Messe Cologne, Germany ￼</li>
//             <li><b>Focus:</b> Digital Marketing, Technology ￼</li>
//             <li><b>Overview:</b> DMEXCO is Europe&apos;s leading digital marketing and tech event, bringing together industry experts to share insights and showcase the latest technologies.  ￼</li>
//         </ul>
//     </li>

//     <li>
//         <h3 id="8-GITEX-Global">8.	GITEX Global</h3>
//     </li>
//     <li>
//         <ul>
//             <li><b>Date:</b> October 13–17, 2025 ￼</li>
//             <li><b>Location:</b> Dubai World Trade Centre, UAE ￼</li>
//             <li><b>Focus:</b> AI, Robotics, Smart Cities, Digital Transformation ￼</li>
//             <li><b>Overview:</b> GITEX Global is the leading technology trade show in the Middle East, showcasing innovations in AI, robotics, smart cities, and digital transformation.  ￼</li>
//         </ul>
//     </li>
//     <li>
//         <h3 id="9-Anuga">9. Anuga</h3>
//     </li>
//     <li>
//         <ul>
//             <li><b>Date:</b> October 4–8, 2025 ￼</li>
// 	<li><b>Location:</b> Cologne, Germany</li>
// 	<li><b>Focus:</b> Food and Beverages</li>
// 	<li><b>Overview:</b> Anuga is the world&apos;s largest trade fair for food and beverages, bringing together more than 7,500 exhibitors and over 165,000 visitors.  ￼</li>
//         </ul>
//     </li>
//     <li>
//         <h3 id="10-Medica">10.	Medica</h3>
//     </li>
//     <li>
//         <ul>
//             <li><b>Date:</b> November 17–20, 2025</li>
//             <li><b>Location:</b> Messe Düsseldorf Exhibition Centre, Germany</li>
//             <li><b>Focus:</b> Medical Technology, Healthcare Solutions</li>
//             <li><b>Overview:</b> Medica is the world&apos;s most influential medical trade fair, showcasing advancements in medical technology and healthcare solutions.</li>
//         </ul>
//     </li>
// </ol>`,
//     image: "/images/blogs/trade-fairs-2025.jpg",
//     category: "Business",
//     date: "March 15, 2025",
//     readTime: "5 min read",
//     author: author,
//     blurDataURL: "data:image/png;base64,...",
//   },
//   {
//     id: "2",
//     slug: "essential-tips-for-first-time-exhibition-attendees",
//     title: "Essential Tips for First-Time Exhibition Attendees",
//     excerpt:
//       "Make the most of your first trade show experience with these professional tips.",
//     content: "...",
//     image: "/images/blogs/first-time-attendees.jpg",
//     category: "Guide",
//     date: "February 28, 2025",
//     readTime: "4 min read",
//     author: author,
//     blurDataURL: "data:image/png;base64,...",
//   },
//   {
//     id: "3",
//     slug: "how-to-network-effectively-at-tradefairs",
//     title: "How to Network Effectively at Trade Fairs",
//     excerpt:
//       "Professional networking strategies to maximize your trade fair connections.",
//     content: "...",
//     image: "/images/blogs/trade-fair-networking.jpg",
//     category: "Networking",
//     date: "February 10, 2025",
//     readTime: "6 min read",
//     author: author,
//     blurDataURL: "data:image/png;base64,...",
//   },
//   {
//     id: "4",
//     slug: "top-destinations-2025",
//     title: "Top 10 Travel Destinations for 2025",
//     excerpt: "Discover the most exciting places to visit this year",
//     content: "...",
//     image: "/images/blogs/top-destinations-2025.jpg",
//     category: "Destinations",
//     date: "January 15, 2025",
//     readTime: "6 min read",
//     author: author,
//     blurDataURL: "data:image/png;base64,...",
//   },
// ];

// export async function getAllPosts(): Promise<IBlogPost[]> {
//   return await allPosts;
// }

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
