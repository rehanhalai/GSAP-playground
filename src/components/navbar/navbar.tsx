"use client";

import { useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const navOptions = ["Home", "About US", "Contact US", "Services", "Blog"];

const NavbarSection = () => {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef(null);
  const tl = useRef<gsap.core.Timeline>(null);

  // Initialize the timeline once
  useGSAP(
    () => {
      gsap.set(".menu-link", { y: 20, opacity: 0 });

      gsap.from(".nav-options", {
        opacity: 0,
        y: 10,
        ease: "circ.out",
      });

      tl.current = gsap
        .timeline({ paused: true })
        .to(".menu-overlay", {
          duration: 0.8,
          clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
          ease: "power4.inOut",
        })
        .to(
          ".menu-link",
          {
            y: 0,
            autoAlpha: 1,
            stagger: 0.1,
            duration: 0.4,
            ease: "power2.out",
          },
          "-=0.3",
        );
    },
    { scope: container },
  );

  // Toggle timeline on state change
  useGSAP(() => {
    if (isOpen) {
      tl.current?.play();
    } else {
      tl.current?.reverse();
    }
  }, [isOpen]);

  return (
    <div ref={container} className="absolute w-full z-50">
      <div className="flex items-center flex-row-reverse md:justify-center p-8 max-w-350 mx-auto">
        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8">
          {navOptions.map((opt, i) => (
            <span
              key={i}
              className="nav-options text-white text-sm uppercase tracking-widest cursor-pointer hover:opacity-50 transition-opacity"
            >
              {opt}
            </span>
          ))}
        </div>

        {/* Toggle Button - ALWAYS MOUNTED */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden z-50 text-white uppercase tracking-widest text-xs"
        >
          {isOpen ? "Close" : "Menu"}
        </button>
      </div>

      {/* Mobile Overlay - ALWAYS MOUNTED, Hidden via ClipPath */}
      <div
        className="menu-overlay fixed inset-0 bg-black/90 flex flex-col justify-center px-10 md:hidden"
        style={{ clipPath: "polygon(0 0, 100% 0, 100% 0, 0 0)" }}
      >
        <div className="flex flex-col gap-6">
          {navOptions.map((opt, i) => (
            <span
              key={i}
              className="menu-link text-white text-5xl font-light italic"
            >
              {opt}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NavbarSection;
