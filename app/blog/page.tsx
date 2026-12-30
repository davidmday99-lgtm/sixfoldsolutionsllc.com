import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "River Delivery Blog",
  description:
    "Practical guidance and updates for barges, towboats, vessels, and marine crews from Six Fold Solutions LLC in Alton, Illinois.",
  alternates: { canonical: "/blog" },
};

const posts = [
  {
    href: "/blog/how-to-read-usace-lock-reports-for-a-river-handoff",
    ariaLabel: "Read How To Read USACE Lock Reports For A River Handoff",
    dateTime: "2026-12-30",
    dateLabel: "December 30, 2026",
    category: "Lock Operations",
    readTime: "4 minute read",
    title: "How To Read USACE Lock Reports For A River Handoff",
    description: "A practical guide to USACE lock queue, status, and river traffic reports for Mississippi River shoreside planning.",
  },
  {
    href: "/blog/what-a-24-hour-river-change-adds-to-a-handoff",
    ariaLabel: "Read What A 24-Hour River Change Adds To A Handoff",
    dateTime: "2026-12-17",
    dateLabel: "December 17, 2026",
    category: "River Conditions",
    readTime: "4 minute read",
    title: "What A 24-Hour River Change Adds To A Handoff",
    description: "How an NWS summary's reported 24-hour change can add dated river context to a handoff without becoming an access answer, transit plan, or delivery instruction.",
  },
  {
    href: "/blog/why-nearby-river-gauges-need-their-own-lines-in-a-handoff",
    ariaLabel: "Read Why Nearby River Gauges Need Their Own Lines In A Handoff",
    dateTime: "2026-12-10",
    dateLabel: "December 10, 2026",
    category: "River Conditions",
    readTime: "4 minute read",
    title: "Why Nearby River Gauges Need Their Own Lines In A Handoff",
    description: "How keeping each current NWS gauge reading tied to its own location and source can make a river handoff clearer without becoming an access answer or navigation instruction.",
  },
  {
    href: "/blog/what-a-usace-mat-sinking-schedule-adds-to-a-river-handoff",
    ariaLabel: "Read What A USACE Mat Sinking Schedule Adds To A River Handoff",
    dateTime: "2026-12-03",
    dateLabel: "December 3, 2026",
    category: "River Operations",
    readTime: "4 minute read",
    title: "What A USACE Mat Sinking Schedule Adds To A River Handoff",
    description: "How a current USACE mat-sinking schedule can provide dated Lower Mississippi planning context without becoming a vessel schedule, access answer, or navigation instruction.",
  },
  {
    href: "/blog/what-a-weather-update-adds-to-a-river-handoff",
    ariaLabel: "Read What A Weather Update Adds To A River Handoff",
    dateTime: "2026-11-26",
    dateLabel: "November 26, 2026",
    category: "Operations Planning",
    readTime: "4 minute read",
    title: "What A Weather Update Adds To A River Handoff",
    description: "Why a current weather update belongs beside a Mississippi River shoreside request—without becoming a vessel schedule, access answer, or navigation instruction.",
  },
  {
    href: "/blog/what-a-river-forecast-range-adds-to-a-shoreside-plan",
    ariaLabel: "Read What A River Forecast Range Adds To A Shoreside Plan",
    dateTime: "2026-11-12",
    dateLabel: "November 12, 2026",
    category: "River Conditions",
    readTime: "4 minute read",
    title: "What A River Forecast Range Adds To A Shoreside Plan",
    description: "Why a Mississippi River forecast range is useful planning context for a shoreside handoff, without becoming a vessel schedule, access answer, or operating instruction.",
  },
  {
    href: "/blog/what-a-winter-lock-closure-notice-changes-in-a-shoreside-plan",
    ariaLabel: "Read What A Winter Lock Closure Notice Changes In A Shoreside Plan",
    dateTime: "2026-11-05",
    dateLabel: "November 5, 2026",
    category: "Lock Operations",
    readTime: "4 minute read",
    title: "What A Winter Lock Closure Notice Changes In A Shoreside Plan",
    description: "How an advance USACE Lock 19 closure notice can give a Mississippi River handoff clearer planning context without becoming a vessel schedule or navigation instruction.",
  },
  {
    href: "/blog/what-an-active-dredge-notice-means-for-a-mississippi-river-handoff",
    ariaLabel: "Read What An Active Dredge Notice Means For A Mississippi River Handoff",
    dateTime: "2026-10-29",
    dateLabel: "October 29, 2026",
    category: "River Operations",
    readTime: "4 minute read",
    title: "What An Active Dredge Notice Means For A Mississippi River Handoff",
    description: "How a current, reach-specific USACE dredging notice can support a handoff conversation without becoming a vessel schedule or access answer.",
  },
  {
    href: "/blog/why-a-source-timestamp-belongs-in-a-mississippi-river-delivery-request",
    ariaLabel: "Read Why A Source Timestamp Belongs In A Mississippi River Delivery Request",
    dateTime: "2026-10-22",
    dateLabel: "October 22, 2026",
    category: "Operations Planning",
    readTime: "4 minute read",
    title: "Why A Source Timestamp Belongs In A Mississippi River Delivery Request",
    description: "How keeping an official source, location, and timestamp together makes a river handoff conversation clearer without implying a vessel schedule.",
  },
  {
    href: "/blog/what-an-upstream-lock-notice-can-and-cannot-tell-a-shoreside-team",
    ariaLabel: "Read What An Upstream Lock Notice Can—and Cannot—Tell A Shoreside Team",
    dateTime: "2026-10-15",
    dateLabel: "October 15, 2026",
    category: "Lock Operations",
    readTime: "4 minute read",
    title: "What An Upstream Lock Notice Can—and Cannot—Tell A Shoreside Team",
    description: "How a dated USACE lock notice can support a handoff conversation without becoming a local access answer or vessel schedule.",
  },
  {
    href: "/blog/what-a-river-gauge-can-and-cannot-tell-a-shoreside-team",
    ariaLabel: "Read What A River Gauge Can—and Cannot—Tell A Shoreside Team",
    dateTime: "2026-10-01",
    dateLabel: "October 1, 2026",
    category: "River Conditions",
    readTime: "4 minute read",
    title: "What A River Gauge Can—and Cannot—Tell A Shoreside Team",
    description: "Why a river stage is useful planning context, but not proof of dock access, channel conditions, or a vessel schedule.",
  },
  {
    href: "/blog/what-dredge-potters-2026-return-means-for-a-shoreside-plan",
    ariaLabel: "Read What Dredge Potter’s 2026 Return Means For A Shoreside Plan",
    dateTime: "2026-09-24",
    dateLabel: "September 24, 2026",
    category: "River Operations",
    readTime: "4 minute read",
    title: "What Dredge Potter’s 2026 Return Means For A Shoreside Plan",
    description: "How a current USACE dredging update can sharpen a Mississippi River handoff conversation without becoming a vessel schedule.",
  },
  {
    href: "/blog/what-a-low-water-action-notice-means-for-a-shoreside-plan",
    ariaLabel: "Read What A Low Water Action Notice Means For A Shoreside Plan",
    dateTime: "2026-09-17",
    dateLabel: "September 17, 2026",
    category: "River Conditions",
    readTime: "4 minute read",
    title: "What A Low Water Action Notice Means For A Shoreside Plan",
    description: "How to use a current Coast Guard Low Water Action notice as traceable planning context without turning it into a vessel schedule.",
  },
  {
    href: "/blog/what-the-ihnc-lock-decision-means-for-river-logistics",
    ariaLabel: "Read What the IHNC Lock Decision Means for River Logistics",
    dateTime: "2026-09-10",
    dateLabel: "September 10, 2026",
    category: "River Infrastructure",
    readTime: "4 minute read",
    title: "What the IHNC Lock Decision Means for River Logistics",
    description:
      "What the new Corps decision advances, why the Mississippi River connection matters, and which milestones still stand between design and construction.",
  },
  {
    href: "/blog/why-a-falling-st-louis-river-forecast-still-belongs-in-a-delivery-plan",
    ariaLabel: "Read Why A Falling St. Louis River Forecast Still Belongs In A Delivery Plan",
    dateTime: "2026-09-03",
    dateLabel: "September 3, 2026",
    category: "River Conditions",
    readTime: "5 minute read",
    title: "Why A Falling St. Louis River Forecast Still Belongs In A Delivery Plan",
    description:
      "How early-September river forecasts, fresh survey postings, and active dredging can help a Mississippi River delivery team keep a realistic handoff window.",
  },
  {
    href: "/blog/what-a-canceled-lock-closure-still-tells-a-shoreside-delivery-team",
    ariaLabel: "Read What a Canceled Lock Closure Still Tells a Shoreside Delivery Team",
    dateTime: "2026-08-27",
    dateLabel: "August 27, 2026",
    category: "Lock Operations",
    readTime: "5 minute read",
    title: "What a Canceled Lock Closure Still Tells a Shoreside Delivery Team",
    description:
      "How recent Locks 27 and St. Louis reach updates can help a Mississippi River delivery team confirm timing without turning one notice into a promise.",
  },
  {
    href: "/blog/what-a-fresh-dredge-survey-can-tell-a-shoreside-delivery-team",
    ariaLabel: "Read What a Fresh Dredge Survey Can Tell a Shoreside Delivery Team",
    dateTime: "2026-08-26",
    dateLabel: "August 26, 2026",
    category: "River Conditions",
    readTime: "5 minute read",
    title: "What a Fresh Dredge Survey Can Tell a Shoreside Delivery Team",
    description:
      "How to use current USACE survey updates as a planning signal for Mississippi River shoreside deliveries without confusing them for a delivery schedule.",
  },
  {
    href: "/blog/three-official-checks-before-you-set-a-river-delivery-window",
    ariaLabel: "Read Three Official Checks Before You Set a River Delivery Window",
    dateTime: "2026-08-20",
    dateLabel: "August 20, 2026",
    category: "Planning",
    readTime: "5 minute read",
    title: "Three Official Checks Before You Set a River Delivery Window",
    description:
      "A practical look at the river forecasts, navigation notices, and survey updates that can change a Mississippi River delivery plan.",
  },
  {
    href: "/blog/what-to-include-in-a-shoreside-delivery-request",
    ariaLabel: "Read What to Include in a Shoreside Delivery Request",
    dateTime: "2026-08-13",
    dateLabel: "August 13, 2026",
    category: "Operations",
    readTime: "6 minute read",
    title: "What to Include in a Shoreside Delivery Request",
    description:
      "Six details that help a local pickup and vessel handoff move smoothly, from the item list and vendor information to access instructions and timing.",
  },
] as const;

