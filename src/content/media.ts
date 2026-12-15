import type { Media } from "./types";

export const thumbnailPath = (slide: Media) => {
  const still = slide.kind === "video" ? slide.poster : slide.src;
  return still.replace(/\.webp$/, "-thumb.webp");
};
