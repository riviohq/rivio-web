import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, Download, Handshake, MapPin } from "lucide-react";
import { AppleMark, PlayMark } from "@/components/StoreMarks";
import StoreCta from "@/components/StoreCta";
import {
  APP_STORE_URL_BUSINESS,
  APP_STORE_URL_USER,
  GOOGLE_PLAY_URL_BUSINESS,
  GOOGLE_PLAY_URL_USER,
} from "@/lib/storeUrls";
import { getPulsePageLastModified } from "@/lib/pulsePublicationDates";
import { SITE_URL } from "@/lib/siteContent";

const MEMBER_ICON = "https://rivio-glimps.s3.ap-south-1.amazonaws.com/rivio.png";
const PARTNER_ICON =
  "https://rivio-glimps.s3.ap-south-1.amazonaws.com/rivio_business.png";

const OG_IMAGE = MEMBER_ICON;

const pageUrl = `${SITE_URL}/pulse/`;

type ReleaseKind = "release" | "beta" | "milestone";

/** Each card gets a clean, on-brand cover built from gradients and the real app icons. */
type CoverVariant =
  | { variant: "venues" }
  | { variant: "dual-apps" }
  | { variant: "approved" }
  | { variant: "ios-beta" }
  | { variant: "android-beta" }
  | { variant: "launch" }
  | {
      variant: "member-update";
      badge: string;
      headline: string;
      subline: string;
      tags: string[];
    }
  | {
      variant: "partner-update";
      badge: string;
      headline: string;
      subline: string;
      tags: string[];
    };

const POST_COVER_HEIGHT = "h-48 md:h-52";

type GalleryShot = {
  src: string;
  alt: string;
  caption: string;
};

type ReleasePost = {
  iso: string;
  label: string;
  kind: ReleaseKind;
  title: string;
  summary: string;
  detail?: string;
  /** Short feature bullets shown under the summary. */
  highlights?: string[];
  whatsNext?: string;
  cover: CoverVariant;
  showStoreLinks?: boolean;
  /** e.g. Rivio App Release - 1.10.261001 */
  releaseName?: string;
  releaseVersion?: string;
  gallery?: GalleryShot[];
};

