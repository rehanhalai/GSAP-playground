"use client";

import gsap from "gsap";
import { useRef } from "react";
import SplitText from "gsap/src/SplitText";
import { useGSAP } from "@gsap/react";
import useLenis from "@/utils/Lenis";

gsap.registerPlugin(useGSAP, SplitText);

export default function HeroHeading() {
  const titleRef = useRef<HTMLSpanElement | null>(null);
  const subTitleRef = useRef<HTMLSpanElement | null>(null);
  useLenis();

  useGSAP(
    () => {
      if (!titleRef.current) return;

      const split = SplitText.create([titleRef.current, subTitleRef.current], {
        type: "chars",
        charsClass: "char",
        mask: "chars",
      });

      gsap.set([titleRef.current, subTitleRef.current], {
        visibility: "visible",
      });

      const tween = gsap.from(split.chars, {
        yPercent: 120,
        opacity: 0,
        ease: "power3.out",
        stagger: 0.02,
      });

      return () => {
        tween.kill();
        split.revert();
      };
    },
    { dependencies: [] },
  );

  return (
    <div className="flex flex-col">
      <span
        ref={titleRef}
        className="inline-block text-5xl md:text-7xl lg:text-9xl text-white"
        style={{ visibility: "hidden" }}
      >
        AXIS & VOID
      </span>
      <span
        ref={subTitleRef}
        className="inline-block text-3xl md:text-5xl  text-white"
        style={{ visibility: "hidden" }}
      >
        Defining the Interval
      </span>
    </div>
  );
}
