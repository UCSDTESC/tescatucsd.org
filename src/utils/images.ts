import type { SyntheticEvent } from "react";

/**
 * For an <img>'s onError: if the small WebP copy is missing (for example a newly added organization),
 * show the original image instead. Use it as `onError={fallbackTo(original)}`.
 */
export function fallbackTo(src: string) {
  return function showOriginal(event: SyntheticEvent<HTMLImageElement>) {
    const img = event.currentTarget;
    if (img.dataset.fallback) return;
    img.dataset.fallback = "1";
    img.src = src;
  };
}

/**
 * Every board photo has a small WebP copy in public/member-pictures/small/ (the originals add up to 23 MB).
 * A new member without a copy yet loads the original file instead (use `fallbackTo`). To make copies, run in
 * public/member-pictures:
 *   for f in *.*; do magick "$f" -auto-orient -resize 520x650^ -quality 72 "small/${f%.*}.webp"; done
 */
export function smallMemberPhoto(image: string) {
  return image.replace(/^\/member-pictures\/(.+)\.[a-z]+$/i, "/member-pictures/small/$1.webp");
}

/** The old placeholder picture's file name. Members who still use it have no photo of their own. */
export const MEMBER_PLACEHOLDER = "Profile_avatar_placeholder_large";
