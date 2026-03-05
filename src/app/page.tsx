import HeroSection from "@/components/Hero/Hero";
import NavbarSection from "@/components/navbar/navbar";

export default function Home() {
  return (
    <div className="w-full h-1000 bg-black">
      <NavbarSection />
      <HeroSection />
    </div>
  );
}
