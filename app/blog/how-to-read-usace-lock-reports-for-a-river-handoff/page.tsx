import type { Metadata } from "next";
import Link from "next/link";
import { businessInfo, siteUrl } from "../../config";

const title = "How To Read USACE Lock Reports For A River Handoff";
const description = "A practical guide to USACE lock queue, status, and river traffic reports for Mississippi River shoreside planning.";
const articleUrl = siteUrl + "/blog/how-to-read-usace-lock-reports-for-a-river-handoff";
const reportsUrl = "https://ndc.ops.usace.army.mil/ords/r/lpms/corps-locks/home";
const backgroundUrl = "https://www.iwr.usace.army.mil/About/Technical-Centers/NDC-Navigation-and-Civil-Works-Decision-Support/NDC-Locks/";
const noticesUrl = "https://www.iwr.usace.army.mil/About/Technical-Centers/NDC-Navigation-and-Civil-Works-Decision-Support/Locks/";
export const metadata: Metadata = {
  title, description, alternates: { canonical: articleUrl },
  openGraph: { type: "article", url: articleUrl, title, description, publishedTime: "2026-12-30", modifiedTime: "2026-12-30", authors: [businessInfo.ownerName], images: ["/six-fold-cover.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/six-fold-cover.png"] },
};
const articleJsonLd = {
  "@context": "https://schema.org", "@type": "BlogPosting", headline: title, description,
  datePublished: "2026-12-30", dateModified: "2026-12-30", mainEntityOfPage: articleUrl, url: articleUrl,
  image: siteUrl + "/six-fold-cover.png", author: { "@type": "Person", name: businessInfo.ownerName },
  publisher: { "@type": "Organization", name: businessInfo.companyName, url: siteUrl, logo: { "@type": "ImageObject", url: siteUrl + "/favicon.png" } },
};
export default function LockReportsArticle() {
  return <>
    <article>
      <header className="page-hero article-hero"><div className="page-hero-grid" aria-hidden="true" /><div className="shell page-hero-inner"><div className="blog-meta"><time dateTime="2026-12-30">December 30, 2026</time><span>Lock Operations</span><span>4 minute read</span></div><h1>{title}</h1><p className="page-hero-copy">A queue, an operating status, and a river-wide traffic view answer different planning questions.</p></div></header>
      <section className="section article-section"><div className="shell article-layout"><div className="article-prose">
        <p>When a Mississippi River delivery depends on a vessel moving through a lock, a shoreside team may want a better picture of traffic before discussing a handoff window. The U.S. Army Corps of Engineers publishes several lock reports that can add context to that conversation. Each has a different purpose, and none is a promised arrival time.</p>
        <p>The <a href={reportsUrl} target="_blank" rel="noreferrer">USACE Corps Locks report hub</a> draws on the Lock Performance Monitoring System. Its daily reports include a lock queue, a lock status report, and a river-wide traffic view. The <a href={backgroundUrl} target="_blank" rel="noreferrer">Corps&apos; explanation of its lock data</a> describes how vessel movement, lockage, and delay information enters the system.</p>
        <h2>Start With The Question</h2>
        <p>The <strong>Lock Queue Flotilla Report</strong> shows the most recent vessels reported waiting to pass through a lock. It is a snapshot of reported traffic, useful for framing a conversation about a particular lock. It does not by itself tell a delivery team when a specific vessel will reach a landing.</p>
        <p>The <strong>Lock Status Report</strong> displays the operating condition of each lock. That is a different question from who is waiting. A status entry and a queue entry can both be relevant, but neither should be treated as a complete vessel itinerary.</p>
        <p>The <strong>River at a Glance Report</strong> displays reported lock traffic along a river in a table and map. It can give broader context across locks, while still representing reported activity rather than a live commitment for a particular shore meeting.</p>
        <div className="article-callout">A lock report is a time-sensitive view of reported activity. It is not a vessel schedule, a landing-access determination, or navigation advice.</div>
        <h2>Keep The Report And Its Timing Together</h2>
        <p>USACE lists a 15-minute update interval for its queue and status reports and a 30-minute interval for River at a Glance. Those are publication intervals, not guarantees that every movement is instantly reflected. When sharing a finding, include the report name, lock or river, the time checked, and a link so the next person can review the current source.</p>
        <p>For example, a useful planning note could say that a particular lock&apos;s queue report was checked at a stated time and link to the report hub. Keep that note separate from the vessel contact&apos;s own timing estimate. Avoid turning a queue count into an assumed wait or delivery window.</p>
        <h2>Pair Traffic Context With The Actual Request</h2>
        <p>Lock reports are one input. The Corps also describes its <a href={noticesUrl} target="_blank" rel="noreferrer">Notices to Navigation Interests</a> as a source for information on maintenance, hazards, closures, and restrictions. A report does not replace current official notices or communication with the vessel and relevant operating contacts.</p>
        <p>For a shoreside request, keep the vessel or tow name, meeting area, proposed time range, pickup details, and current contact together. If a lock report helps explain uncertainty, attach its source and check time. That gives everyone a common reference while leaving the handoff window to be coordinated with the people involved.</p>
        <p>Six Fold&apos;s <Link href="/river-watch" scroll={false}>River Watch</Link> gathers official river information for the Alton area. Conditions and reports can change; consult the current source for the latest information.</p>
        <div className="article-byline">Written by <strong>{businessInfo.ownerName}</strong>, owner of Six Fold Solutions LLC.</div>
      </div><aside className="article-aside" aria-label="Request delivery"><p className="eyebrow eyebrow-light">NEED A DELIVERY?</p><h2>Send Six Fold the Details</h2><p>Share the pickup point, handoff location, and timing window so Jason can review the request.</p><Link className="btn btn-primary" href="/request-delivery" scroll={false}>Request Delivery <span aria-hidden="true">-&gt;</span></Link></aside></div></section>
    </article>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
  </>;
}
