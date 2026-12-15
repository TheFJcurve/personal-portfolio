"use client";

import { useEffect, useRef, useState } from "react";
import type { Media } from "@/content/types";
import { iconButton } from "./ui";

export default function Slideshow({ media }: { media: readonly Media[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [visibleSlide, setVisibleSlide] = useState(0);
  const slideBeingScrolledTo = useRef<number | null>(null);
  const lastSlide = media.length - 1;
  const clampToSlides = (slide: number) => Math.max(0, Math.min(lastSlide, slide));

  const slideNearestScrollPosition = (el: HTMLDivElement) =>
    el.clientWidth > 0 ? clampToSlides(Math.round(el.scrollLeft / el.clientWidth)) : 0;

  const scrollToSlide = (slide: number) => {
    const el = track.current;
    if (!el) return;
    slideBeingScrolledTo.current = clampToSlides(slide);
    el.scrollTo({ left: slideBeingScrolledTo.current * el.clientWidth });
  };

  const currentOrPendingSlide = () => slideBeingScrolledTo.current ?? visibleSlide;
  const showNext = () => scrollToSlide(currentOrPendingSlide() + 1);
  const showPrevious = () => scrollToSlide(currentOrPendingSlide() - 1);

  const onTrackScroll = (el: HTMLDivElement) => {
    const nearest = slideNearestScrollPosition(el);
    setVisibleSlide(nearest);
    if (nearest === slideBeingScrolledTo.current) slideBeingScrolledTo.current = null;
  };

  useEffect(function focusTrackSoArrowKeysWork() {
    track.current?.focus({ preventScroll: true });
  }, []);

  useEffect(
    function pauseVideosOnOtherSlides() {
      const slides = Array.from(track.current?.children ?? []);
      slides.forEach((slideElement, slide) => {
        if (slide !== visibleSlide) slideElement.querySelector("video")?.pause();
      });
    },
    [visibleSlide],
  );

  return (
    <figure
      className="flex min-w-0 flex-col gap-3"
      onKeyDown={(e) => {
        if (e.target instanceof HTMLVideoElement) return;
        if (e.key === "ArrowRight") showNext();
        else if (e.key === "ArrowLeft") showPrevious();
        else return;
        e.preventDefault();
      }}
    >
      <div
        ref={track}
        onScroll={(e) => onTrackScroll(e.currentTarget)}
        onScrollEnd={() => (slideBeingScrolledTo.current = null)}
        tabIndex={0}
        aria-label="Slides; use the arrow keys to move between them"
        className="flex snap-x snap-mandatory overflow-x-auto motion-safe:scroll-smooth overscroll-x-contain rounded-md bg-slot [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {media.map((m, i) => (
          <div
            key={m.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${media.length}`}
            aria-hidden={i !== visibleSlide}
            className="flex aspect-[16/10] max-h-[72vh] w-full flex-none snap-center items-center justify-center"
          >
            {m.kind === "video" ? (
              <video
                src={m.src}
                poster={m.poster}
                width={m.width}
                height={m.height}
                aria-label={m.alt}
                controls
                muted
                playsInline
                preload="none"
                tabIndex={i === visibleSlide ? 0 : -1}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              // eslint-disable-next-line @next/next/no-img-element -- pre-sized webp; plain img stays lazy
              <img
                src={m.src}
                alt={m.alt}
                width={m.width}
                height={m.height}
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                draggable={false}
                className="max-h-full w-auto max-w-full object-contain"
              />
            )}
          </div>
        ))}
      </div>

      <div className="flex items-start gap-3">
        <figcaption aria-live="polite" className="min-w-0 flex-1 text-[15px] leading-snug">
          <span className="font-semibold tabular-nums">
            {visibleSlide + 1}/{media.length}
          </span>{" "}
          <span className="text-muted">{media[visibleSlide].caption}</span>
        </figcaption>
        <div className="flex flex-none gap-2">
          <ArrowButton label="Previous slide" disabled={visibleSlide === 0} onClick={showPrevious} iconPath="M15 5l-7 7 7 7" />
          <ArrowButton label="Next slide" disabled={visibleSlide === lastSlide} onClick={showNext} iconPath="M9 5l7 7-7 7" />
        </div>
      </div>

      <div className="flex justify-center gap-1.5">
        {media.map((m, i) => (
          <button
            key={m.src}
            type="button"
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === visibleSlide}
            onClick={() => scrollToSlide(i)}
            className="group flex size-6 items-center justify-center"
          >
            <span className={`block h-2 rounded-full transition-all ${i === visibleSlide ? "w-5 bg-red" : "w-2 bg-rule group-hover:bg-muted"}`} />
          </button>
        ))}
      </div>
    </figure>
  );
}

function ArrowButton({ label, disabled, onClick, iconPath }: { label: string; disabled: boolean; onClick: () => void; iconPath: string }) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={`${iconButton} text-ink hover:border-ink disabled:cursor-default disabled:opacity-35 disabled:hover:border-rule`}
    >
      <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={iconPath} />
      </svg>
    </button>
  );
}
