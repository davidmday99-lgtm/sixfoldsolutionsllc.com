import type { Metadata } from "next";
import Link from "next/link";
import { businessInfo, siteUrl } from "../../config";

const title = "What A USACE Mat Sinking Schedule Adds To A River Handoff";
const description =
  "How a current USACE mat-sinking schedule can provide dated Lower Mississippi planning context without becoming a vessel schedule, access answer, or navigation instruction.";
const articleUrl = `${siteUrl}/blog/what-a-usace-mat-sinking-schedule-adds-to-a-river-handoff`;
const noticeUrl =
  "https://ndc.ops.usace.army.mil/ords/ntni/print_nav_notice?in_nav_notice_number=215659&in_title_formatting=UB";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: articleUrl },
  openGraph: { type: "article", url: articleUrl, title, description, publishedTime: "2026-12-03", modifiedTime: "2026-12-03", authors: [businessInfo.ownerName], images: ["/six-fold-cover.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/six-fold-cover.png"] },
};

const articleJsonLd = {
  "@context": "https://schema.org", "@type": "BlogPosting", headline: title, description,
  datePublished: "2026-12-03", dateModified: "2026-12-03", mainEntityOfPage: articleUrl, url: articleUrl,
  image: `${siteUrl}/six-fold-cover.png`, author: { "@type": "Person", name: businessInfo.ownerName },
  publisher: { "@type": "Organization", name: businessInfo.companyName, url: siteUrl, logo: { "@type": "ImageObject", url: `${siteUrl}/favicon.png` } },
};

export default function MatSinkingScheduleArticle() {
  return (
    <>
      <article>
        <header className="page-hero article-hero"><div className="page-hero-grid" aria-hidden="true" /><div className="shell page-hero-inner"><div className="blog-meta"><time dateTime="2026-12-03">December 3, 2026</time><span>River Operations</span><span>4 minute read</span></div><h1>{title}</h1><p className="page-hero-copy">A project schedule can add useful dated context to a handoff request. It does not answer the live movement question.</p></div></header>
        <section className="section article-section"><div className="shell article-layout"><div className="article-prose">
          <p>River work is shaped by more than water level and a single facility notice. A current project schedule can also matter to a shoreside conversation when it names reaches connected to the movement. Its appropriate role is limited: it gives a dated official reference that can be retained, rechecked, and discussed with the people coordinating the work. It does not establish a vessel&apos;s location, a transit plan, site access, or a delivery time.</p>
          <p>On November 19, 2026, the U.S. Army Corps of Engineers Memphis District published <a href={noticeUrl} target="_blank" rel="noreferrer">Navigation Notice 215659, “USACE Mat Sinking Schedule”</a>. The notice identifies multiple Lower Mississippi and White River reaches, including Clarksdale, Friars Point, Memphis, Osceola, New Madrid, Hickman, and several White River locations. It is effective until further notice. The notice itself is the current source; its linked schedule should be checked again if it is relevant to a specific movement.</p>
          <h2>Keep The Reference Specific</h2>
          <p>A useful planning note preserves the items that make the source traceable: the issuing district, notice number, title, publication date, the named reach that relates to the request, and the link. That is more useful than a loose statement that “work is happening on the river,” because the next person can find the official item and see whether it remains current.</p>
          <p>The Corps&apos; <a href="https://ndc.ops.usace.army.mil/ords/f?p=107:1" target="_blank" rel="noreferrer">Notices to Navigation Interests</a> service says its notices inform mariners about events affecting waterway navigation, including maintenance projects, hazards, restrictions, and other pertinent information. The service also notes that notices are removed seven days after the latest amendment&apos;s end date. For a schedule that is active until further notice, retaining the original link and the date reviewed is especially helpful.</p>
          <div className="article-callout">A current project notice is planning context, not a promise about a particular vessel, landing, or handoff time.</div>
          <h2>Separate The Schedule From The Request</h2>
          <p>A public project schedule and a delivery request answer different questions. The schedule may identify an official item worth raising early. The request still needs the vessel or tow name, intended meeting area, timing range, item or vendor information, and a current contact. Those details allow the appropriate operating contacts to compare the request with the live situation.</p>
          <p>Clear wording keeps the distinction intact: “USACE Memphis Notice 215659, reviewed December 3, 2026, included as planning context for the named reach.” That preserves the official source without implying that the notice confirms a vessel&apos;s movement or the availability of a particular site.</p>
          <h2>Recheck Rather Than Fill In The Gaps</h2>
          <p>The published notice names a broad set of reaches and states that it remains effective until further notice. It does not provide a shoreside team with a movement-specific answer. Project activity, river conditions, and a vessel&apos;s own schedule can change independently, so they should not be combined into an unsupported conclusion.</p>
          <p>When the schedule is relevant, attach the official link to the conversation, record when it was reviewed, and confirm current details with the people managing the movement. Six Fold&apos;s <Link href="/river-watch" scroll={false}>River Watch</Link> keeps the official river, notice, survey, and weather sources together as starting points. The current authority and operating contacts control the live answer.</p>
          <div className="article-byline">Written by <strong>{businessInfo.ownerName}</strong>, owner of Six Fold Solutions LLC.</div>
        </div><aside className="article-aside" aria-label="Request delivery"><p className="eyebrow eyebrow-light">NEED A DELIVERY?</p><h2>Send Six Fold the Details</h2><p>Share the pickup point, handoff location, and timing window so Jason can review the request.</p><Link className="btn btn-primary" href="/request-delivery" scroll={false}>Request Delivery <span aria-hidden="true">-&gt;</span></Link></aside></div></section>
      </article>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
    </>
  );
}
