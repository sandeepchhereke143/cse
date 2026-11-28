import { OccasionView } from "@/components/OccasionView";
import { getOccasion } from "@/content/events";
import { pageMeta } from "@/lib/seo";

const occasion = getOccasion("corporate-events")!;

export const metadata = pageMeta(occasion.seoTitle, occasion.seoDescription, occasion.href, occasion.photos[0]?.src);

export default function Page() {
  return <OccasionView occasion={occasion} />;
}
