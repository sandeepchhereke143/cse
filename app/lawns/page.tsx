import { PageHero } from "@/components/PageHero";
import { VenueCard } from "@/components/VenueCard";
import { lawns } from "@/content/venues";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Lawns",
  "Manak Ratna Lawn and Amrit Bindu Lawn at Bhandari’s Farm & Resort, with published outdoor capacities.",
  "/lawns/",
  "/photos/manak-3.jpg",
);

export default function LawnsPage() {
  return (
    <>
      <PageHero eyebrow="Outdoor" title="Lawns" lede="Two landscaped lawns, with published capacities you can compare before a visit." image="/photos/manak-3.jpg" imageAlt="" />
      <section className="mx-auto max-w-6xl px-5 py-16">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Lawn comparison</caption>
            <thead className="border-b border-forest">
              <tr>
                <th className="py-3 pr-4 font-medium">Lawn</th>
                <th className="py-3 pr-4 font-medium">Type</th>
                <th className="py-3 pr-4 font-medium">Published capacity</th>
                <th className="py-3 font-medium">Dimension</th>
              </tr>
            </thead>
            <tbody>
              {lawns.map((lawn) => (
                <tr key={lawn.slug} className="border-b border-line">
                  <td className="py-3 pr-4">{lawn.name}</td>
                  <td className="py-3 pr-4">{lawn.setting}</td>
                  <td className="py-3 pr-4">{lawn.capacityLabel}</td>
                  <td className="py-3">{lawn.areaLabel}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {lawns.map((lawn) => <VenueCard key={lawn.slug} space={lawn} />)}
        </div>
      </section>
    </>
  );
}
