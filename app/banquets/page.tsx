import { PageHero } from "@/components/PageHero";
import { VenueCard } from "@/components/VenueCard";
import { banquets } from "@/content/venues";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Banquets",
  "Six indoor spaces at Bhandari’s Farm & Resort: The Grand Onyx, The Onyx 2, Utsav Hall, Ashoka Hall, Crystal Hall and Mantrana Hall.",
  "/banquets/",
  "/photos/hero-onyx.jpg",
);

export default function BanquetsPage() {
  return (
    <>
      <PageHero eyebrow="Indoor" title="Banquets and meetings" lede="Overall capacity is listed separately from theatre, cluster and round-table figures." image="/photos/hero-onyx.jpg" imageAlt="" />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <caption className="sr-only">Banquet comparison</caption>
            <thead className="border-b border-forest">
              <tr>
                <th className="py-3 pr-4 font-medium">Space</th>
                <th className="py-3 pr-4 font-medium">Type</th>
                <th className="py-3 pr-4 font-medium">Published capacity</th>
                <th className="py-3 font-medium">Area</th>
              </tr>
            </thead>
            <tbody>
              {banquets.map((hall) => (
                <tr key={hall.slug} className="border-b border-line">
                  <td className="py-3 pr-4">{hall.name}</td>
                  <td className="py-3 pr-4">{hall.setting}</td>
                  <td className="py-3 pr-4">{hall.capacityLabel}</td>
                  <td className="py-3">{hall.areaLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 max-w-3xl text-sm leading-6 text-muted">
          Round-table numbers on the current website are published without saying whether they count tables or guests. Each hall page flags that figure until the business confirms it.
        </p>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {banquets.map((hall) => <VenueCard key={hall.slug} space={hall} />)}
        </div>
      </section>
    </>
  );
}
