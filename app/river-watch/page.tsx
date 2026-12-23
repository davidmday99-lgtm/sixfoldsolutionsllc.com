import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "River Watch | Official Navigation & River Conditions",
  description:
    "A practical source hub for Mississippi River stages, forecasts, navigation notices, channel conditions, and survey updates near Alton, Illinois.",
  alternates: { canonical: "/river-watch" },
  openGraph: {
    title: "River Watch | Official Navigation & River Conditions",
    description:
      "Official sources for Mississippi River stages, forecasts, navigation notices, channel conditions, and survey updates near Alton, Illinois.",
    url: "/river-watch",
  },
};

const sources = [
  {
    label: "River Stage & Forecast",
    title: "National Weather Service St. Louis River Summary",
    description:
      "Observed stages, 24-hour changes, and forecast information for Mississippi River points including Alton and Melvin Price Lock and Dam.",
    href: "https://forecast.weather.gov/product.php?issuedby=lsx&product=RVA&site=lsx",
    cadence: "Updated by NWS",
  },
  {
    label: "Channel Conditions",
    title: "USACE St. Louis Weekly Status Report",
    description:
      "A weekly overview of channel conditions, dredge status, marker status, stages, forecasts, navigation notices, and reported risks.",
    href: "https://www.mvs.usace.army.mil/Missions/Navigation/Status-Reports/",
    cadence: "Weekly",
  },
  {
    label: "Navigation Notices",
    title: "USACE Notices to Navigation Interests",
    description:
      "Active Corps notices for maintenance projects, hazards, restrictions, and other events affecting waterway navigation.",
    href: "https://ndc.ops.usace.army.mil/ords/f?p=107:1",
    cadence: "Change-driven",
  },
  {
    label: "Coast Guard Updates",
    title: "Broadcast Notices to Mariners",
    description:
      "Searchable Coast Guard notices for navigation hazards and events, with District 8 coverage for the inland river system.",
    href: "https://www.navcen.uscg.gov/broadcast-notice-to-mariners",
    cadence: "Change-driven",
  },
  {
    label: "Survey Updates",
    title: "USACE E-Hydro Survey Map",
    description:
      "USACE's map-based archive for available hydrographic surveys. A survey is a dated snapshot, not a vessel arrival schedule or navigation instruction.",
    href: "https://www.arcgis.com/apps/dashboards/4b8f2ba307684cf597617bf1b6d2f85d",
    cadence: "As posted",
  },
] as const;