/** Newest first. Add new entries at the top and keep `lib/pulsePublicationDates.ts` in sync. */
const RELEASES: ReleasePost[] = [
  {
    iso: "2026-11-28",
    label: "November 28, 2026",
    kind: "release",
    title: "Visitors is live: record walk-ins, follow up on time, and see who joined",
    summary:
      "Rivio Partner now has Visitors — a simple way for your front desk to record walk-in enquiries, schedule follow-ups, keep date-wise remarks, and see which visitors went on to buy a pass at your business. Update Rivio Partner on the App Store or Google Play.",
    detail:
      "When someone visits to ask about your gym or studio, tap Add visitor and save their name, mobile, gender, an optional photo, a remark about the conversation, and a follow-up date. On that day Rivio Partner reminds you at 10 AM and 6 PM IST, and Follow-ups on the Dashboard turns red with a badge until you call back. Every call adds a dated remark to the visitor's follow-up history, so anyone on the desk can continue the conversation. When a visitor buys a pass at your business — in the app or as a cash pass at reception — Rivio marks them Purchased automatically and stops follow-ups; passes bought at other gyms never count. Visitors also get a Rivio member account and a service SMS so they can see their visit and passes in the Rivio app. Alongside Visitors, the Dashboard adds Expiring soon: passes ending in the next 7, 15, or 30 days with call and one-tap renew.",
    highlights: [
      "Add visitor: name, mobile, gender, optional photo, remark, and follow-up date",
      "Follow-up reminders at 10 AM and 6 PM IST on the due day",
      "Red Follow-up due badge on the Dashboard — opens Due, or Upcoming when nothing is due",
      "Tabs for All, Due, Upcoming, Purchased, and Not interested, with search and a 6-month date filter",
      "Date-wise follow-up history for every visitor",
      "Marked Purchased automatically when they buy a pass at your business; Mark as purchased by hand when needed",
      "Visitors get a Rivio account and a service SMS about their visit",
      "Expiring soon: passes ending in 7, 15, or 30 days with call and one-tap renew",
      "Smoother scrolling on list screens and updated Help & Support in both apps",
    ],
    whatsNext:
      "We are adding more desk insights on top of Visitors. Tell us what would help your team at partners@rivioapp.com.",
    cover: {
      variant: "partner-update",
      badge: "Rivio Partner · 28 Nov 2026",
      headline: "Visitors",
      subline: "Record walk-ins, follow up on time, see who joined",
      tags: ["Follow-ups", "Purchased", "Expiring soon"],
    },
    showStoreLinks: true,
  },
  {
    iso: "2026-11-09",
    label: "November 9, 2026",
    kind: "release",
    releaseName: "Rivio App Release - 1.10.261109",
    releaseVersion: "1.10.261109",
    title: "Add customer is live: onboard members and issue a cash pass from Rivio Partner",
    summary:
      "Shipping in Rivio Release 1.10.261109 on 9 November 2026. Rivio Partner can add a walk-in or existing member from the app, issue a cash pass, and jump into desk work from a new Front Desk on the Dashboard — live on the App Store and Google Play.",
    detail:
      "Partners open Add customer from My Customers or the Dashboard Front Desk, pick the venue, enter member details, choose a pass, and collect cash at the desk. If the phone is new, Rivio creates the member profile (photo optional). If the member already exists, Rivio only adds the pass and leaves name, photo, DOB, and gender unchanged — so a mistyped desk entry cannot overwrite their account. Welcome SMS can notify the member when your DLT template is live. Default lists are wider too: My Customers looks back 3 years, All Visits 3 months, and Expired Passes 1 year.",
    highlights: [
      "Add customer: onboard a member and issue a cash pass in one flow",
      "Existing members: pass only — profile, name, and photo stay as they are",
      "Optional profile photo for new members only",
      "Dashboard Front Desk: select your business, then open customers, visits, passes, wallet, or your space",
      "My Customers defaults to the last 3 years (active and past)",
      "All Visits defaults to the last 3 months; Expired Passes to the last 1 year",
      "Clearer alert when a pass already overlaps the dates you picked",
    ],
    whatsNext:
      "Welcome SMS rolls out with your approved MSG91 / DLT template. Questions? Write to partners@rivioapp.com.",
    cover: {
      variant: "partner-update",
      badge: "Release 1.10.261109 · 9 Nov 2026",
      headline: "Add customer",
      subline: "Onboard members and issue cash passes from the desk",
      tags: ["Front Desk", "Cash pass", "My Customers"],
    },
    showStoreLinks: true,
  },
  {
    iso: "2026-11-09",
    label: "November 9, 2026",
    kind: "release",
    releaseName: "Rivio App Release - 1.10.261109",
    releaseVersion: "1.10.261109",
    title: "Learn hub is live: gym, yoga, and AI Personal Trainer",
    summary:
      "Shipping in Rivio Release 1.10.261109 on 9 November 2026. Members get a swipeable Learn hub with separate Gym and Yoga tracks, clearer “learn how to” motion guides, and AI Personal Trainer — on the App Store and Google Play.",
    detail:
      "We replaced the single exercise catalog with a pager so you can train gym or yoga without mixing the two. Each track filters its own catalog, with yoga-specific motion mappings and animations where they help. “Learn how to” guidance sits with the moves you are practicing. AI Personal Trainer is available in the Rivio member app alongside the Learn hub.",
    highlights: [
      "Swipeable Learn hub with separate Gym and Yoga tracks",
      "Catalogs filtered for each track, with clearer motion guides",
      "“Learn how to” workout guidance in the app",
      "AI Personal Trainer in the Rivio member app",
      "Latest Expo SDK update for smoother performance on modern devices",
      "Payment checkout and day-to-day stability improvements",
    ],
    whatsNext:
      "We will keep improving Learn and AI coaching. Tell us what you want next at hi@rivioapp.com.",
    cover: {
      variant: "member-update",
      badge: "Release 1.10.261109 · 9 Nov 2026",
      headline: "Learn hub",
      subline: "Gym, yoga, and AI Personal Trainer",
      tags: ["Gym", "Yoga", "AI Trainer"],
    },
    showStoreLinks: true,
  },
  {
    iso: "2026-10-22",
    label: "October 22, 2026",
    kind: "release",
    title: "Smart door lock is live: unlock the gym with your Rivio pass",
    summary:
      "From 22 October 2026, Rivio Partner can connect a studio door (TTLock + Wi‑Fi gateway, or an HTTPS unlock link). Members with an active pass, staff pass, or paid day visit tap Unlock on the studio page — no extra app, no desk wait.",
    detail:
      "Partners open More → Door Lock Setup, connect TTLock (recommended) or a cloud unlock URL, run Test unlock at the door, then turn on Available for pass holders. Rivio logs every unlock in Recent activity (name, mobile, pass type, distance, IST time). Activity is stored on Rivio’s servers, not on the lock vendor. Staff passes can unlock outside public hours when you restrict members to opening hours. Setup guide: rivioapp.com/help/smart-door-lock/",
    highlights: [
      "Recommended: TTLock app lock + Wi‑Fi gateway (e.g. G2) on gym Wi‑Fi",
      "Or HTTPS unlock link for relays / access controllers (e.g. Shelly)",
      "Test unlock required before members see Unlock (safe go-live gate)",
      "Member Unlock on the studio page within ~50 m of the door",
      "First unlock of the day can mark attendance for pass holders",
      "Partner Recent activity: who unlocked, pass type, full mobile, distance",
      "Manage screen after setup: status, toggles, Edit lock, activity",
    ],
    whatsNext:
      "Full partner FAQ under Door Lock in Help & Support. Step-by-step: https://rivioapp.com/help/smart-door-lock/. Questions: partners@rivioapp.com.",
    cover: {
      variant: "partner-update",
      badge: "Now live · 22 Oct 2026",
      headline: "Smart door lock",
      subline: "Pass holders unlock at the door from the Rivio app",
      tags: ["TTLock", "Unlock link", "Activity"],
    },
    gallery: [
      {
        src: "/assets/smart-lock/partner-setup.png",
        alt: "Rivio Partner Door Lock Setup screen",
        caption: "Partner · Door Lock Setup",
      },
      {
        src: "/assets/smart-lock/partner-manage.png",
        alt: "Rivio Partner manage lock and recent activity",
        caption: "Partner · Manage & activity",
      },
      {
        src: "/assets/smart-lock/member-unlock.png",
        alt: "Rivio member app Unlock door button on studio page",
        caption: "Member · Unlock",
      },
      {
        src: "/assets/smart-lock/member-unlock-2.png",
        alt: "Rivio member ready to unlock near the gym door",
        caption: "Member · Near the door",
      },
    ],
    showStoreLinks: true,
  },
  {
    iso: "2026-10-01",
    label: "October 1, 2026",
    kind: "release",
    releaseName: "Rivio App Release - 1.10.261001",
    releaseVersion: "1.10.261001",
    title: "My Progress is live: workout tracking in the Rivio app",
    summary:
      "Shipping in Rivio App Release 1.10.261001 on 1 October 2026. Members get My Progress, a built-in workout tracker in the center dumbbell tab. Log training, review history, and see insights for any date range on the App Store and Google Play.",
    detail:
      "My Progress is separate from gym streaks. Streaks still come from check-ins at partner venues. Logged workouts are your personal training diary: sets, measurements, personal records, and charts scoped to the period you pick. Open Progress for overview and insights, Workout History for the last 7 days plus a calendar for older sessions, and New Entry to log exercises with weight, reps, duration, or distance.",
    highlights: [
      "Center tab (dumbbell): open My Progress anytime",
      "New Entry: exercises, sets, bodyweight, how you felt, and notes; today or a past date",
      "Workout History: last 7 days strip, calendar for older days, do-it-again or delete",
      "Progress insights: 7D, 1M, 3M, 6M, 1Y, All, or custom Dates",
      "Measurements and personal records filtered to the range you select",
      "Team tab on studio pages: see coaches and staff partners publish",
      "Gym streaks stay on check-ins; logged workouts stay in your diary",
    ],
    whatsNext:
      "My Progress is in active use. Tell us what you want next at hi@rivioapp.com. Updates land on Rivio Pulse.",
    cover: {
      variant: "member-update",
      badge: "Release 1.10.261001 · 1 Oct 2026",
      headline: "My Progress",
      subline: "Log sets, history, measurements, and insights in one tab",
      tags: ["New Entry", "History", "Insights"],
    },
    gallery: [
      {
        src: "/assets/progress/progress-overview.png",
        alt: "My Progress overview with insights and body-part progress",
        caption: "Progress overview",
      },
      {
        src: "/assets/progress/workout-history.png",
        alt: "Workout History with recent sessions and volume stats",
        caption: "Workout History",
      },
      {
        src: "/assets/progress/new-entry.png",
        alt: "New Entry form to start a workout from scratch or a past day",
        caption: "New Entry",
      },
      {
        src: "/assets/progress/log-sets.png",
        alt: "Logging sets, weight, and distance for an exercise",
        caption: "Log sets",
      },
    ],
    showStoreLinks: true,
  },
  {
    iso: "2026-09-29",
    label: "September 29, 2026",
    kind: "release",
    releaseName: "Rivio App Release - 1.10.261001",
    releaseVersion: "1.10.261001",
    title: "Manage Team is live for Rivio Partner",
    summary:
      "Part of Rivio App Release 1.10.261001. From 29 September 2026, Rivio Partner lets gym and studio owners add coaches and staff under Manage Team. Photos, roles, and bios show on the Team tab in the member app so people know who trains at your venue before they walk in.",
    detail:
      "Add professionals per location, upload a staff photo (stored separately from venue gallery images), set role or title, experience, bio, and achievements. Members open your studio page, tap Team, and can enlarge a photo. Removing someone soft-deletes their profile and clears their staff photo. Optional complimentary staff passes can be tied to a team mobile number from the same flow.",
    highlights: [
      "Manage Team: add coaches, trainers, and staff per venue",
      "Photo, name, role, rank, experience, bio, and achievements",
      "Team tab on the member app studio page for discovery and trust",
      "Staff pass status on partner Team list (active or pending signup)",
      "Optional complimentary staff passes linked to mobile numbers",
      "Remove staff to soft-delete the profile and delete the photo",
    ],
    whatsNext:
      "Keep Team profiles current as your floor changes. Questions? Write to partners@rivioapp.com.",
    cover: {
      variant: "partner-update",
      badge: "Release 1.10.261001 · 29 Sep 2026",
      headline: "Manage Team",
      subline: "Showcase coaches and staff on the member Team tab",
      tags: ["Staff photos", "Roles", "Staff passes"],
    },
    gallery: [
      {
        src: "/assets/team/partner-team-list.jpg",
        alt: "Rivio Partner Team list with coaches and staff pass status",
        caption: "Partner · Team list",
      },
      {
        src: "/assets/team/partner-add-member.jpg",
        alt: "Add team member form with photo, role, rank, and bio",
        caption: "Partner · Add member",
      },
      {
        src: "/assets/team/member-team-tab.jpg",
        alt: "Member app studio Team tab showing coaches and trainers",
        caption: "Member · Team tab",
      },
    ],
    showStoreLinks: true,
  },
  {
    iso: "2026-09-22",
    label: "September 22, 2026",
    kind: "release",
    title: "Pass renewals are live for Rivio members",
    summary:
      "You can renew a pass now without starting from scratch. If yours is still running, renew early. If it already ended, renew it and send the request to your studio from My Passes. Live on the App Store and Google Play from 22 September 2026.",
    detail:
      "We also made it easier to stay on top of ending memberships. You get a clearer last-day view of your plan and dates, plus notifications when something needs attention or your studio has an update. Small things, but they add up when you train a few times a week.",
    highlights: [
      "Renew early while a pass is still active, or renew after it expires",
      "Send the renewal request to your studio from My Passes",
      "See plan, dates and progress clearly when a pass is on its last day",
      "Get streak reminders and studio updates as notifications",
      "Profile and menu feel cleaner, with Profile Settings in one place",
      "Default cover photos that match your profile",
      "Quicker access to Profile, Leaderboard and Menu when you open the app",
    ],
    whatsNext:
      "We will keep improving renewals with our partner venues. Want a demo or met us at a fitness event? Write to partners@rivioapp.com.",
    cover: {
      variant: "member-update",
      badge: "Now live · 22 Sep 2026",
      headline: "Pass renewals",
      subline: "Renew early or after it ends, then send it to your studio",
      tags: ["My Passes", "Last-day card", "Alerts"],
    },
    showStoreLinks: true,
  },
  {
    iso: "2026-09-18",
    label: "September 18, 2026",
    kind: "release",
    title: "Better desk tools for Rivio Partner",
    summary:
      "A practical update for gym and studio owners. From 18 September 2026, Rivio Partner helps you find customers faster, accept a walk-in request with the amount or days you agree on, and lock wallet and earnings behind an owner passcode.",
    detail:
      "Front desk work moves quickly, so we focused on the basics partners ask for most: find a member, fix a pass date when something is off, and accept a request without friction. That is what shipped here.",
    highlights: [
      "My Customers: search and filter members at your venue",
      "Accept payment requests with editable amount and pass days, and see the end date before you confirm",
      "Owner passcode for wallet, earnings and sensitive settings",
      "Edit active pass dates inline when a plan needs a quick fix",
      "Clearer pass types for week, month, year, daily and custom durations",
      "Active passes show what is running now at your venue",
      "Customers and passes screens feel smoother day to day",
    ],
    whatsNext:
      "More desk tools and clearer payouts are next. If you run a gym or studio, write to partners@rivioapp.com and we can walk you through Rivio Partner.",
    cover: {
      variant: "partner-update",
      badge: "Now live · 18 Sep 2026",
      headline: "Desk tools for partners",
      subline: "Find customers, accept requests your way, lock earnings with a passcode",
      tags: ["My Customers", "Negotiate accept", "Passcode"],
    },
    showStoreLinks: true,
  },
  {
    iso: "2026-08-20",
    label: "August 20, 2026",
    kind: "milestone",
    title: "10 partner venues are now live across India",
    summary:
      "This is a big one for us. Ten gyms, studios and wellness centers across India are now live on Rivio and taking check-ins every day. Members can find them, walk in, scan the QR code and pay just for that day. No membership and no lock-in.",
    detail:
      "We built Rivio so people can stay fit without signing up for a whole year, and so venue owners can earn from walk-ins with almost no setup. Watching ten partners run it day after day tells us the idea holds up in the real world, not just on a slide.",
    whatsNext:
      "We are adding more venues city by city. If you run a gym or studio in India and want to be next, write to us at partners@rivioapp.com.",
    cover: { variant: "venues" },
    showStoreLinks: true,
  },
  {
    iso: "2026-07-22",
    label: "July 22, 2026",
    kind: "release",
    title: "Both apps are stable and live for everyone",
    summary:
      "Rivio and Rivio Partner are now stable and open to everyone on the App Store and Google Play. You get the same experience on iPhone and Android: find venues, top up your wallet and check in with a QR code. If you run a venue, you see your visits and payouts in one place.",
    detail:
      "We spent months testing with real gyms and real payments before we were comfortable calling it stable. This is the version we are proud to hand to anyone.",
    cover: { variant: "dual-apps" },
    showStoreLinks: true,
  },
  {
    iso: "2026-06-18",
    label: "June 18, 2026",
    kind: "release",
    title: "Both apps approved by Apple and Google",
    summary:
      "Apple and Google have approved both Rivio and Rivio Partner. That gave us the green light to go public across all four listings, two apps on two stores.",
    detail:
      "Store reviews look closely at payments, privacy and how an app behaves in everyday use, so getting both apps cleared on both platforms was a proud moment for the team.",
    cover: { variant: "approved" },
  },
  {
    iso: "2026-05-12",
    label: "May 12, 2026",
    kind: "beta",
    title: "App Store beta wrapped up",
    summary:
      "We finished our iOS beta for both apps. Testers went through the full flow, from their first wallet top-up to their first check-in and first payout, and told us where things felt confusing so we could fix them before launch.",
    cover: { variant: "ios-beta" },
  },
  {
    iso: "2026-04-14",
    label: "April 14, 2026",
    kind: "beta",
    title: "Play Store beta wrapped up",
    summary:
      "Our Android beta is done. We ran both apps across a wide mix of phones and focused on the two things people care about most: payments that do not fail, and a QR check-in that feels instant.",
    cover: { variant: "android-beta" },
  },
  {
    iso: "2026-03-10",
    label: "March 10, 2026",
    kind: "milestone",
    title: "Rivio is officially here",
    summary:
      "We introduced Rivio to the world at rivioapp.com. The site shares our story, explains how pay-per-day fitness works and gives gym and studio owners an easy way to reach us.",
    detail:
      "Launching on the web first gave us one clear home for everything Rivio while we finished testing both apps in the stores.",
    cover: { variant: "launch" },
  },
];

