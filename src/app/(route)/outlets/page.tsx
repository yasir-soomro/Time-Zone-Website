



// "use client";
// import Image from "next/image";
// import React from "react";
// import { motion } from "framer-motion";

// interface Ioutlets {
//   image: string;
//   outlets_name: string;
//   location: string;
// }

// const outlets_product: Ioutlets[] = [
//   {
//     image: "/outlets/Dolmen-Mall-Clifton.avif",
//     outlets_name: "Ocean Mall - Clifton",
//     location: "Clifton, Karachi",
//   },
//   {
//     image: "/outlets/Dolmen-Mall-Clifton.avif",
//     outlets_name: "Dolmen Mall - Tariq Road",
//     location: "Tariq Road, Karachi",
//   },
//   {
//     image: "/outlets/Dolmen-Mall-Clifton.avif",
//     outlets_name: "Lucky One Mall",
//     location: "Rashid Minhas Road, Karachi",
//   },
//   {
//     image: "/outlets/Dolmen-Mall-Clifton.avif",
//     outlets_name: "Millennium Mall",
//     location: "Gulshan, Karachi",
//   },
//   {
//     image: "/outlets/Dolmen-Mall-Clifton.avif",
//     outlets_name: "Hyderabad Mall",
//     location: "Hyderabad",
//   },
//   {
//     image: "/outlets/Dolmen-Mall-Clifton.avif",
//     outlets_name: "Centaurus Mall",
//     location: "Islamabad",
//   },
// ];

// const Outlets = () => {
//   return (
//     <div className="w-full ">
//       <div className="max-w-6xl mx-auto px-4">
//         <h1 className="text-center py-10 text-2xl font-medium"> Our Outlets</h1>
//         {/* Grid Layout */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
//           {outlets_product.map((item, idx) => (
//             <div
//               key={idx}
//               className="space-y-2 max-w-sm bg-white rounded-lg px-6  py-4 shadow-md"
//             >
//               {/* Image */}
//               <motion.div
//                 initial={{ opacity: 0, y: 40 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.8, delay: idx * 0.2 }}
//                 className="relative w-full aspect-[16/9] overflow-hidden rounded-lg"
//               >
//                 <Image
//                   src={item.image}
//                   alt={item.outlets_name}
//                   fill
//                   className="object-cover hover:scale-105 transition-transform duration-500"
//                   priority={idx === 0}
//                 />
//               </motion.div>

//               {/* Text */}
//               <h3 className="font-semibold text-lg">{item.outlets_name}</h3>
//               <p className="text-sm text-gray-600">{item.location}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Outlets;

"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

interface Ioutlets {
  image: string;
  outlets_name: string;
  location: string;
}

const outlets_product: Ioutlets[] = [
  {
    image: "/outlets/Dolmen-Mall-Clifton.avif",
    outlets_name: "Dolmen Mall - Clifton",
    location: "Clifton, Karachi",
  },
  {
    image: "/outlets/Ocean-Mall-Clifton.avif",
    outlets_name: "Ocean Mall - Clifton",
    location: "Clifton Do Talwar, Karachi",
  },
  {
    image: "/outlets/Dolmen-Mall-Tariq-Road.avif",
    outlets_name: "Dolmen Mall - Tariq Road",
    location: "Tariq Road, Karachi",
  
  },
  {
    image: "/outlets/LuckyOne-Mall.avif",
    outlets_name: "Lucky One Mall",
    location: "Rashid Minhas Road, Karachi",
  },
  {
    image: "/outlets/Dolmen-Mall-Hyderi.avif",
    outlets_name: "Hyderabad Mall",
    location: "Hyderabad",
  },
  {
    image: "/outlets/Square-One-Mall.avif",
    outlets_name: "Centaurus Mall",
    location: "Islamabad",
  },
];

const Outlets = () => {
  return (
    <div className="w-full">
      <div className="max-w-5xl mx-auto px-4">
        <h1 className="text-center py-10 text-2xl font-medium">Our Outlets</h1>

        {/* ✅ Responsive Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {outlets_product.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: idx * 0.2 }}
              className="bg-white rounded-lg shadow-md overflow-hidden px-8 py-4"
            >
              {/* ✅ Full Responsive Image */}
              <div className="relative w-full aspect-[16/9]">
                <Image
                  src={item.image}
                  alt={item.outlets_name}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                  priority={idx === 0}
                />
              </div>

              {/* Text */}
              <div className="p-4">
                <h3 className="font-semibold text-lg">{item.outlets_name}</h3>
                <p className="text-sm text-gray-600">{item.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Outlets;