const dailyChecks = [
  { date: "December 23, 2026", time: "6:35 AM CST", summary: "The latest official NWS St. Louis River Summary was issued December 22 at 7:00 AM CST and reports Alton 18.7 feet (down 0.2), Mel Price Lock and Dam 5.5 feet (down 0.7), and St. Louis 3.1 feet (down 1.1); these are prior-day published readings, not new December 23 conditions. The NWS Hydrologic Statement issued December 22 at 8:05 PM CST lists Mel Price Lock and Dam at 4.8 feet, with 4.7 and 4.5 feet forecast for December 23 and 24, and St. Louis at 3.1 feet, with 2.6 and 2.2 feet forecast. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard Heartland District 8 Broadcast Notices to Mariners were also reviewed. The USACE status page was unavailable through this review, and no newer Alton/Melvin Price local navigation notice was confirmed on the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis Hydrologic Statement", href: "https://marine.weather.gov/product.php?issuedby=LSX&product=RVS&site=NWS" },
  { date: "December 21, 2026", time: "6:32 AM CST", summary: "No material newer official Alton/Melvin Price condition update was confirmed during this morning review. The latest accessible NWS St. Louis River Summary was issued December 20 at 7:00 AM CST and reports Alton 19.4 feet (up 0.8), Mel Price Lock and Dam 5.7 feet (down 0.8), and St. Louis 4.2 feet (down 1.5); these are the latest published readings, not new December 21 conditions. The NWS Hydrologic Statement issued December 20 at 7:43 PM CST lists Mel Price Lock and Dam at 6.3 feet, with 6.3 and 6.1 feet forecast for December 21 and 22, and St. Louis at 4.6 feet, with 4.9 and 4.7 feet forecast. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard Heartland District 8 Broadcast Notices to Mariners were also reviewed. The USACE status page was unavailable through this review, and no newer Alton/Melvin Price local navigation notice was confirmed on the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis Hydrologic Statement", href: "https://marine.weather.gov/product.php?issuedby=LSX&product=RVS&site=NWS" },
  { date: "December 20, 2026", time: "6:26 AM CST", summary: "No material newer official Alton/Melvin Price condition update was confirmed during this morning review. The latest accessible NWS St. Louis River Summary was issued December 19 at 7:00 AM CST and reports Alton 18.6 feet (unchanged), Mel Price Lock and Dam 6.5 feet (down 0.7), and St. Louis 5.7 feet (down 1.1); these are the latest published readings, not new December 20 conditions. The NWS Hydrologic Statement issued December 19 at 7:36 PM CST lists Mel Price Lock and Dam at 5.7 feet, with 5.6 and 5.5 feet forecast for December 20 and 21, and St. Louis at 5.0 feet, with 4.3 and 4.0 feet forecast. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard Heartland District 8 Broadcast Notices to Mariners were also reviewed. The USACE status page was unavailable through this review, and no newer Alton/Melvin Price local navigation notice was confirmed on the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis Hydrologic Statement", href: "https://marine.weather.gov/product.php?issuedby=LSX&product=RVS&site=NWS" },
  { date: "December 18, 2026", time: "9:02 AM CST", summary: "The NWS St. Louis River Summary issued December 18 at 7:00 AM CST reports Alton 18.6 feet (down 0.3), Mel Price Lock and Dam 7.2 feet (down 0.1), and St. Louis 6.8 feet (down 0.1). The current NWS River Statement, issued at 8:08 AM CST, covers the Black River rather than Alton/Melvin Price. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard Heartland District 8 Broadcast Notices to Mariners were also reviewed. The USACE status page was unavailable through this review, and no newer Alton/Melvin Price local navigation notice was confirmed on the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis River Summary", href: "https://forecast.weather.gov/product.php?issuedby=lsx&product=RVA&site=lsx" },
  { date: "December 17, 2026", time: "6:31 AM CST", summary: "No material newer official Alton/Melvin Price condition update was confirmed during this morning review. The latest accessible NWS St. Louis River Summary was issued December 16 at 7:00 AM CST and reports Alton 19.2 feet (unchanged), Mel Price Lock and Dam 7.4 feet (up 0.2), and St. Louis 7.3 feet (up 0.1); these are the latest published readings, not new December 17 conditions. The NWS River Statement issued December 16 at 8:08 PM CST lists Mel Price Lock and Dam at 7.3 feet, with 7.2 and 6.9 feet forecast for December 17 and 18, and St. Louis at 7.0 feet, with 6.6 and 6.0 feet forecast. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard Heartland District 8 Broadcast Notices to Mariners were also reviewed. The USACE status page was unavailable through this review, and no newer Alton/Melvin Price local navigation notice was confirmed on the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis River Statement", href: "https://marine.weather.gov/product.php?issuedby=LSX&product=RVS&site=NWS" },
  { date: "December 16, 2026", time: "6:31 AM CST", summary: "The latest accessible NWS St. Louis River Summary was issued December 15 at 7:00 AM CST and reports Alton 19.2 feet (up 0.6), Mel Price Lock and Dam 7.3 feet (down 0.5), and St. Louis 7.2 feet (down 0.7); these are the latest published readings, not new December 16 conditions. The NWS Hydrologic Statement issued December 15 at 7:07 PM CST lists Mel Price Lock and Dam at 7.5 feet, with 7.3 and 7.1 feet forecast for December 16 and 17, and St. Louis at 7.1 feet, with 6.9 and 6.3 feet forecast. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard Heartland District 8 Broadcast Notices to Mariners were also reviewed. The USACE status page was unavailable through this review, and no newer Alton/Melvin Price local navigation notice was confirmed on the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis Hydrologic Statement", href: "https://marine.weather.gov/product.php?issuedby=LSX&product=RVS&site=NWS" },
  { date: "December 15, 2026", time: "6:26 AM CST", summary: "No material newer official Alton/Melvin Price condition update was confirmed during this morning review. The latest accessible NWS St. Louis River Summary was issued December 14 at 7:00 AM CST and reports Alton 18.7 feet (up 0.4), Mel Price Lock and Dam 7.8 feet (down 0.3), and St. Louis 7.9 feet (down 0.9); these are the latest published readings, not new December 15 conditions. The NWS St. Louis River Statement issued December 14 at 10:35 AM CST lists Mel Price Lock and Dam at 7.8 feet, with 7.5 and 7.1 feet forecast for December 15 and 16, and St. Louis at 7.8 feet, with 7.1 and 6.4 feet forecast. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard Heartland District 8 Broadcast Notices to Mariners were also reviewed. The USACE status page was unavailable through this review, and no newer Alton/Melvin Price local navigation notice was confirmed on the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis River Statement", href: "https://marine.weather.gov/product.php?issuedby=LSX&product=RVS&site=NWS" },
  { date: "December 14, 2026", time: "11:06 AM CST", summary: "No material newer official Alton/Melvin Price condition update was confirmed during this morning review. The latest accessible NWS St. Louis River Summary was issued December 12 at 7:00 AM CST and reports Alton 18.0 feet (up 0.3), Mel Price Lock and Dam 8.9 feet (down 0.7), and St. Louis 10.1 feet (down 0.8); these are the latest published readings, not new December 14 conditions. Today’s NWS St. Louis River Statement, issued at 8:28 AM CST, covers the Black River rather than Alton/Melvin Price. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard Heartland District 8 Broadcast Notices to Mariners were also reviewed. The USACE status page was unavailable through this review, and no newer Alton/Melvin Price local navigation notice was confirmed on the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis River Summary", href: "https://forecast.weather.gov/product.php?issuedby=lsx&product=RVA&site=lsx" },
  { date: "December 11, 2026", time: "4:22 PM CST", summary: "The NWS St. Louis River Summary issued December 11 at 7:00 AM CST reports Alton 17.7 feet (down 0.2), Mel Price Lock and Dam 9.6 feet (up 0.3), and St. Louis 10.9 feet (up 0.9). The NWS St. Louis River Statement issued at 10:55 AM CST lists Mel Price Lock and Dam at 9.6 feet, with 9.0 and 8.0 feet forecast for December 12 and 13, and St. Louis at 10.7 feet, with 10.3 and 8.5 feet forecast. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard Heartland District 8 Broadcast Notices to Mariners were also reviewed. The USACE pages returned access restrictions, and no newer Alton/Melvin Price local navigation notice was confirmed on the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis River Statement", href: "https://marine.weather.gov/product.php?issuedby=LSX&product=RVS&site=NWS" },
  { date: "December 10, 2026", time: "11:41 AM CST", summary: "The NWS St. Louis River Summary issued December 10 at 7:00 AM CST reports Alton 17.9 feet (up 0.3), Mel Price Lock and Dam 9.2 feet (down 0.2), and St. Louis 10.0 feet (down 0.1). The NWS St. Louis River Statement issued at 11:23 AM CST lists Mel Price Lock and Dam at 9.2 feet, with 8.8 and 8.2 feet forecast for December 11 and 12, and St. Louis at 9.9 feet, with 10.3 and 9.5 feet forecast. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard Heartland District 8 Broadcast Notices to Mariners were also reviewed. The status page was not accessible through this review, and no newer Alton/Melvin Price local navigation notice was confirmed in the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis River Statement", href: "https://marine.weather.gov/product.php?issuedby=LSX&product=RVS&site=NWS" },
  { date: "December 9, 2026", time: "8:54 AM CST", summary: "The NWS St. Louis River Summary issued December 9 at 7:00 AM CST reports Alton 17.6 feet (down 0.9), Mel Price Lock and Dam 9.4 feet (up 1.1), and St. Louis 10.1 feet (up 2.0). The NWS St. Louis River Statement was also reviewed; its latest accessible 7:50 AM CST issuance covers the Black River rather than Alton/Melvin Price. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard District 8 Broadcast Notices to Mariners were also reviewed. The status page returned an access restriction, and no newer Alton/Melvin Price local navigation notice was confirmed in the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis River Summary", href: "https://forecast.weather.gov/product.php?issuedby=lsx&product=RVA&site=lsx" },
  { date: "December 8, 2026", time: "10:29 AM CST", summary: "The NWS St. Louis River Summary issued December 8 at 7:00 AM CST reports Alton 18.5 feet (down 0.2), Mel Price Lock and Dam 8.3 feet (up 1.4), and St. Louis 8.2 feet (up 2.3). The NWS St. Louis River Statement issued December 8 at 10:00 AM CST lists Mel Price Lock and Dam at 8.3 feet, with 8.9 and 8.8 feet forecast for the next two days, and St. Louis at 8.0 feet, with 9.4 and 9.7 feet forecast. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard District 8 Broadcast Notices to Mariners were also reviewed. No newer Alton/Melvin Price local navigation notice was confirmed in the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis River Statement", href: "https://marine.weather.gov/product.php?issuedby=LSX&product=RVS&site=NWS" },
  { date: "December 6, 2026", time: "3:45 PM CST", summary: "The NWS St. Louis River Summary issued December 6 at 7:00 AM CST reports Alton 18.6 feet (down 0.1), Mel Price Lock and Dam 5.5 feet (unchanged), and St. Louis 3.7 feet (unchanged). The NWS St. Louis River Statement issued December 6 at 10:41 AM CST lists Mel Price Lock and Dam at 5.5 feet, with 6.1 and 8.0 feet in the next two forecast periods, and St. Louis at 3.6 feet, with 4.6 and 7.6 feet forecast. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard District 8 Broadcast Notices to Mariners were also reviewed. No newer Alton/Melvin Price local navigation notice was confirmed in the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis River Statement", href: "https://marine.weather.gov/product.php?issuedby=LSX&product=RVS&site=NWS" },
  { date: "December 4, 2026", time: "6:34 AM CST", summary: "The NWS St. Louis River Statement issued December 4 at 2:45 AM CST lists Mel Price Lock and Dam at 5.6 feet, with 5.6 feet forecast for the next day and 5.8 feet thereafter; it lists St. Louis at 4.0 feet, with 4.0 and 4.1 feet forecast. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard District 8 Broadcast Notices to Mariners were also reviewed. No newer Alton/Melvin Price local navigation notice was confirmed in the accessible official notice pages. These are dated planning context; official sources control.", source: "NWS St. Louis River Statement", href: "https://marine.weather.gov/product.php?issuedby=LSX&product=RVS&site=NWS" },
] as const;

