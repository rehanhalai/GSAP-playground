"use client";
import useLenis from "@/utils/Lenis";
import gsap from "gsap";
import { useEffect } from "react";
import SplitText from "gsap/src/SplitText";

export default function Home() {
  useLenis();

  gsap.registerPlugin(SplitText);

  useEffect(() => {
    SplitText.create(".title", {
      type: "chars",
      charsClass: "char", // Optional: Add a class to each character for styling
    });

    gsap.from(".char", {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: "power2.out",
      stagger: 0.03, // Stagger the animation of each character
    });
  }, []);

  return (
    <div className="w-full h-400 bg-black">
      <span className="title inline-block text-9xl p-30 text-white">
        HELLO WORLD
      </span>
    </div>
  );
}
