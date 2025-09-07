


// // components/New_Arrival_.tsx
// import { Iproduct } from "@/lib/products";
// import Image from "next/image";

// const Casio_Brands = ({ image, name, title, price, Button }: Iproduct) => {
//   return (
//     <div className="w-full max-w-[300px] border rounded-xl shadow-xl shadow-green-200 overflow-hidden bg-white px-2">
//       {/* Image wrapper with responsive ratio */}
//       <div className="w-full aspect-[3/4] relative">
//         <Image
//           src={image}
//           alt={name}
//           fill
//           className="object-cover rounded-t-xl"
//           sizes="(max-width: 768px) 80vw, 
//                  (max-width: 1200px) 40vw, 
//                  20vw"
//         />
//       </div>

//       <div className="p-4 space-y-2">
//         <h3 className="xs:text-xs sm:text-sm md:text-md text-black font-medium hover:underline md:text-justify">{title}</h3>
//         <h2 className="text-md font-semibold text-orange-600 ">{name}</h2>
//         <p className="text-blue-950 font-bold">Rs : {price}.00</p>
//         {Button && (
//           <button className="mt-2  py-1 border text-black border-black px-6 hover:border-[2px] bg-white rounded-md shadow-lg">
//             {Button}
//           </button>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Casio_Brands;




        

// components/Casio_Brands.tsx
import { Iproduct } from "@/lib/product";
import Image from "next/image";

const Casio_Brands = ({ image, name, title, price, Button }: Iproduct) => {
  return (
    <div className="w-full max-w-[300px] border rounded-xl shadow-xl shadow-green-200 overflow-hidden bg-white">
      {/* Image wrapper with fixed aspect ratio */}
      <div className="relative w-full aspect-[3/4] bg-white">
        <Image
          src={image}
          alt={name}
          fill
          className="object-contain p-2"
          sizes="(max-width: 768px) 80vw, 
                 (max-width: 1200px) 40vw, 
                 20vw"
        />
      </div>

      {/* Card Content */}
      <div className="p-4 space-y-2">
        <h3 className="text-sm md:text-base text-black font-medium hover:underline">
          {title}
        </h3>
        <h2 className="text-md font-semibold text-orange-600">{name}</h2>
        <p className="text-blue-950 font-bold">Rs : {price}.00</p>
        {Button && (
          <button className="mt-2 py-1 border text-black border-black px-6 hover:border-[2px] bg-white rounded-md shadow-lg">
            {Button}
          </button>
        )}
      </div>
    </div>
  );
};

export default Casio_Brands;
