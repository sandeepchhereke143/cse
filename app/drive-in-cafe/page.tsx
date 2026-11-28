import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Drive-in Cafe",
  "The Drive-in Cafe venture published by Bhandari’s in Indore. Hours and a menu are awaiting confirmation.",
  "/drive-in-cafe/",
);

export default function DriveInPage() {
  return (
    <>
      <PageHero eyebrow="Venture" title="Drive-in Cafe" lede="A drive-in described on the current website, where guests order from the car or ask for doorstep delivery." />
      <article className="mx-auto max-w-3xl space-y-4 px-5 py-16 leading-7 text-muted">
        <p>
          The published page presents the cafe as a place for several cuisines, with a drive-in lane and delivery to the door. It also says the team follows sanitising, temperature checks and contactless payment.
        </p>
        <p>
          Hours, a current menu, a service area and an ordering link are not on that page, so they are not repeated here. A photograph of the cafe itself is also needed; the old page did not include one that could be verified.
        </p>
      </article>
    </>
  );
}
