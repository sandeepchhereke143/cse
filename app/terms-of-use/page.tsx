import { PageHero } from "@/components/PageHero";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Terms of Use",
  "Booking terms published on the Bhandari’s website, carried over from the existing terms page.",
  "/terms-of-use/",
);

const terms = [
  "A minimum guarantee of 30% advance payment is required to confirm the booking.",
  "Total electric consumption has to be provided by the client for catering use.",
  "Payment in full is required for all catering services to be provided by Bhandari Caterers prior to 15 days of the event.",
  "We accept no liability for any food supplied to the Client by another caterer, or by the Client, in addition to those arranged by Bhandari Caterers.",
  "All bookings are subject to minimum guest numbers which will be confirmed at the time of booking.",
  "We will not be held responsible for mobile phones, jewellery, theft, loss or damage to personal effects of the Client, or gifts brought onto the premises by guests.",
  "Final guest numbers must be confirmed not later than 15 working days prior to the event.",
  "The final guest count is not subject to reduction. Any additional guest after the stated period is subject to extra charges imposed by the caterer.",
  "The Client agrees to pay for any loss or damage to equipment, crockery, cutlery or glassware supplied for the event, including damage caused by guests.",
  "Menu selections have to be finalised at least 15 days before the function.",
  "The client will be charged the applicable rate for services as determined by the concerned government body.",
  "The advance shall not be refunded against cancellation.",
  "Taxes will be charged extra.",
  "Quarter plates are not provided with specialty cuisine.",
];

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms of Use" lede="These are the booking points published on the existing terms page. The old footer link to Terms of Use did not open." />
      <article className="mx-auto max-w-3xl px-5 py-16">
        <p className="border border-gold bg-sand/40 p-5 text-sm leading-6">
          Two sentences on the old page were broken by the page builder. They are repaired here only where the meaning was still clear. A lawyer should approve this page before it is treated as the contract for new bookings.
        </p>
        <ol className="mt-8 list-decimal space-y-4 pl-5 leading-7">
          {terms.map((term) => <li key={term}>{term}</li>)}
        </ol>
      </article>
    </>
  );
}
