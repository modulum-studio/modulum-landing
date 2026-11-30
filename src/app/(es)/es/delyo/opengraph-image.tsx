import { delyoOgSize, renderDelyoOgImage } from "@/lib/delyo-og";

export const alt = "Delyo — app para apuntar partidos de pádel en Android";
export const size = delyoOgSize;
export const contentType = "image/png";

export default function Image() {
  return renderDelyoOgImage("es");
}
