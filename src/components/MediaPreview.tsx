"use client";

import { useRef, useState } from "react";
import { thumbnailPath } from "@/content/media";
import type { Media } from "@/content/types";
import Slideshow from "./Slideshow";
import { iconButton } from "./ui";

const plural = (n: number, word: string) => (n ? `${n} ${word}${n === 1 ? "" : "s"}` : "");

export default function MediaPreview({ title, media }: { title: string; media: readonly Media[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const videos = media.filter((m) => m.kind === "video").length;
  const label = [plural(media.length - videos, "image"), plural(videos, "video")].filter(Boolean).join(", ");

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setDialogOpen(true);
          dialog.current?.showModal();
        }}
        aria-haspopup="dialog"
        aria-label={`Open the ${title} slideshow: ${label}`}
        className="group relative mt-4 block aspect-[16/10] w-full max-w-60 overflow-hidden rounded-lg bg-slot text-left ring-1 ring-rule hover:ring-ink"
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- pre-sized webp; plain img stays lazy */}
        <img src={thumbnailPath(media[0])} alt="" width={480} height={300} loading="lazy" decoding="async" className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none" />
        <span className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-ink/85 px-2.5 py-1.5 text-[13px] font-semibold text-on-ink">
          {label}
          <svg aria-hidden width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
          </svg>
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={`${title}: screenshots and videos`}
        onClose={() => setDialogOpen(false)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto w-[min(72rem,calc(100%-2rem))] max-w-none rounded-xl border-[1.5px] border-ink bg-surface p-0 text-ink"
      >
        <div className="flex flex-col gap-3 p-3 sm:p-5">
          <div className="flex items-center justify-between gap-4">
            <p className="text-lg font-bold">{title}</p>
            <button type="button" aria-label="Close" onClick={() => dialog.current?.close()} className={`${iconButton} flex-none hover:border-ink`}>
              <svg aria-hidden width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
          {dialogOpen && <Slideshow media={media} />}
        </div>
      </dialog>
    </>
  );
}
