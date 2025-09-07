// "use client"

// import React, { useState } from "react";
// import { IoSearchOutline } from "react-icons/io5";
// import { MdAccountCircle } from "react-icons/md";
// import { CgShoppingBag } from "react-icons/cg";
// import {  RiCloseLine } from "react-icons/ri";


// interface SearchIconsProps {
//   color?: string; // tailwind color class e.g. "text-white" or "text-black"
// }

// const Search_icons: React.FC<SearchIconsProps> = ({ color = "text-white" }) => {
//     const [search , setSearch] = useState(false)
//   return (
//     <>
//     <div className={`flex ${color} text-2xl gap-4 md:gap-4`}>
//         <button
//         onClick={()=> setSearch(!search)}
//         >
//             {search ? <RiCloseLine className="text-white text-3xl"
//              /> 
//              : <IoSearchOutline />}
//         </button>
//         <div className="relative ">
//         {search && (
//             <div className="absolute top-12 right-0   z-40 rounded-lg ">
//                 <input
//                 // ref={inputRef}
//                  type="text" 
//                   placeholder="Search products..."
//                className="w-full bg-white shadow-lg text-black outline-none 
//                        rounded-lg py-3 px-4 text-sm
//                        placeholder-gray-400 placeholder:italic"
                
//                 />
//             </div>
//         )}
//         </div>

//       <MdAccountCircle className="hidden md:block"/>
//       <span className="">
//         <CgShoppingBag />
//       </span>
      
//     </div>
     
//     </>

//   );
// };

// export default Search_icons;


// // {search && (
// //         <div className="hidden">
// //         <Navbar/>
// //         </div>
// //       )}

"use client";

import React, { useState, useEffect, useRef } from "react";
import { IoSearchOutline } from "react-icons/io5";
import { MdAccountCircle } from "react-icons/md";
import { CgShoppingBag } from "react-icons/cg";
import { RiCloseLine } from "react-icons/ri";

interface SearchIconsProps {
  color?: string; // tailwind color class e.g. "text-white" or "text-black"
}

const Search_icons: React.FC<SearchIconsProps> = ({ color = "text-white" }) => {
  const [search, setSearch] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // 👉 Auto-focus input when opened
  useEffect(() => {
    if (search && inputRef.current) {
      inputRef.current.focus();
    }
  }, [search]);

  return (
    <div className={`flex items-center ${color} text-2xl gap-4 md:gap-6 relative`}>
      {/* Search Button */}
      <button onClick={() => setSearch(!search)}>
        {search ? (
          <RiCloseLine className="text-white text-2xl outline-none" />
        ) : (
          <IoSearchOutline 
          className="hover:animate-pulse"
          />
        )}
      </button>

      {/* Search Input */}
      {search && (
        <div className="absolute top-10 right-0 w-72 md:w-80 z-40">
          <input
            ref={inputRef}
            type="text"
            placeholder="Search products..."
            className="w-full bg-white shadow-lg text-black outline-none 
                       rounded-lg py-3 px-4 text-sm
                       placeholder-gray-400 placeholder:italic"
          />
        </div>
      )}

      {/* Account + Cart */}
      <MdAccountCircle className="hidden md:block cursor-pointer" />
      <CgShoppingBag className="cursor-pointer hover:animate-pulse" />
    </div>
  );
};

export default Search_icons;
