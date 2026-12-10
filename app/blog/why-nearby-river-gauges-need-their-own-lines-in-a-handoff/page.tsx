import type { Metadata } from "next";
import Link from "next/link";
import { businessInfo, siteUrl } from "../../config";

const title = "Why Nearby River Gauges Need Their Own Lines In A Handoff";
const description =
  "How a current NWS river summary can keep nearby gauge readings distinct in a Mississippi River shoreside handoff without turning them into access, transit, or delivery instructions.";
const articleUrl = `${siteUrl}/blog/why-nearby-river-gauges-need-their-own-lines-in-a-handoff`;
const riverSummaryUrl =
  "https://forecast.weather.gov/product.php?site=LSX&issuedby=LSX&product=RVA&format=CI&version=1&glossary=0";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: articleUrl },
  openGraph: { type: "article", url: articleUrl, title, description, publishedTime: "2026-12-10", modifiedTime: "2026-12-10", authors: [businessInfo.ownerName], images: ["/six-fold-cover.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/six-fold-cover.png"] },
};

const articleJsonLd = {
  "@context": "https://schema.org", "@type": "BlogPosting", headline: title, description,
  datePublished: "2026-12-10", dateModified: "2026-12-10", mainEntityOfPage: articleUrl, url: articleUrl,
  image: `${siteUrl}/six-fold-cover.png`, author: { "@type": "Person", name: businessInfo.ownerName },
  publisher: { "@type": "Organization", name: businessInfo.companyName, url: siteUrl, logo: { "@type": "ImageObject", url: `${siteUrl}/favicon.png` } },
};

export default function NearbyGaugesArticle() {
  return (
    <>
      <article>
        <header className="page-hero article-hero"><div className="page-hero-grid" aria-hidden="true" /><div className="shell page-hero-inner"><div className="blog-meta"><time dateTime="2026-12-10">December 10, 2026</time><span>River Conditions</span><span>4 minute read</span></div><h1>{title}</h1><p className="page-hero-copy">Nearby readings belong in the same conversation, but they should not be collapsed into one answer.</p></div></header>
        <section className="section article-section"><div className="shell article-layout"><div className="article-prose">
          <p>A river handoff can involve a location that sits between several familiar names on a condition report. That makes it tempting to describe “the river” with one number. A more useful note keeps each published observation attached to its own gauge, source, and review time. It gives the people coordinating the request a clearer starting point without suggesting that a stage reading answers a vessel, landing, or delivery question.</p>
          <p>The <a href={riverSummaryUrl} target="_blank" rel="noreferrer">National Weather Service St. Louis Hydrologic Summary</a> issued at 7:00 AM CST on December 10, 2026, listed Alton at 17.9 feet, up 0.3 foot over 24 hours; Mel Price Lock and Dam at 9.2 feet, down 0.2 foot; and St. Louis at 10.0 feet, down 0.1 foot. Those are three separate published observations from one dated product. The report is useful because it preserves that distinction.</p>
          <h2>Keep The Location With The Number</h2>
          <p>When a current reading is relevant to a shoreside conversation, write the gauge name, the reported stage, the stated 24-hour change, the issuing source, and the time reviewed. “Alton 17.9 feet, NWS summary issued December 10 at 7:00 AM CST” is traceable. “The river is up near Alton” loses the location, measurement, and source needed for someone else to check the statement.</p>
          <p>That discipline also prevents an easy mix-up: a reading at one point is not a substitute for another nearby point. A concise request can carry more than one official reading when the movement or meeting area makes them relevant, as long as every reading stays connected to its published gauge.</p>
          <div className="article-callout">A gauge reading is a dated observation at a named location—not proof of channel conditions, vessel position, landing access, or a handoff time.</div>
          <h2>Describe The Snapshot, Not A Promise</h2>
          <p>The NWS summary reports a stage and a 24-hour change. It does not turn those entries into a local access answer or a transit plan. The December 10 product, for example, shows a small rise at Alton while the listed Mel Price and St. Louis readings were lower than their previous-day values. That contrast is a reason to keep the entries separate, not a basis for filling in the operational gaps between them.</p>
          <p>River conditions, project activity, notices, and a vessel&apos;s own movement can change independently. The current official source and the appropriate operating contacts control those live questions. A good planning note names the public context without overstating what the context decides.</p>
          <h2>Make The Handoff Easier To Recheck</h2>
          <p>For a request that benefits from river context, keep the useful operational details alongside the source: vessel or tow name, intended meeting area, timing range, item or vendor information, and a current contact. Then add the gauge entries as dated reference material, with the source link. That lets the next person compare the request with newer information instead of relying on an unlabeled number passed along in conversation.</p>
          <p>Six Fold&apos;s <Link href="/river-watch" scroll={false}>River Watch</Link> keeps the NWS summary, Corps notices, survey references, and related official sources in one place. Those links are starting points for checking current information; they are not navigation advice or commitments about service, access, or timing.</p>
          <div className="article-byline">Written by <strong>{businessInfo.ownerName}</strong>, owner of Six Fold Solutions LLC.</div>
        </div><aside className="article-aside" aria-label="Request delivery"><p className="eyebrow eyebrow-light">NEED A DELIVERY?</p><h2>Send Six Fold the Details</h2><p>Share the pickup point, handoff location, and timing window so Jason can review the request.</p><Link className="btn btn-primary" href="/request-delivery" scroll={false}>Request Delivery <span aria-hidden="true">-&gt;</span></Link></aside></div></section>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
    </>
  );
}
