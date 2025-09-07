import React from "react";
import HeroCarousel from "../embla/HeroCarousel";
import New_Arrival from "./New_Arrival";
import Brands from "./Brands";
import Daneil_Brands_Watches from "./Daneil_Brands_Watches";
import Brands_Banner from "./Brands_Banner";
import Santa_Brands_Watches from "./Santa_Brand_Watches";
import Brand_Logo from "./Brand_Logo";
import Casio_Brands_Watches from "./Casio_Brands_Watches";
import Outlets from "@/app/(route)/outlets/page";
import Brand_Logos from "./Brand_Logos";
import Email_Sub from "./Email_Sub";
import WhatsAppButton from "./Whatsapp";
// import Brands from "./Brands";
// import { FiChevronRight } from "react-icons/fi";


const Hero_01 = () => {
  return (
    <div>
      <HeroCarousel />
      <New_Arrival />
      <Brands/>
      <Daneil_Brands_Watches/>
      <Brands_Banner/>
      <Santa_Brands_Watches/>
      <Brand_Logo/>
      <Casio_Brands_Watches/>
        <Outlets/>
        <Brand_Logos/>
        <Email_Sub/>
        <WhatsAppButton/>



    </div>
  );
};

export default Hero_01;