const reviewedSources = [
  { name: "NWS St. Louis River Summary and Hydrologic Statement", detail: "Reviewed December 23, 2026 at 6:35 AM CST. The latest River Summary was issued December 22 at 7:00 AM CST and reports Alton 18.7 feet (down 0.2), Mel Price Lock and Dam 5.5 feet (down 0.7), and St. Louis 3.1 feet (down 1.1). The Hydrologic Statement issued December 22 at 8:05 PM CST lists Mel Price Lock and Dam at 4.8 feet, with 4.7 and 4.5 feet forecast for December 23 and 24, and St. Louis at 3.1 feet, with 2.6 and 2.2 feet forecast." },
  { name: "USACE St. Louis status and E-Hydro survey pages", detail: "Reviewed December 23, 2026 at 6:35 AM CST; the status page was unavailable through this review." },
  { name: "USACE Notices to Navigation Interests", detail: "Reviewed December 23, 2026 at 6:35 AM CST; no newer Alton/Melvin Price local item was confirmed in the accessible portal." },
  { name: "Coast Guard Heartland District 8 Broadcast Notices to Mariners", detail: "Checked December 23, 2026 at 6:35 AM CST; no newer Alton/Melvin Price local item was confirmed on the accessible search page." },
] as const;

export default function RiverWatchPage() {
  return (
    <>
      <section className="page-hero river-watch-hero">
        <div className="page-hero-grid" aria-hidden="true" />
        <div className="shell page-hero-inner">
          <p className="eyebrow eyebrow-light">OFFICIAL RIVER INFORMATION</p>
          <h1>River Watch</h1>
          <p className="page-hero-copy">
            A practical starting point for current Mississippi River information near Alton, Illinois.
          </p>
        </div>
      </section>

      <section className="section river-watch-intro">
        <div className="shell split-heading">
          <div>
            <p className="eyebrow">CHECK THE SOURCE</p>
            <h2>Current information changes on its own schedule.</h2>
          </div>
          <p>
            River conditions, channel activity, and notices can change independently. This page points to
            the official sources that crews, dispatchers, and shoreside teams can check before confirming a
            handoff window or discussing a current condition.
          </p>
        </div>

        <div className="shell river-watch-grid">
          {sources.map((source) => (
            <article className="river-watch-card" key={source.title}>
              <div className="river-watch-card-meta">
                <span>{source.label}</span>
                <span>{source.cadence}</span>
              </div>
              <h3>{source.title}</h3>
              <p>{source.description}</p>
              <a href={source.href} target="_blank" rel="noopener noreferrer">
                Open official source <span aria-hidden="true">-&gt;</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="river-watch-note">
        <div className="shell river-watch-note-grid">
          <div>
            <p className="eyebrow eyebrow-light">DAILY WATCH NOTES</p>
            <h2>Short updates. Clear sources.</h2>
          </div>
          <div>
            <p>
              <strong>Daily check: December 23, 2026 at 6:35 AM CST.</strong> The latest official NWS St. Louis River Summary was issued December 22 at 7:00 AM CST and reports Alton 18.7 feet (down 0.2), Mel Price Lock and Dam 5.5 feet (down 0.7), and St. Louis 3.1 feet (down 1.1); these are prior-day published readings, not new December 23 conditions. The NWS Hydrologic Statement issued December 22 at 8:05 PM CST lists Mel Price Lock and Dam at 4.8 feet, with 4.7 and 4.5 feet forecast for December 23 and 24, and St. Louis at 3.1 feet, with 2.6 and 2.2 feet forecast. USACE St. Louis status and E-Hydro survey pages, USACE Notices to Navigation Interests, and Coast Guard Heartland District 8 Broadcast Notices to Mariners were also reviewed. The USACE status page was unavailable through this review, and no newer Alton/Melvin Price local navigation notice was confirmed on the accessible official notice pages. These are dated planning context; official sources control.
            </p>
            <p>
              <strong>Sources reviewed:</strong>
            </p>
            <ul>
              {reviewedSources.map((source) => (
                <li key={source.name}>
                  <strong>{source.name}:</strong> {source.detail}
                </li>
              ))}
            </ul>
            <p>
              The <a href="https://forecast.weather.gov/product.php?issuedby=lsx&amp;product=RVA&amp;site=lsx" target="_blank" rel="noopener noreferrer">NWS river summary</a> supplies the gauge names and issuance time. River stages alone do not establish vessel access or a delivery window.
            </p>
            <p>
              <strong>Separate project context:</strong> USACE Memphis <a href="https://ndc.ops.usace.army.mil/ords/ntni/print_nav_notice?in_nav_notice_number=215659&amp;in_title_formatting=UB" target="_blank" rel="noopener noreferrer">Navigation Notice 215659</a>, issued November 19, 2026, lists a mat-sinking schedule across named Lower Mississippi and White River reaches and is effective until further notice. It is a source-linked planning reference, not a statement about a particular vessel, landing, or handoff window.
            </p>
            <p>
              This page receives a dated morning check every day. If no material official update is available,
              the page says that directly instead of treating older conditions as new. If a source has a newer
              update, the source itself controls.
            </p>
            <p>
              River Watch is general information, not navigation advice, a safety directive, or a promise
              about vessel access, timing, or delivery availability.
            </p>
          </div>
        </div>
      </section>

      <section className="section river-watch-history">
        <div className="shell">
          <div className="split-heading river-watch-history-heading">
            <div>
              <p className="eyebrow">ROLLING 14-DAY LOG</p>
              <h2>Recent daily checks, kept in view.</h2>
            </div>
            <p>
              The newest fourteen published checks stay here in reverse chronological order. Entries are dated
              snapshots of the source review, not live navigation directions or delivery commitments.
            </p>
          </div>
          <div className="river-watch-history-list">
            {dailyChecks.map((check) => (
              <article className="river-watch-history-item" key={check.date}>
                <div className="river-watch-history-date">
                  <time>{check.date}</time>
                  <span>{check.time}</span>
                </div>
                <p>{check.summary}</p>
                <a href={check.href} target="_blank" rel="noopener noreferrer">
                  {check.source} <span aria-hidden="true">-&gt;</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section river-watch-action">
        <div className="shell split-heading">
          <div>
            <p className="eyebrow">PLANNING A HANDOFF?</p>
            <h2>Bring the river context into the request.</h2>
          </div>
          <div>
            <p>
              Include the vessel or tow name, intended meeting area, timing range, and a current contact.
              That gives everyone a clearer starting point if conditions or schedules change.
            </p>
            <Link className="btn btn-secondary" href="/request-delivery" scroll={false}>
              Request Delivery <span aria-hidden="true">-&gt;</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
