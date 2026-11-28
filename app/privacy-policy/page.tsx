import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta(
  "Privacy Policy",
  "How Bhandari’s Farm & Resort handles personal information sent through this website.",
  "/privacy-policy/",
);

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" lede="This keeps the policy that was already published, and flags what should be updated for the new enquiry form." />
      <article className="mx-auto max-w-3xl space-y-6 px-5 py-16 leading-7">
        <aside className="border border-gold bg-sand/40 p-5 text-sm leading-6">
          <p className="font-medium text-forest">Update needed before this policy is treated as final</p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>The new site collects name, mobile, optional email, event type, preferred date, guest count, venue and an optional message through the enquiry form. Say how long those enquiries are kept and who receives them.</li>
            <li>Analytics, if switched on, should be described. The site is built so names, emails, phone numbers and message text are not sent in analytics events.</li>
            <li>The map and any future video load only after a click. Mention that Google or YouTube may set cookies once the visitor loads them.</li>
            <li>The sections below about comments, Gravatar and user accounts describe the old WordPress site. This site has no comments and no public accounts. A lawyer should remove or replace those paragraphs.</li>
          </ul>
        </aside>
        <h2 className="font-serif text-3xl text-forest">Who we are</h2>
        <p>Our website address is {site.url.replace(/\/$/, "")}/.</p>
        <h2 className="font-serif text-3xl text-forest">Comments</h2>
        <p>The previous site said that comments collected the details in the comment form, plus the visitor’s IP address and browser string for spam checks. This website does not publish comments.</p>
        <h2 className="font-serif text-3xl text-forest">Media</h2>
        <p>If you upload images to the website, avoid images with embedded location data. Visitors can download images and may be able to extract that data. This public site does not offer image uploads.</p>
        <h2 className="font-serif text-3xl text-forest">Cookies</h2>
        <p>The previous policy described cookies for comments, login and the editing screen. Those cookies are not used here. If analytics is configured later, that cookie should be named in an updated policy.</p>
        <h2 className="font-serif text-3xl text-forest">Embedded content</h2>
        <p>The map is not loaded until a visitor presses “Load map”. Embedded content from another website behaves as if the visitor had gone to that website, and that site may use cookies.</p>
        <h2 className="font-serif text-3xl text-forest">How long we retain data</h2>
        <p>The old policy kept comments indefinitely and stored account profiles. There is no comment archive and no public registration on this site. Enquiry retention still needs a written period from the business.</p>
        <h2 className="font-serif text-3xl text-forest">Your rights</h2>
        <p>You can ask for a copy of the personal information held about you, or ask for it to be erased, except where it has to be kept for legal, security or accounting reasons. Write to {site.email}.</p>
        <h2 className="font-serif text-3xl text-forest">Where we send data</h2>
        <p>Enquiries are sent to the booking address or lead system configured for this site. They are not placed in a public cache.</p>
      </article>
    </>
  );
}
