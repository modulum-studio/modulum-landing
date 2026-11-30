import DelyoPageView from "@/components/delyo/DelyoPageView";
import { delyoMetadata } from "@/lib/delyo-seo";

export const metadata = delyoMetadata("en");

export default function DelyoPage() {
  return <DelyoPageView lang="en" />;
}
