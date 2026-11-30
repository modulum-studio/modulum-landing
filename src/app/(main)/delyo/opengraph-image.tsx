import { delyoOgSize, renderDelyoOgImage } from "@/lib/delyo-og";

export const alt = "Delyo — padel match tracker for Android";
export const size = delyoOgSize;
export const contentType = "image/png";

export default function Image() {
  return renderDelyoOgImage("en");
}
