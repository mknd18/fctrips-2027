// "use client";
// import { motion } from "framer-motion";
// import { Card, CardContent } from "../ui/card";
// import Image from "next/image";

// export default function FeaturesSection() {
//   return (
//     <div>
//       <motion.div
//         initial={{ opacity: 0, y: 40 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ delay: 0.2, duration: 0.6 }}
//         className="flex flex-wrap gap-8 mt-6"
//       >
//         <Card className="rounded-3xl p-2 max-w-80 bg-white">
//           <CardContent className="p-2 space-y-2 flex items-center gap-4">
//             <div>
//               <Image
//                 src="/images/icons/customized-itineraries.png"
//                 alt="Cutomize Itineraries"
//                 height={120}
//                 width={120}
//               />
//             </div>
//             <div>
//               <h3 className="text-lg text-primary-dark font-bold m-0">
//                 Customized Itineraries
//               </h3>
//               <p className="text-muted-foreground text-sm leading-5 mt-2">
//                 Tailor-made experiences for solo travelers, couples, and groups
//                 — made just for you.
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//         <Card className="rounded-3xl p-2 max-w-80 bg-white">
//           <CardContent className="p-2 space-y-2 flex items-center gap-4">
//             <div>
//               <Image
//                 src="/images/icons/customized-itineraries.png"
//                 alt="Cutomize Itineraries"
//                 height={120}
//                 width={120}
//               />
//             </div>
//             <div>
//               <h3 className="text-lg text-primary-dark font-bold m-0">
//                 Customized Itineraries
//               </h3>
//               <p className="text-muted-foreground text-sm leading-5 mt-2">
//                 Tailor-made experiences for solo travelers, couples, and groups
//                 — made just for you.
//               </p>
//             </div>
//           </CardContent>
//         </Card>
//         {/* <Card className="rounded-4xl">
//           <CardContent className="p-2 space-y-2">
//             <h3 className="text-lg font-semibold">Luxury & Comfort</h3>
//             <p className="text-muted-foreground">
//               From luxury stays to private transfers — your comfort is our
//               priority.
//             </p>
//           </CardContent>
//         </Card>
//         <Card className="rounded-4xl">
//           <CardContent className="p-6 space-y-2">
//             <h3 className="text-lg font-semibold">24/7 Support</h3>
//             <p className="text-muted-foreground">
//               Round-the-clock customer service for stress-free travel.
//             </p>
//           </CardContent>
//         </Card> */}
//       </motion.div>
//     </div>
//   );
// }

"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const features = [
  {
    title: "Tailor-Made Itineraries",
    description:
      "Every trip is designed with your interests in mind—crafted by destination experts who know how to elevate your experience.",
  },
  {
    title: "24/7 On-Trip Assistance",
    description:
      "Whether you're in Bali or Barcelona, our dedicated team is available round-the-clock to support you at every step.",
  },
  {
    title: "Verified Stays & Experiences",
    description:
      "We partner only with handpicked hotels, transport services, and tour guides for a stress-free and premium travel journey.",
  },
  {
    title: "Seamless Booking & Payments",
    description:
      "Enjoy a smooth booking process with transparent pricing, secure payment options, and zero hidden fees.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="relative py-24 text-white">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/bg-features.jpg"
          alt="FCTRIPS feature background"
          layout="fill"
          objectFit="cover"
          priority
          className="brightness-[.45] object-cover"
        />
      </div>

      {/* Glassmorphic Overlay with Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl sm:text-5xl font-bold text-center mb-12"
        >
          Why Travel with FCTRIPS?
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={cn(
                "bg-white/10 backdrop-blur-md p-6 rounded-xl border border-white/20 shadow-xl"
              )}
            >
              <div className="flex items-start gap-4">
                <CheckCircle className="text-green-400 w-10 h-10 mt-1" />
                {/* <Image
                  src="/images/icons/customized-itineraries.png"
                  alt="Cutomize Itineraries"
                  height={60}
                  width={60}
                /> */}
                <div>
                  <h3 className="text-xl font-semibold mb-1 mt-0">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-white/90">{feature.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
