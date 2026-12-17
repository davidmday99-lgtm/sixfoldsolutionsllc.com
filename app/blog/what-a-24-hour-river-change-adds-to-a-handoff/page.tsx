import type { Metadata } from "next";
import Link from "next/link";
import { businessInfo, siteUrl } from "../../config";

const title = "What A 24-Hour River Change Adds To A Handoff";
const description =
  "How an NWS river summary's reported 24-hour change can add dated planning context to a Mississippi River handoff without becoming an access, transit, or delivery instruction.";
const articleUrl = `${siteUrl}/blog/what-a-24-hour-river-change-adds-to-a-handoff`;
const riverSummaryUrl =
  "https://forecast.weather.gov/product.php?site=LSX&issuedby=LSX&product=RVA&format=CI&version=1&glossary=0";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: articleUrl },
  openGraph: { type: "article", url: articleUrl, title, description, publishedTime: "2026-12-17", modifiedTime: "2026-12-17", authors: [businessInfo.ownerName], images: ["/six-fold-cover.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/six-fold-cover.png"] },
};

const articleJsonLd = {
  "@context": "https://schema.org", "@type": "BlogPosting", headline: title, description,
  datePublished: "2026-12-17", dateModified: "2026-12-17", mainEntityOfPage: articleUrl, url: articleUrl,
  image: `${siteUrl}/six-fold-cover.png`, author: { "@type": "Person", name: businessInfo.ownerName },
  publisher: { "@type": "Organization", name: businessInfo.companyName, url: siteUrl, logo: { "@type": "ImageObject", url: `${siteUrl}/favicon.png` } },
};

export default function TwentyFourHourChangeArticle() {
  return (
    <>
      <article>
        <header className="page-hero article-hero"><div className="page-hero-grid" aria-hidden="true" /><div className="shell page-hero-inner"><div className="blog-meta"><time dateTime="2026-12-17">December 17, 2026</time><span>River Conditions</span><span>4 minute read</span></div><h1>{title}</h1><p className="page-hero-copy">A reported rise or fall is useful context only when it stays tied to its place and publication time.</p></div></header>
        <section className="section article-section"><div className="shell article-layout"><div className="article-prose">
          <p>A current river summary often includes more than a stage. It may also show the change reported over the prior 24 hours. That second figure can help a shoreside team describe the source it reviewed, but it is still a dated observation at one named point—not an answer about a vessel, a landing, or a delivery time.</p>
          <p>The <a href={riverSummaryUrl} target="_blank" rel="noreferrer">National Weather Service St. Louis River Summary</a> issued at 7:00 AM CST on December 17, 2026, listed Alton at 18.9 feet, down 0.3 foot over 24 hours; Mel Price Lock and Dam at 7.3 feet, down 0.1 foot; and St. Louis at 7.0 feet, down 0.4 foot. Those entries give a clear example of how the product separates a stage, a change, a gauge, and an issuance time.</p>
          <h2>Call It A Reported Change</h2>
          <p>“Down 0.3 foot” is best treated as the summary&apos;s reported 24-hour comparison. Keeping that wording matters. It avoids turning a public observation into a prediction of what will happen next, or into a conclusion about conditions between reporting points.</p>
          <p>For a handoff note, the useful compact version is the gauge name, the stage, the reported change, and the source time. That leaves the next person with enough information to find the same official product or compare it with a newer one.</p>
          <div className="article-callout">A 24-hour gauge change is a dated comparison in an official report—not proof of channel conditions, vessel position, landing access, or handoff timing.</div>
          <h2>Do Not Let One Delta Stand In For The Reach</h2>
          <p>The December 17 report illustrates why the details belong together: the three nearby entries did not show the same stage or reported change. A number from Alton is not a replacement for Mel Price Lock and Dam or St. Louis. The public summary helps people retain those distinctions; it does not fill in the operational information between them.</p>
          <p>Current conditions, navigation notices, project activity, and a vessel&apos;s movement can change independently. The current official sources and the appropriate operating contacts control those live questions. A planning note should carry the public context without treating it as an operating instruction.</p>
          <h2>Make It Easy To Replace With Newer Information</h2>
          <p>When a 24-hour change is relevant, label it with its issuance time and share the official source link. Keep it beside the request details that actually need coordination: vessel or tow name, intended meeting area, timing range, item or vendor information, and a current contact. That makes the change recheckable rather than permanent.</p>
          <p>Six Fold&apos;s <Link href="/river-watch" scroll={false}>River Watch</Link> collects the NWS summary, Corps notices, survey references, and related official sources in one place. Those links are starting points for checking current information; they are not navigation advice or commitments about service, access, or timing.</p>
          <div className="article-byline">Written by <strong>{businessInfo.ownerName}</strong>, owner of Six Fold Solutions LLC.</div>
        </div><aside className="article-aside" aria-label="Request delivery"><p className="eyebrow eyebrow-light">NEED A DELIVERY?</p><h2>Send Six Fold the Details</h2><p>Share the pickup point, handoff location, and timing window so Jason can review the request.</p><Link className="btn btn-primary" href="/request-delivery" scroll={false}>Request Delivery <span aria-hidden="true">-&gt;</span></Link></aside></div></section>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
    </>
  );
}
