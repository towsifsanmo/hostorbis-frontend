"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { CustomEase } from "gsap/CustomEase";

export default function Preloader() {
  const [isFinished, setIsFinished] = useState(false);

  const preloaderRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const firstLayerRef = useRef<HTMLDivElement>(null);
  const traysWrapperRef = useRef<HTMLDivElement>(null);
  const leftInnerWrapRef = useRef<HTMLDivElement>(null);
  const rightInnerWrapRef = useRef<HTMLDivElement>(null);
  const brandCenterRef = useRef<HTMLDivElement>(null);

  const shape1Ref = useRef<HTMLDivElement>(null);
  const shape2Ref = useRef<HTMLDivElement>(null);
  const shape3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Lock page scroll while preloader is active
    document.body.style.overflow = "hidden";

    // Honor reduced motion preference
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      document.body.style.overflow = "";
      setIsFinished(true);
      return;
    }

    // Register CustomEase plugin
    gsap.registerPlugin(CustomEase);
    CustomEase.create("ease-in-out-quart", "0.77,0,0.175,1");
    CustomEase.create("ease-out-quart", "0.165,0.84,0.44,1");

    const textTrays = [leftInnerWrapRef.current, rightInnerWrapRef.current].filter(
      Boolean
    );
    const clippedShapes = [
      shape1Ref.current,
      shape2Ref.current,
      shape3Ref.current,
    ].filter(Boolean);

    // Initial GSAP setup matching the reference
// Initial GSAP setup
gsap.set(preloaderRef.current, { autoAlpha: 1 });
gsap.set(progressBarRef.current, { scaleX: 0, transformOrigin: "left center" });
gsap.set(traysWrapperRef.current, { x: 0 });
gsap.set(textTrays, { xPercent: -20 });

