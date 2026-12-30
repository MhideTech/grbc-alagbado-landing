import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CarouselSlide {
  src: string;
  alt: string;
  width: number;
  height: number;
}

interface HeroCarouselProps {
  slides: CarouselSlide[];
  autoPlayMs?: number;
}

export function HeroCarousel({ slides, autoPlayMs = 4500 }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);

  const count = slides.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const onChange = (event: MediaQueryListEvent) =>
      setPrefersReducedMotion(event.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (count <= 1 || isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveIndex((prev) => (prev + 1) % count);
    }, autoPlayMs);

    return () => window.clearInterval(timer);
  }, [count, isPaused, prefersReducedMotion, autoPlayMs, activeIndex]);

  function goTo(index: number) {
    setActiveIndex(((index % count) + count) % count);
  }

  function handleTouchStart(event: React.TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
    setIsPaused(true);
  }

  function handleTouchEnd(event: React.TouchEvent<HTMLDivElement>) {
    const startX = touchStartXRef.current;
    const startY = touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;
    setIsPaused(false);

    if (startX === null || startY === null) return;
    const touch = event.changedTouches[0];
    const deltaX = touch.clientX - startX;
    const deltaY = touch.clientY - startY;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY)) {
      goTo(deltaX < 0 ? activeIndex + 1 : activeIndex - 1);
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goTo(activeIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goTo(activeIndex + 1);
    }
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Church photo gallery"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="reveal-2 order-1 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold focus-visible:rounded-[28px] md:order-2 md:col-span-6"
    >
      <div
        className="group relative overflow-hidden rounded-[24px] border border-ivory/12 bg-obsidian-soft"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="carousel-track flex"
          style={{
            transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
          }}
        >
          {slides.map((slide, index) => (
            <div
              key={slide.src}
              aria-hidden={index !== activeIndex}
              className="aspect-[7/5] w-full shrink-0 overflow-hidden"
            >
              <img
                src={slide.src}
                alt={slide.alt}
                width={slide.width}
                height={slide.height}
                loading={index === 0 ? "eager" : "lazy"}
                fetchPriority={index === 0 ? "high" : "auto"}
                decoding="async"
                draggable={false}
                className="h-full w-full select-none object-cover object-center"
              />
            </div>
          ))}
        </div>

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Previous photo"
              className="carousel-nav left-3 grid h-10 w-10 place-items-center rounded-full bg-obsidian/70 text-ivory backdrop-blur-sm transition-[background-color,transform,opacity] duration-150 ease-[var(--ease-poster)] hover:bg-obsidian active:scale-95"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Next photo"
              className="carousel-nav right-3 grid h-10 w-10 place-items-center rounded-full bg-obsidian/70 text-ivory backdrop-blur-sm transition-[background-color,transform,opacity] duration-150 ease-[var(--ease-poster)] hover:bg-obsidian active:scale-95"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div
          className="mt-3.5 flex items-center justify-center gap-2"
          aria-label="Choose a photo"
        >
          {slides.map((slide, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={slide.src}
                type="button"
                aria-label={`Show photo ${index + 1} of ${count}`}
                aria-current={isActive ? "true" : undefined}
                onClick={() => goTo(index)}
                className={`h-2.5 rounded-full transition-[transform,background-color,opacity] duration-200 ease-[var(--ease-poster)] ${
                  isActive
                    ? "w-7 bg-gold opacity-100"
                    : "w-2.5 bg-ivory/35 hover:bg-ivory/65"
                }`}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
