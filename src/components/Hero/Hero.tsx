import Image from "next/image";
import heroIMAGE from "../../../public/MAIN.webp";

import HeroHeading from "./heading";
const HeroSection = () => {
  return (
    <div className="relative w-full h-[95vh] md:h-screen">
      <Image
        src={heroIMAGE}
        alt="Main Hero"
        fill
        className="block w-screen"
        priority
        style={{ objectFit: "cover" }}
      />
      <div className="pointer-events-none absolute left-6 bottom-16 z-1 md:left-10 md:bottom-30">
        <HeroHeading />
      </div>
    </div>
  );
};

export default HeroSection;
