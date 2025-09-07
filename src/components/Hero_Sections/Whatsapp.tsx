

// import Link from "next/link";
// import Image from "next/image";

// const WhatsAppButton = () => {
//   return (
//     <Link
//       href="https://wa.me/923253086449" // ✅ your WhatsApp number
//       aria-label="Chat on WhatsApp"
//       target="_blank"
//       rel="noopener noreferrer"
//       className="fixed bottom-6  right-6 z-50 group"
//     >
//       <Image
//         src="/whatsapp.jpg" // ✅ your whatsapp icon
//         alt="WhatsApp"
//         width={60}
//         height={60}
//         className="rounded-full     transition transform hover:scale-110"
//       />

//       {/* Tooltip */}
//       <span
//         className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2
//                    rounded bg-green-600 px-2 py-1 text-xs text-white
//                    opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0
//                    transition duration-200 ease-out z-50 whitespace-nowrap shadow"
//       >
//         WhatsApp
//       </span>
//     </Link>
//   );
// };

// export default WhatsAppButton;

import Link from "next/link";
import { FaWhatsapp } from "react-icons/fa";

const WhatsAppButton = () => {
  return (
    <Link
      href="https://wa.me/923253086449" // ✅ your WhatsApp number
      aria-label="Chat on WhatsApp"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 group"
    >
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition transform hover:scale-110">
        <FaWhatsapp size={30} />
      </div>

      {/* Tooltip */}
      <span
        className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2
                   rounded bg-[#25D366] px-2 py-1 text-xs text-white
                   opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0
                   transition duration-200 ease-out z-50 whitespace-nowrap shadow"
      >
        WhatsApp
      </span>
    </Link>
  );
};

export default WhatsAppButton;

