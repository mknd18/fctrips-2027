"use client";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  //   ShieldCheck,
  //   Star,
} from "lucide-react";
import Image from "next/image";

export default function FullHeightHero() {
  return (
    <section className="relative w-full h-screen min-h-[800px]">
      {/* Full-height background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero.jpg" // Replace with your high-quality image
          alt="Beautiful sunset over Paris"
          fill
          className="object-cover"
          priority
          quality={100}
          placeholder="blur"
          blurDataURL="data:image/png;base64,..."
          sizes="100vw"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 h-full flex flex-col">
        <div className="container px-4 md:px-6 flex-grow flex flex-col justify-center m-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center max-w-full mx-auto"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white">
              <span>Your first choice for travel</span>
              {/* Discover the World with */}
              <br />
              <span className="text-secondary border-b-2 border-secondary">
                FCTRIPS
              </span>
            </h1>
            <p className="mt-6 text-lg md:text-xl text-gray-200 max-w-2xl mx-auto">
              Experience the world&apos;s most breathtaking destinations with
              our exclusive collection of handpicked luxury travel packages.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Button size="lg" className="gap-2">
                  Explore Packages <ArrowRight className="w-5 h-5" />
                </Button>
              </motion.div>
              <motion.div
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="hidden md:block"
              >
                <Button variant="default" size="lg" className="gap-2">
                  Customize Tour <Globe className="w-5 h-5" />
                </Button>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Trust indicators at bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="backdrop-blur-md py-6"
        >
          {/* bg-white/10 backdrop-blur-md py-6 border-t border-white/20 */}
          <div className="container px-4 md:px-6 m-auto">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-white">
              {/* <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Star className="w-5 h-5 text-amber-400 fill-amber-400" />
                  <span>4.9/5 (2,500+ Reviews)</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span>Trusted by 50,000+ Travelers</span>
                </div>
              </div> */}
              {/* <div className="flex items-center gap-2 text-sm">
                <span>Featured in</span>
                <div className="flex gap-4">
                  <Image
                    src="/images/logos/forbes-white.svg"
                    alt="Forbes"
                    width={80}
                    height={32}
                    className="h-6 w-auto opacity-80"
                  />
                  <Image
                    src="/images/logos/nat-geo-white.svg"
                    alt="National Geographic"
                    width={120}
                    height={32}
                    className="h-6 w-auto opacity-80"
                  />
                </div>
              </div> */}
            </div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center text-white">
            <ChevronDown className="w-6 h-6 animate-bounce" />
            <span className="text-sm mt-1">Scroll to explore</span>
          </div>
        </motion.div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-1/4 left-10 w-32 h-32 rounded-full bg-amber-400/20 filter blur-3xl animate-pulse" />
      <div className="absolute bottom-1/3 right-20 w-40 h-40 rounded-full bg-orange-500/15 filter blur-3xl animate-pulse-delay" />
    </section>
  );
}
// import { motion } from "framer-motion";
// import { ArrowRight, Link } from "lucide-react";
// import { Button } from "../ui/button";

// export default function HomeHeroSection() {
//   return (
//     <section className="relative bg-[url('/images/hero.jpg')] bg-cover bg-center bg-no-repeat h-screen text-white flex items-center justify-center px-4 text-center">
//       <div className="bg-black/40 absolute inset-0 z-0" />
//       <motion.div
//         initial={{ opacity: 0, y: 30 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 1 }}
//         className="relative z-10 max-w-4xl"
//       >
//         <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
//           Discover the World with FCTRIPS
//         </h1>
//         <p className="text-lg md:text-xl mb-6">
//           Customized travel packages, luxury escapes, and unforgettable
//           experiences — planned just for you.
//         </p>
//         <Link href="/packages">
//           <Button size="lg" className="text-white">
//             Explore Packages <ArrowRight className="ml-2 h-4 w-4" />
//           </Button>
//         </Link>
//       </motion.div>
//     </section>
//   );
// }
