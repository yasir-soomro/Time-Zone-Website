




// import React from 'react'
// import { FaArrowRightLong } from "react-icons/fa6";
// import Brands_embla from '@/components/embla/Brands_embla';

// const Collections = () => {
//   return (
//     <div className='pt-10 pb-20'>
//         <h1 className='text-center text-3xl font-medium py-10'>Collections</h1>
//       {/* Responsive grid for cards */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
//         <Brands_embla
//           Brand_image="/collections/brand-daneil.webp"
//           Brand_Name="Danie klein"
//           Arrow={<FaArrowRightLong  size={20} />}
//           slug='daneillei'


//         />
//         <Brands_embla
//           Brand_image="/collections/santa-coll.webp"
//           Brand_Name="Santa Barbara P&RC"
//           Arrow={<FaArrowRightLong size={20} />}
//           slug='santa-barbara-polo'
  


//         />
//         <Brands_embla
//           Brand_image="/collections/casio-coll.webp"
//           Brand_Name="Casio"
//           Arrow={<FaArrowRightLong  size={20} />}
//           slug='casio'

//         />
//         <Brands_embla
//           Brand_image="/collections/br-coll.webp"
//           Brand_Name="Bracelets"
//           Arrow={<FaArrowRightLong  size={20} />}
//           slug='bracelets'

//         />
//         <Brands_embla
//           Brand_image="/collections/smart-coll.webp"
//           Brand_Name="Smart Watches"
//           Arrow={<FaArrowRightLong  size={20} />}
//           slug='smart watches'

//         />
//         <Brands_embla
//           Brand_image="/collections/br-coll-m.webp"
//           Brand_Name="Men Bracelets"
//           Arrow={<FaArrowRightLong  size={20} />}
//           slug='men bracelets'

//         />
//         <Brands_embla
//           Brand_image="/collections/men-coll.webp"
//           Brand_Name="Men Casio"
//           Arrow={<FaArrowRightLong  size={20} />}
//           slug='watches'

//         />
//         <Brands_embla
//           Brand_image="/collections/w-coll.webp"
//           Brand_Name="women casio"
//           Arrow={<FaArrowRightLong  size={20} />}
//           slug='women watches'

//         />
//         <Brands_embla
//           Brand_image="/collections/w-s-coll.webp"
//           Brand_Name="Casio"
//           Arrow={<FaArrowRightLong  size={20} />}
//           slug='women santa-barbara'

//         />
//       </div>
    
//     </div>
//   )
// }

// export default Collections


import React from "react";
import { FaArrowRightLong } from "react-icons/fa6";
import Brands_embla from "@/components/embla/Brands_embla";

const Collections = () => {
  return (
    <div className="pt-10 pb-20">
      <h1 className="text-center text-3xl font-medium py-10">Collections</h1>

      {/* Responsive grid for cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {/* Daniel Klein */}
        <Brands_embla
          Brand_image="/collections/brand-daneil.webp"
          Brand_Name="Daniel Klein"
          Arrow={<FaArrowRightLong size={20} />}
          slug="daniel-klein"
        />

        {/* Santa Barbara */}
        <Brands_embla
          Brand_image="/collections/santa-coll.webp"
          Brand_Name="Santa Barbara P&RC"
          Arrow={<FaArrowRightLong size={20} />}
          slug="santa-barbara-polo"
        />

        {/* Casio (all) */}
        <Brands_embla
          Brand_image="/collections/casio-coll.webp"
          Brand_Name="Casio"
          Arrow={<FaArrowRightLong size={20} />}
          slug="casio"
        />

        {/* Bracelets */}
        <Brands_embla
          Brand_image="/collections/br-coll.webp"
          Brand_Name="Bracelets"
          Arrow={<FaArrowRightLong size={20} />}
          slug="bracelets"
        />

        {/* Smart Watches */}
        <Brands_embla
          Brand_image="/collections/smart-coll.webp"
          Brand_Name="Smart Watches"
          Arrow={<FaArrowRightLong size={20} />}
          slug="smart-watches"
        />

        {/* Men Bracelets */}
        <Brands_embla
          Brand_image="/collections/br-coll-m.webp"
          Brand_Name="Men Bracelets"
          Arrow={<FaArrowRightLong size={20} />}
          slug="men-bracelets"
        />

        {/* Casio Men */}
        <Brands_embla
          Brand_image="/collections/men-coll.webp"
          Brand_Name="Men Casio"
          Arrow={<FaArrowRightLong size={20} />}
          slug="watch"
        />

        {/* Casio Women */}
        <Brands_embla
          Brand_image="/collections/w-coll.webp"
          Brand_Name="Women Casio"
          Arrow={<FaArrowRightLong size={20} />}
          slug="women-casio"
        />

        {/* Santa Barbara Women */}
        <Brands_embla
          Brand_image="/collections/w-s-coll.webp"
          Brand_Name="Women Santa Barbara"
          Arrow={<FaArrowRightLong size={20} />}
          slug="women-santa-barbara-polo"
        />
      </div>
    </div>
  );
};

export default Collections;