const kindStyles: Record<ReleaseKind, { pill: string }> = {
  release: {
    pill: "bg-emerald-50 text-emerald-800 ring-1 ring-emerald-200/80",
  },
  beta: {
    pill: "bg-amber-50 text-amber-900 ring-1 ring-amber-200/70",
  },
  milestone: {
    pill: "bg-slate-100 text-slate-800 ring-1 ring-slate-200/80",
  },
};

const kindLabel: Record<ReleaseKind, string> = {
  release: "Release",
  beta: "Beta",
  milestone: "Milestone",
};

function PulseGallery({
  shots,
  tone = "member",
}: {
  shots: GalleryShot[];
  tone?: "member" | "partner";
}) {
  const frameRing =
    tone === "partner"
      ? "ring-amber-200/80 shadow-amber-900/10"
      : "ring-emerald-200/80 shadow-emerald-900/10";
  const captionTone =
    tone === "partner" ? "text-amber-900/80" : "text-emerald-900/80";

  return (
    <div className="mt-6">
      <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#86868b]">
        In the app
      </p>
      <div className="-mx-5 overflow-x-auto px-5 pb-2 md:-mx-6 md:px-6 [scrollbar-width:thin]">
        <ul
          className={`flex snap-x snap-mandatory gap-4 ${
            shots.length >= 4 ? "min-w-max md:grid md:min-w-0 md:grid-cols-4 md:gap-3" : "min-w-max md:grid md:min-w-0 md:grid-cols-3 md:gap-4"
          }`}
        >
          {shots.map((shot) => (
            <li
              key={shot.src}
              className="w-[148px] shrink-0 snap-center sm:w-[168px] md:w-auto"
            >
              <figure className="h-full">
                <div
                  className={`overflow-hidden rounded-[1.35rem] bg-[#0f172a] p-1.5 shadow-lg ring-1 ${frameRing}`}
                >
                  <div className="overflow-hidden rounded-[1.05rem] bg-white">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      width={390}
                      height={844}
                      className="h-auto w-full object-cover object-top"
                      sizes="(max-width: 768px) 168px, 180px"
                    />
                  </div>
                </div>
                <figcaption
                  className={`mt-2.5 text-center text-[12px] font-semibold ${captionTone}`}
                >
                  {shot.caption}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/** Shared layout for member/partner update covers — height grows so badges are never clipped. */
function UpdateCoverShell({
  tone,
  badge,
  headline,
  subline,
  tags,
  iconSrc,
  iconAlt,
}: {
  tone: "member" | "partner";
  badge: string;
  headline: string;
  subline: string;
  tags: string[];
  iconSrc: string;
  iconAlt: string;
}) {
  const isPartner = tone === "partner";
  return (
    <div
      className={`relative flex w-full overflow-hidden ${
        isPartner
          ? "bg-gradient-to-br from-amber-400 via-orange-500 to-slate-900"
          : "bg-gradient-to-br from-emerald-600 via-teal-600 to-slate-900"
      }`}
    >
      <div
        className={`absolute inset-0 ${
          isPartner
            ? "bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.28),transparent_45%),radial-gradient(circle_at_20%_80%,rgba(251,191,36,0.35),transparent_40%)]"
            : "bg-[radial-gradient(circle_at_15%_30%,rgba(255,255,255,0.2),transparent_45%),radial-gradient(circle_at_85%_70%,rgba(16,185,129,0.35),transparent_40%)]"
        }`}
        aria-hidden
      />
      <div className="relative z-10 flex w-full flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-6 sm:py-6 md:px-10 md:py-7">
        <div className="min-w-0 flex-1 text-left text-white">
          <span
            className={`inline-flex max-w-full items-center rounded-full px-2.5 py-1 text-[10px] font-bold uppercase leading-snug tracking-[0.08em] ring-1 sm:px-3 sm:text-[11px] sm:tracking-[0.12em] ${
              isPartner
                ? "bg-white/18 text-amber-50 ring-white/30"
                : "bg-white/15 text-emerald-50 ring-white/25"
            }`}
          >
            {badge}
          </span>
          <p className="mt-2.5 text-xl font-semibold leading-tight tracking-tight sm:mt-3 sm:text-2xl md:text-3xl">
            {headline}
          </p>
          <p
            className={`mt-1 max-w-md text-sm font-medium sm:text-base ${
              isPartner ? "text-amber-50/95" : "text-emerald-50/90"
            }`}
          >
            {subline}
          </p>
          <div className="mt-3 flex flex-wrap gap-2 sm:mt-4">
            {tags.map((tag) => (
              <span
                key={tag}
                className={`rounded-full px-2.5 py-1 text-[11px] font-semibold text-white ring-1 ${
                  isPartner
                    ? "bg-white/14 ring-white/25"
                    : "bg-white/12 ring-white/20"
                }`}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="relative mx-auto shrink-0 sm:mx-0">
          <div
            className={`absolute -inset-3 rounded-[1.75rem] blur-xl ${
              isPartner ? "bg-amber-200/30" : "bg-emerald-300/25"
            }`}
            aria-hidden
          />
          <Image
            src={iconSrc}
            alt={iconAlt}
            width={128}
            height={128}
            className={`relative h-16 w-16 rounded-[1.1rem] shadow-2xl ring-2 sm:h-24 sm:w-24 sm:rounded-[1.35rem] md:h-28 md:w-28 ${
              isPartner ? "ring-white/45" : "ring-white/40"
            }`}
            priority
          />
        </div>
      </div>
    </div>
  );
}

function PostCover({ cover }: { cover: CoverVariant }) {
  if (cover.variant === "member-update") {
    return (
      <UpdateCoverShell
        tone="member"
        badge={cover.badge}
        headline={cover.headline}
        subline={cover.subline}
        tags={cover.tags}
        iconSrc={MEMBER_ICON}
        iconAlt="Rivio: Gym, Yoga & Sports app icon"
      />
    );
  }

  if (cover.variant === "partner-update") {
    return (
      <UpdateCoverShell
        tone="partner"
        badge={cover.badge}
        headline={cover.headline}
        subline={cover.subline}
        tags={cover.tags}
        iconSrc={PARTNER_ICON}
        iconAlt="Rivio: Partner & Business app icon"
      />
    );
  }

  if (cover.variant === "venues") {
    return (
      <div
        className={`relative flex w-full items-center justify-center overflow-hidden bg-gradient-to-br from-emerald-500 via-emerald-600 to-teal-700 ${POST_COVER_HEIGHT}`}
      >
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(255,255,255,0.28),transparent_55%)]"
          aria-hidden
        />
        <div className="relative z-10 flex items-center gap-5 text-white">
          <span className="text-6xl font-bold leading-none tracking-tight md:text-7xl">
            10
          </span>
          <div className="text-left">
            <p className="text-xl font-semibold leading-tight md:text-2xl">
              Partner venues
            </p>
            <p className="text-base font-medium text-white/90">live across India</p>
            <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-1 text-xs font-medium text-white ring-1 ring-white/25">
              <MapPin className="h-3.5 w-3.5" />
              Gyms, studios &amp; wellness
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (cover.variant === "dual-apps") {
    return (
      <div className={`relative flex w-full overflow-hidden ${POST_COVER_HEIGHT}`}>
        <div className="flex flex-1 flex-col items-center justify-center bg-gradient-to-br from-emerald-100/90 via-emerald-50 to-white">
          <Image
            src={MEMBER_ICON}
            alt="Rivio: Gym, Yoga & Sports"
            width={112}
            height={112}
            className="h-20 w-20 rounded-2xl shadow-lg ring-2 ring-white/80 md:h-24 md:w-24"
          />
          <p className="mt-3 max-w-[10rem] text-center text-[10px] font-semibold uppercase tracking-wide text-emerald-900/80">
            Rivio: Gym, Yoga &amp; Sports
          </p>
        </div>
        <div className="flex w-px shrink-0 bg-gradient-to-b from-transparent via-black/10 to-transparent" />
        <div className="flex flex-1 flex-col items-center justify-center bg-gradient-to-bl from-amber-100/90 via-amber-50/90 to-white">
          <Image
            src={PARTNER_ICON}
            alt="Rivio: Partner & Business App"
            width={112}
            height={112}
            className="h-20 w-20 rounded-2xl shadow-lg ring-2 ring-white/80 md:h-24 md:w-24"
          />
          <p className="mt-3 max-w-[11rem] text-center text-[10px] font-semibold uppercase tracking-wide text-amber-950/80">
            Rivio: Partner &amp; Business App
          </p>
        </div>
      </div>
    );
  }

  if (cover.variant === "approved") {
    return (
      <div
        className={`relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 ${POST_COVER_HEIGHT}`}
      >
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(16,185,129,0.28),transparent_55%)]"
          aria-hidden
        />
        <div className="relative z-10 flex items-center gap-5">
          <Image
            src={MEMBER_ICON}
            alt="Rivio app icon"
            width={72}
            height={72}
            className="h-16 w-16 rounded-2xl shadow-xl ring-2 ring-white/15"
          />
          <Image
            src={PARTNER_ICON}
            alt="Rivio Partner app icon"
            width={72}
            height={72}
            className="h-16 w-16 rounded-2xl shadow-xl ring-2 ring-amber-200/25"
          />
        </div>
        <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-emerald-400/30">
          <CheckCircle className="h-4 w-4" />
          Approved on App Store &amp; Google Play
        </span>
      </div>
    );
  }

  if (cover.variant === "ios-beta") {
    return (
      <div
        className={`relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 ${POST_COVER_HEIGHT}`}
      >
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(255,255,255,0.16),transparent_55%)]"
          aria-hidden
        />
        <div className="relative z-10 flex items-center gap-5">
          <Image
            src={MEMBER_ICON}
            alt="Rivio app icon"
            width={72}
            height={72}
            className="h-16 w-16 rounded-2xl shadow-xl ring-2 ring-white/15"
          />
          <Image
            src={PARTNER_ICON}
            alt="Rivio Partner app icon"
            width={72}
            height={72}
            className="h-16 w-16 rounded-2xl shadow-xl ring-2 ring-white/15"
          />
        </div>
        <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20">
          <AppleMark className="h-4 w-4" />
          App Store beta
        </span>
      </div>
    );
  }

  if (cover.variant === "android-beta") {
    return (
      <div
        className={`relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 ${POST_COVER_HEIGHT}`}
      >
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(1,135,95,0.4),transparent_50%)]"
          aria-hidden
        />
        <div className="relative z-10 flex items-center gap-5">
          <Image
            src={MEMBER_ICON}
            alt="Rivio app icon on Android"
            width={72}
            height={72}
            className="h-16 w-16 rounded-2xl shadow-xl ring-2 ring-white/15"
          />
          <Image
            src={PARTNER_ICON}
            alt="Rivio Partner app icon on Android"
            width={72}
            height={72}
            className="h-16 w-16 rounded-2xl shadow-xl ring-2 ring-amber-200/25"
          />
        </div>
        <span className="relative z-10 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white ring-1 ring-white/20">
          <PlayMark className="h-4 w-4 text-emerald-400" />
          Google Play beta
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] ${POST_COVER_HEIGHT}`}
    >
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(16,185,129,0.2),transparent_45%)]"
        aria-hidden
      />
      <Image
        src="/logos/rivio-user-dark.svg"
        alt="Rivio wordmark"
        width={160}
        height={48}
        className="relative z-10 h-10 w-auto opacity-95 md:h-12"
      />
      <p className="relative z-10 mt-3 text-sm font-medium tracking-wide text-emerald-400/95">
        rivioapp.com
      </p>
    </div>
  );
}

export const metadata: Metadata = {
  title: "Rivio Pulse: news, updates and milestones",
  description:
    "What is happening at Rivio. Product updates, new partner venues, and honest notes on releases for the Rivio and Rivio Partner apps on the App Store and Google Play.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "Rivio Pulse",
    description:
      "News, product updates and milestones from Rivio. New venues, releases and what we are building next.",
    type: "website",
    url: pageUrl,
    siteName: "RIVIO",
    images: [{ url: OG_IMAGE, width: 512, height: 512, alt: "Rivio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rivio Pulse",
    description: "News, updates and milestones from Rivio, newest first.",
    images: [OG_IMAGE],
  },
};

function PulseJsonLd() {
  const payload = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": pageUrl,
    url: pageUrl,
    name: "Rivio Pulse",
    dateModified: getPulsePageLastModified().toISOString(),
    isPartOf: { "@id": `${SITE_URL}/#website` },
    description:
      "News, product updates and milestones for Rivio, and release notes for the Rivio and Rivio Partner apps on the App Store and Google Play.",
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}

export default function PulsePage() {
  return (
    <>
      <PulseJsonLd />
      <div className="min-h-screen bg-[#fbfbfd] text-[#1d1d1f]">
        <div className="relative overflow-hidden border-b border-black/[0.06] bg-gradient-to-b from-white via-[#f5f5f7] to-[#fbfbfd]">
          <div
            className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-400/[0.12] blur-3xl"
            aria-hidden
          />
          <div className="relative mx-auto max-w-3xl px-4 pb-12 pt-28 text-center md:pb-16 md:pt-32">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-emerald-600">
              Rivio Pulse
            </p>
            <h1 className="text-4xl font-semibold tracking-[-0.03em] text-[#1d1d1f] md:text-5xl">
              Rivio Pulse
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-[#6e6e73] md:text-xl">
              This is where we share what is happening at Rivio. New features,
              milestones, new venues, and honest notes on what we are building
              next. Newest first.
            </p>
            <div className="mx-auto mt-6 flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl border border-black/[0.06] bg-white/80 px-3 py-2.5 text-sm text-[#3f3f46] shadow-sm backdrop-blur sm:inline-flex sm:rounded-full sm:px-4 sm:py-2">
              <span className="font-semibold text-[#1d1d1f]">
                Rivio App Release
              </span>
              <span className="hidden text-[#c7c7cc] sm:inline" aria-hidden>
                ·
              </span>
              <span className="font-mono text-[13px] font-semibold tabular-nums text-emerald-700">
                1.10.261109
              </span>
              <span className="hidden text-[#c7c7cc] sm:inline" aria-hidden>
                ·
              </span>
              <time dateTime="2026-11-09" className="text-[#6e6e73]">
                9 Nov 2026
              </time>
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 pb-24 pt-10 md:pt-14">
          <div className="mb-10 flex flex-col gap-4 border-b border-black/[0.06] pb-8 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold text-[#1d1d1f] md:text-xl">
                The story so far
              </h2>
              <p className="mt-1 text-sm text-[#86868b]">
                {RELEASES.length} updates and counting
              </p>
            </div>
            <Link
              href="/download/"
              className="inline-flex w-fit shrink-0 items-center justify-center rounded-full bg-[#1d1d1f] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-black"
            >
              Download the apps
            </Link>
          </div>

          <div className="flex flex-col gap-10 md:gap-12">
            {RELEASES.map((post, index) => {
              const styles = kindStyles[post.kind];
              const isFirst = index === 0;

              return (
                <article
                  key={post.iso}
                  className={`overflow-hidden rounded-2xl border border-black/[0.06] bg-white shadow-[0_2px_32px_-12px_rgba(0,0,0,0.1)] transition-shadow duration-300 hover:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.12)] ${
                    isFirst ? "ring-1 ring-emerald-500/12" : ""
                  }`}
                >
                  <PostCover cover={post.cover} />

                  <div className="flex flex-wrap items-center gap-3 border-b border-black/[0.05] bg-[#fafafa]/90 px-5 py-4 md:px-6">
                    <time
                      dateTime={post.iso}
                      className="text-sm font-semibold tabular-nums text-[#1d1d1f]"
                    >
                      {post.label}
                    </time>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${styles.pill}`}
                    >
                      {kindLabel[post.kind]}
                    </span>
                    {post.releaseVersion ? (
                      <span className="rounded-full bg-[#1d1d1f] px-2.5 py-0.5 font-mono text-[11px] font-semibold tabular-nums tracking-tight text-white">
                        {post.releaseVersion}
                      </span>
                    ) : null}
                    {post.releaseName ? (
                      <span className="w-full text-[12px] font-medium text-[#86868b] sm:ml-auto sm:w-auto sm:text-right">
                        {post.releaseName}
                      </span>
                    ) : null}
                  </div>

                  <div className="px-5 py-6 md:px-6 md:py-7">
                    <h3 className="text-xl font-semibold tracking-tight text-[#1d1d1f] md:text-2xl">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#6e6e73] md:text-[17px]">
                      {post.summary}
                    </p>
                    {post.detail ? (
                      <p className="mt-4 text-[15px] leading-relaxed text-[#86868b] md:text-[16px]">
                        {post.detail}
                      </p>
                    ) : null}

                    {post.highlights && post.highlights.length > 0 ? (
                      <ul className="mt-5 space-y-2.5 rounded-xl border border-black/[0.05] bg-[#fafafa] px-4 py-4 md:px-5">
                        {post.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex gap-2.5 text-[14px] leading-snug text-[#3f3f46] md:text-[15px]"
                          >
                            <CheckCircle
                              className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                              aria-hidden
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {post.gallery && post.gallery.length > 0 ? (
                      <PulseGallery
                        shots={post.gallery}
                        tone={
                          post.cover.variant === "partner-update"
                            ? "partner"
                            : "member"
                        }
                      />
                    ) : null}

                    {post.whatsNext ? (
                      <div className="mt-6 rounded-xl border border-emerald-100 bg-emerald-50/40 px-4 py-4 md:px-5">
                        <p className="text-xs font-bold uppercase tracking-wider text-emerald-800/90">
                          What&apos;s next
                        </p>
                        <p className="mt-2 text-[15px] leading-relaxed text-[#3f3f46]">
                          {post.whatsNext}
                        </p>
                      </div>
                    ) : null}

                    {post.showStoreLinks ? (
                      <div className="mt-8 space-y-8 border-t border-black/[0.06] pt-8">
                        <section aria-labelledby={`stores-member-${post.iso}`}>
                          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <div className="relative shrink-0 rounded-xl bg-[#f5f5f7] p-1.5 ring-1 ring-black/[0.06]">
                              <Image
                                src={MEMBER_ICON}
                                alt=""
                                width={44}
                                height={44}
                                className="h-11 w-11 rounded-lg"
                              />
                            </div>
                            <div>
                              <h4
                                id={`stores-member-${post.iso}`}
                                className="text-base font-semibold text-[#1d1d1f]"
                              >
                                Rivio: Gym, Yoga &amp; Sports
                              </h4>
                              <p className="text-xs text-[#86868b]">
                                For members. Pay per day, check in with QR.
                              </p>
                            </div>
                          </div>
                          <div className="max-w-lg">
                            <StoreCta
                              links={{ ios: APP_STORE_URL_USER, android: GOOGLE_PLAY_URL_USER }}
                              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#1d1d1f] text-sm font-semibold text-white transition hover:bg-black"
                            >
                              <Download className="h-4 w-4" />
                              Get the App
                            </StoreCta>
                          </div>
                        </section>

                        <section aria-labelledby={`stores-partner-${post.iso}`}>
                          <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                            <div className="relative shrink-0 rounded-xl bg-[#fffbeb] p-1.5 ring-1 ring-amber-200/60">
                              <Image
                                src={PARTNER_ICON}
                                alt=""
                                width={44}
                                height={44}
                                className="h-11 w-11 rounded-lg"
                              />
                            </div>
                            <div>
                              <h4
                                id={`stores-partner-${post.iso}`}
                                className="text-base font-semibold text-[#1d1d1f]"
                              >
                                Rivio: Partner &amp; Business App
                              </h4>
                              <p className="text-xs text-[#86868b]">
                                For venues. See visits and payouts in one place.
                              </p>
                            </div>
                          </div>
                          <div className="max-w-lg">
                            <StoreCta
                              links={{ ios: APP_STORE_URL_BUSINESS, android: GOOGLE_PLAY_URL_BUSINESS }}
                              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-amber-500 text-sm font-semibold text-white transition hover:bg-amber-600"
                            >
                              <Handshake className="h-4 w-4" />
                              Partner with App
                            </StoreCta>
                          </div>
                        </section>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </div>

          <p className="mt-12 text-center text-sm text-[#86868b]">
            Questions or press? Use{" "}
            <Link href="/" className="font-medium text-emerald-600 hover:underline">
              Contact
            </Link>{" "}
            on the homepage, or head{" "}
            <Link
              href="/"
              className="font-medium text-emerald-600 underline-offset-4 hover:underline"
            >
              home
            </Link>
            .
          </p>
        </div>
      </div>
    </>
  );
}
