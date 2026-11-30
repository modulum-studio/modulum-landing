import DelyoPageView from "@/components/delyo/DelyoPageView";
import { delyoMetadata } from "@/lib/delyo-seo";

export const metadata = delyoMetadata("es");

export default function DelyoSpanishPage() {
  return <DelyoPageView lang="es" />;
}
