

"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";

const HeroCarousel = () => {
  const autoplay = useRef(
    Autoplay({ delay: 4000, stopOnInteraction: false })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    autoplay.current,
  ]);

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [slideCount, setSlideCount] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  // Prev/Next
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  // Pause/Play
  const toggleAutoplay = useCallback(() => {
    if (!emblaApi) return;
    if (isPlaying) {
      autoplay.current.stop();
      setIsPlaying(false);
    } else {
      autoplay.current.play();
      setIsPlaying(true);
    }
  }, [emblaApi, isPlaying]);

  // Track slides
  useEffect(() => {
    if (!emblaApi) return;

    setSlideCount(emblaApi.slideNodes().length);

    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());

    emblaApi.on("select", onSelect);
    onSelect();
  }, [emblaApi]);

  return (
    <section className="w-full">
      <div className="overflow-hidden relative" ref={emblaRef}>
        <div className="flex">
          {/* Slide 1 */}
          <div className="flex-[0_0_100%] relative">
            <Image
              src="/daneil-klein-watches/banner-2.webp"
              alt="Daniel Klein Watches"
              width={1200}
              height={600}
              className="w-full h-auto object-cover"
              priority
            />
          </div>

          {/* Slide 2 */}
          <div className="flex-[0_0_100%] relative">
            <Image
              src="/santa-polo-watches/banner-1.webp"
              alt="Santa Polo Watches"
              width={1200}
              height={600}
              className="w-full h-auto object-cover"
            />
          </div>

          {/* Slide 3 */}
          <div className="flex-[0_0_100%] relative">
            <Image
              src="/casio-watches/banner-3.webp"
              alt="Casio Watches"
              width={1200}
              height={600}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>

        {/* Controls */}
        <div className="absolute bottom-1 left-0 right-0 flex items-center justify-center gap-4 text-white">
          <button
            onClick={scrollPrev}
            className="bg-black/30 px-3 py-2 rounded-full"
          >
            ‹
          </button>

          <span className="text-sm">
            {selectedIndex + 1} / {slideCount}
          </span>

          <button
            onClick={scrollNext}
            className="bg-black/30 px-3 py-2 rounded-full"
          >
            ›
          </button>

          <button
            onClick={toggleAutoplay}
            className="bg-black/30 px-3 py-2 rounded-full"
          >
            {isPlaying ? "⏸" : "▶"}
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroCarousel;
