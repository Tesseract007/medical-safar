"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

interface Image {
  src: string;
  alt?: string;
}

interface ZoomParallaxProps {
  /** Array of images to be displayed in the parallax effect max 7 images */
  images: Image[];
}

export function ZoomParallax({ images }: ZoomParallaxProps) {
  const container = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"],
  });

  const scale4 = useTransform(scrollYProgress, [0.15, 1], [1, 4]);
  const scale5 = useTransform(scrollYProgress, [0.15, 1], [1, 5]);
  const scale6 = useTransform(scrollYProgress, [0.15, 1], [1, 6]);
  const scale8 = useTransform(scrollYProgress, [0.15, 1], [1, 8]);
  const scale9 = useTransform(scrollYProgress, [0.15, 1], [1, 9]);

  const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9];
  const clusterY = useTransform(scrollYProgress, [0, 0.15], ["15vh", "0vh"]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.05, 1], [1, 0, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.05, 1], ["0vh", "-10vh", "-10vh"]);

  return (
    <div ref={container} className="relative h-[300vh]">
      <div className="sticky top-0 h-screen overflow-hidden bg-[#030712]">
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="pointer-events-none absolute top-[8vh] z-50 flex w-full flex-col items-center justify-center md:top-[10vh]"
        >
          <div
            aria-hidden
            className="absolute top-1/2 left-1/2 h-[50vmin] w-[50vmin] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.05),transparent_50%)] blur-[20px]"
          />
          <p className="relative bg-gradient-to-b from-white to-white/40 bg-clip-text text-xs font-semibold uppercase tracking-[0.4em] text-transparent drop-shadow-lg md:text-sm">
            Scroll to Experience
          </p>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative mt-6 flex flex-col items-center"
          >
            <ChevronDown className="-mb-3 h-6 w-6 text-emerald-400 opacity-80" />
            <ChevronDown className="h-6 w-6 text-white/40" />
          </motion.div>
        </motion.div>
        <motion.div style={{ y: clusterY }} className="pointer-events-none absolute inset-0">
          {images.map(({ src, alt }, index) => {
            const scale = scales[index % scales.length];

            return (
              <motion.div
                key={index}
                style={{ scale }}
                className={`absolute top-0 flex h-full w-full items-center justify-center transform-gpu will-change-transform ${index === 1 ? "[&>div]:!-top-[30vh] [&>div]:!left-[5vw] [&>div]:!h-[30vh] [&>div]:!w-[35vw]" : ""} ${index === 2 ? "[&>div]:!-top-[10vh] [&>div]:!-left-[25vw] [&>div]:!h-[45vh] [&>div]:!w-[20vw]" : ""} ${index === 3 ? "[&>div]:!left-[27.5vw] [&>div]:!h-[25vh] [&>div]:!w-[25vw]" : ""} ${index === 4 ? "[&>div]:!top-[27.5vh] [&>div]:!left-[5vw] [&>div]:!h-[25vh] [&>div]:!w-[20vw]" : ""} ${index === 5 ? "[&>div]:!top-[27.5vh] [&>div]:!-left-[22.5vw] [&>div]:!h-[25vh] [&>div]:!w-[30vw]" : ""} ${index === 6 ? "[&>div]:!top-[22.5vh] [&>div]:!left-[25vw] [&>div]:!h-[15vh] [&>div]:!w-[15vw]" : ""} `}
              >
                <div className="relative h-[25vh] w-[25vw]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={src || "/placeholder.svg"}
                    alt={alt || `Parallax image ${index + 1}`}
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
