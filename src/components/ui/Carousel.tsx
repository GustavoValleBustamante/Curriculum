import { useRef, useState, useEffect, useCallback } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ChevronLeft, ChevronRight, ImageOff } from "lucide-react";

gsap.registerPlugin(useGSAP);

export function Carousel({
  images,
  alt,
  autoPlay = false,
  interval = 4500,
  className = "",
}: {
  images: string[];
  alt: string;
  autoPlay?: boolean;
  interval?: number;
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const dragStartX = useRef<number | null>(null);

  const go = useCallback(
    (next: number) => setIndex(((next % images.length) + images.length) % images.length),
    [images.length],
  );

  const { contextSafe } = useGSAP(
    () => {
      slideRefs.current.forEach((slide, i) => {
        if (!slide) return;
        if (i === index) {
          gsap.fromTo(
            slide,
            { opacity: 0 },
            { opacity: 1, duration: 0.6, ease: "power2.out" },
          );
        } else {
          gsap.to(slide, { opacity: 0, duration: 0.4, ease: "power2.out" });
        }
      });
    },
    { dependencies: [index], scope: containerRef },
  );

  useEffect(() => {
    if (!autoPlay || hovered || images.length < 2) return;
    const id = setInterval(() => go(index + 1), interval);
    return () => clearInterval(id);
  }, [autoPlay, hovered, index, interval, images.length, go]);

  const onPointerDown = contextSafe((e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  });
  const onPointerUp = contextSafe((e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    if (Math.abs(delta) > 40) go(index + (delta < 0 ? 1 : -1));
    dragStartX.current = null;
  });

  if (images.length === 0) {
    return (
      <div className={`flex items-center justify-center bg-slate-800 text-slate-500 ${className}`}>
        <ImageOff size={28} aria-hidden />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`group/carousel relative select-none overflow-hidden bg-slate-800 ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onPointerDown={onPointerDown}
      onPointerUp={onPointerUp}
    >
      {images.map((src, i) => (
        <div
          key={src}
          ref={(el) => {
            slideRefs.current[i] = el;
          }}
          className="absolute inset-0"
          style={{ opacity: i === index ? 1 : 0 }}
        >
          <img
            src={src}
            alt={`${alt} — vista ${i + 1}`}
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      ))}

      {images.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Imagen anterior"
            onClick={() => go(index - 1)}
            className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/60 p-1.5 text-white opacity-0 transition-opacity duration-300 hover:bg-slate-950/80 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 group-hover/carousel:opacity-100"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Imagen siguiente"
            onClick={() => go(index + 1)}
            className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-slate-950/60 p-1.5 text-white opacity-0 transition-opacity duration-300 hover:bg-slate-950/80 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 group-hover/carousel:opacity-100"
          >
            <ChevronRight size={18} />
          </button>

          <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Ir a la imagen ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? "w-5 bg-white" : "w-1.5 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
