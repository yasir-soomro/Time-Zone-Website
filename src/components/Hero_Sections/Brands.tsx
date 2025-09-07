

import React from 'react'
import { FaArrowRightLong } from "react-icons/fa6";
import Brands_embla from '../embla/Brands_embla';

const Brands = () => {
  return (
    <div>
    
      {/* Responsive grid for cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        <Brands_embla
          Brand_image="/daneil-klein-watches/banner-01.webp"
          Brand_Name="Daniel Klein"
          Arrow={<FaArrowRightLong  size={20} />}
          slug='daniel-klein'
        />
        <Brands_embla
          Brand_image="/santa-polo-watches/banner-02.webp"
          Brand_Name="Santa Barbara P&RC"
          Arrow={<FaArrowRightLong size={20} />}
          slug='santa-barbara-polo'
        />
        <Brands_embla
          Brand_image="/casio-watches/banner-03.webp"
          Brand_Name="Casio"
          Arrow={<FaArrowRightLong  size={20} />}
          slug='casio'
        />
      </div>
      <div className=' w-full bg-black text-white px-4 py-4 flex items-center justify-center'>
        <h1 className='font-medium'>Outstanding Service | Exclusive Pricing | 2 Years International Warranty</h1>
      </div>
    </div>
  )
}

export default Brands