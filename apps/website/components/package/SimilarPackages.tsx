// import Image from "next/image";
// import Link from "next/link";
// import { IPackageLayoutProps } from "@/types/package";
// import { MoveRight } from "lucide-react";

// export default function SimilarPackages({ packageData }: IPackageLayoutProps) {
//   return (
//     <section className="py-12">
//       <div className="container mx-auto px-4">
//         <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
//           Similar Travel Packages
//         </h2>

//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {packageData.similarPackages.map((pkg) => (
//             <div
//               key={pkg.id}
//               className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
//             >
//               <div className="relative h-48">
//                 <Image
//                   src={pkg.image}
//                   alt={pkg.title}
//                   fill
//                   className="object-cover"
//                   sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//                 />
//               </div>
//               <div className="p-6">
//                 <h3 className="text-xl font-bold text-gray-900 mb-2">
//                   {pkg.title}
//                 </h3>
//                 <div className="flex items-center text-gray-600 text-sm mb-3">
//                   <span>{pkg.duration}</span>
//                 </div>
//                 <div className="text-xl font-bold text-blue-500 mb-4">
//                   {pkg.price}
//                 </div>
//                 <Link
//                   href={pkg.link}
//                   className="inline-flex items-center gap-2 text-blue-500 hover:text-blue-600 font-medium"
//                 >
//                   View Details <MoveRight size={14} />
//                 </Link>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