export default function BlogPage() {
  const [latestPost, ...olderPosts] = posts;

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-grid" aria-hidden="true" />
        <div className="shell page-hero-inner">
          <p className="eyebrow eyebrow-light">FROM THE RIVERBANK</p>
          <h1>Six Fold Field Notes</h1>
          <p className="page-hero-copy">
            Practical guidance for planning shoreside pickups and deliveries
            that support commercial river operations.
          </p>
        </div>
      </section>

      <section className="section blog-listing">
        <div className="shell">
          <div className="section-heading split-heading">
            <div>
              <p className="eyebrow">LATEST ARTICLE</p>
              <h2>Useful Information. Straight From Shore.</h2>
            </div>
            <p>
              Clear, practical information for vessel crews, dispatchers, and
              operators working along the Mississippi River.
            </p>
          </div>

          <article className="blog-feature-card">
            <Link
              className="blog-card-image"
              href={latestPost.href}
              scroll={false}
              aria-label={latestPost.ariaLabel}
            >
              <Image
                src="/six-fold-cover.png"
                alt="Six Fold Solutions river delivery cover featuring a towboat and barges near Alton"
                fill
                sizes="(max-width: 1180px) 100vw, 1180px"
              />
            </Link>
            <div className="blog-card-copy">
              <div className="blog-meta">
                <time dateTime={latestPost.dateTime}>{latestPost.dateLabel}</time>
                <span>{latestPost.category}</span>
                <span>{latestPost.readTime}</span>
              </div>
              <h2>{latestPost.title}</h2>
              <p>{latestPost.description}</p>
              <div>
                <Link
                  className="btn btn-secondary"
                  href={latestPost.href}
                  scroll={false}
                >
                  Read the Article <span aria-hidden="true">-&gt;</span>
                </Link>
              </div>
            </div>
          </article>

          {olderPosts.map((post) => (
            <article key={post.href} className="blog-feature-card" style={{ marginTop: "2rem" }}>
              <Link
                className="blog-card-image"
                href={post.href}
                scroll={false}
                aria-label={post.ariaLabel}
              >
                <Image
                  src="/six-fold-cover.png"
                  alt="Six Fold Solutions river delivery cover featuring a towboat and barges near Alton"
                  fill
                  sizes="(max-width: 1180px) 100vw, 1180px"
                />
              </Link>
              <div className="blog-card-copy">
                <div className="blog-meta">
                  <time dateTime={post.dateTime}>{post.dateLabel}</time>
                  <span>{post.category}</span>
                  <span>{post.readTime}</span>
                </div>
                <h2>{post.title}</h2>
                <p>{post.description}</p>
                <div>
                  <Link className="btn btn-secondary" href={post.href} scroll={false}>
                    Read the Article <span aria-hidden="true">-&gt;</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