// Set scale to 0 AND reset opacity to 1 so GSAP can expand it properly later
gsap.set(clippedShapes, { scale: 0, opacity: 1, transformOrigin: "center center" });
gsap.set(brandCenterRef.current, { opacity: 0, y: 30 });

    const loaderTl = gsap.timeline({
      defaults: {
        ease: "ease-in-out-quart",
        duration: 1,
      },
      onComplete: () => {
        document.body.style.overflow = "";
        setIsFinished(true);
      },
    });

    // Animate central brand title entrance
    loaderTl.to(
      brandCenterRef.current,
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "ease-out-quart",
      },
      0.1
    );

    // 100% Behavioral Match to reference timeline:
    // Moving the number trays horizontally and incrementing digits
    loaderTl
      .to(textTrays, { xPercent: 0 }, "0")
      .to(textTrays, { xPercent: 20 }, "1")
      .to(textTrays, { xPercent: 40 }, "2")
      .to(textTrays, { xPercent: 60 }, "3")
      .to(textTrays, { xPercent: 80 }, "4")
      .to(textTrays, { xPercent: 100 }, "5")
      .to(textTrays, { xPercent: 120 }, "6")

      // Counter tray gliding horizontally across the screen
      .to(traysWrapperRef.current, { x: "20vw" }, "2")
      .to(traysWrapperRef.current, { x: "40vw" }, "3")
      .to(traysWrapperRef.current, { x: "60vw" }, "4")
      .to(traysWrapperRef.current, { x: "75vw" }, "5")

      // Top progress bar expanding to 20%, 50%, 100%
      .to(
        progressBarRef.current,
        {
          scaleX: 0.2,
          duration: 0.75,
          transformOrigin: "left",
        },
        "1"
      )
      .to(
        progressBarRef.current,
        {
          scaleX: 0.5,
          duration: 0.75,
          transformOrigin: "left",
        },
        "3"
      )
      .to(
        progressBarRef.current,
        {
          scaleX: 1,
          duration: 0.75,
          transformOrigin: "left",
        },
        "5"
      )

      // Fade out the numbers & brand content
      .to(
        firstLayerRef.current,
        {
          autoAlpha: 0,
        },
        ">0.5"
      )

      // Expanding 3-layer star aperture transition
      .to(
        clippedShapes,
        {
          scale: 8,
          stagger: 0.4,
          duration: 1,
          ease: "ease-in-out-quart",
        },
        ">-0.3"
      )

      // Fade out overall preloader screen to reveal the website
      .to(
        preloaderRef.current,
        {
          autoAlpha: 0,
          duration: 0.5,
          ease: "power4.out",
        },
        ">-0.5"
      );

    // Safety fallback timeout to guarantee website accessibility
    const safetyTimer = setTimeout(() => {
      document.body.style.overflow = "";
      setIsFinished(true);
    }, 9000);

    return () => {
      clearTimeout(safetyTimer);
      loaderTl.kill();
      document.body.style.overflow = "";
    };
  }, []);

  if (isFinished) return null;

  return (
    <div
      ref={preloaderRef}
      aria-hidden="true"
      className="fixed inset-0 z-[999999] pointer-events-auto bg-[#03063A] text-white flex flex-col justify-between overflow-hidden select-none"
    >
      {/* Top Progress Bar */}
      <div
        ref={progressBarRef}
        className="fixed top-0 left-0 w-full h-3 sm:h-5 md:h-6 bg-primary z-50 origin-left"
      />

      {/* First Layer: Header, Brand Center, Sliding Counter Tray */}
      <div
        ref={firstLayerRef}
        className="relative z-10 w-full h-full flex flex-col justify-between p-6 sm:p-8 md:p-12 overflow-hidden"
      >
 

 

        
        <div className="w-full absolute bottom-0 left-0 pb-4 sm:pb-6 md:pb-8 pointer-events-none overflow-hidden">
          <div className="flex items-end justify-start w-full">
            <div
              ref={traysWrapperRef}
              className="inline-flex items-center will-change-transform"
            >
              
              <div
                className="w-[10.5263vw] min-w-[10.5263vw] flex flex-row-reverse leading-none overflow-hidden"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
                }}
              >
                <div
                  ref={leftInnerWrapRef}
                  className="flex flex-row-reverse items-end justify-start will-change-transform"
                >
                  <div className="w-[10.5263vw] min-w-[10.5263vw] font-mono sm:font-sans font-medium text-[16vw] sm:text-[18vw] leading-none text-white text-center flex items-center justify-center">
                    0
                  </div>
                  <div className="w-[10.5263vw] min-w-[10.5263vw] font-mono sm:font-sans font-medium text-[16vw] sm:text-[18vw] leading-none text-white text-center flex items-center justify-center">
                    2
                  </div>
                  <div className="w-[10.5263vw] min-w-[10.5263vw] font-mono sm:font-sans font-medium text-[16vw] sm:text-[18vw] leading-none text-white text-center flex items-center justify-center">
                    5
                  </div>
                  <div className="w-[10.5263vw] min-w-[10.5263vw] font-mono sm:font-sans font-medium text-[16vw] sm:text-[18vw] leading-none text-white text-center flex items-center justify-center">
                    7
                  </div>
                  <div className="w-[10.5263vw] min-w-[10.5263vw] font-mono sm:font-sans font-medium text-[16vw] sm:text-[18vw] leading-none text-white text-center flex items-center justify-center">
                    9
                  </div>
                </div>
              </div>

              {/* Right Tray: digits 0, 7, 9, 7, 9 */}
              <div
                className="w-[10.5263vw] min-w-[10.5263vw] flex flex-row-reverse leading-none overflow-hidden"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
                }}
              >
                <div
                  ref={rightInnerWrapRef}
                  className="flex flex-row-reverse items-end justify-start will-change-transform"
                >
                  <div className="w-[10.5263vw] min-w-[10.5263vw] font-mono sm:font-sans font-medium text-[16vw] sm:text-[18vw] leading-none text-white text-center flex items-center justify-center">
                    0
                  </div>
                  <div className="w-[10.5263vw] min-w-[10.5263vw] font-mono sm:font-sans font-medium text-[16vw] sm:text-[18vw] leading-none text-white text-center flex items-center justify-center">
                    7
                  </div>
                  <div className="w-[10.5263vw] min-w-[10.5263vw] font-mono sm:font-sans font-medium text-[16vw] sm:text-[18vw] leading-none text-white text-center flex items-center justify-center">
                    9
                  </div>
                  <div className="w-[10.5263vw] min-w-[10.5263vw] font-mono sm:font-sans font-medium text-[16vw] sm:text-[18vw] leading-none text-white text-center flex items-center justify-center">
                    7
                  </div>
                  <div className="w-[10.5263vw] min-w-[10.5263vw] font-mono sm:font-sans font-medium text-[16vw] sm:text-[18vw] leading-none text-white text-center flex items-center justify-center">
                    9
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Second Layer: 3-Layer Expanding Geometric Star Aperture Shapes */}
      
<div className="absolute inset-0 pointer-events-none z-20 flex items-center justify-center overflow-hidden">
  <div
    ref={shape1Ref}
    className="absolute inset-0 w-full h-full flex items-center justify-center pointer-events-none will-change-transform scale-0 opacity-0"
  >
    <svg
      viewBox="0 0 344 344"
      fill="none"
      className="w-[100vmax] h-[100vmax] text-primary"
      preserveAspectRatio="xMidYMid slice"
    >
      <path
        d="M-7.51836e-06 172L97.6202 169.159C136.649 168.022 168.022 136.649 169.158 97.6202L172 2.29992e-05L174.841 97.6202C175.978 136.649 207.351 168.022 246.38 169.159L344 172L246.38 174.841C207.351 175.978 175.978 207.351 174.841 246.38L172 344L169.159 246.38C168.022 207.351 136.649 175.978 97.6202 174.842L-7.51836e-06 172Z"
        fill="currentColor"
      />
    </svg>
  </div>
</div>
    </div>
  );
}
