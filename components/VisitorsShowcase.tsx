"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ClipboardList,
  BellRing,
  MessagesSquare,
  BadgeCheck,
  ListFilter,
  CalendarClock,
} from "lucide-react";

const HIGHLIGHTS = [
  {
    icon: ClipboardList,
    title: "Record every walk-in",
    text: "Name, mobile, gender, optional photo, and a remark — saved in seconds at reception.",
  },
  {
    icon: BellRing,
    title: "Follow-up reminders",
    text: "Pick a follow-up date and Rivio Partner reminds you at 10 AM and 6 PM IST on the day.",
  },
  {
    icon: MessagesSquare,
    title: "Date-wise remarks",
    text: "Every call and conversation stays in a dated follow-up history your whole team can read.",
  },
  {
    icon: BadgeCheck,
    title: "Marked purchased automatically",
    text: "When a visitor buys a pass at your business, they move to Purchased and follow-ups stop.",
  },
  {
    icon: ListFilter,
    title: "Due, Upcoming, Purchased",
    text: "Clear tabs with counts, search, and a date filter — opens on what needs attention today.",
  },
  {
    icon: CalendarClock,
    title: "Expiring soon",
    text: "See passes ending in the next 7, 15, or 30 days, then call or renew in one tap.",
  },
];

export default function VisitorsShowcase() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <section
      id="visitors"
      ref={ref}
      className="py-16 md:py-24 bg-[#f5f5f7] border-b border-black/[0.06]"
      aria-labelledby="visitors-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-10 md:mb-14"
        >
          <p className="text-amber-600 font-semibold text-sm tracking-wide uppercase mb-3">
            New in Rivio Partner
          </p>
          <h2
            id="visitors-heading"
            className="text-3xl md:text-5xl font-semibold text-[#1d1d1f] tracking-[-0.02em] mb-4"
          >
            Visitors &amp; follow-ups.
          </h2>
          <p className="text-lg md:text-xl text-[#86868b] leading-relaxed">
            Turn enquiries into members. Record walk-ins at the front desk, schedule follow-ups,
            keep date-wise remarks, and see who went on to buy a pass at your business.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-10">
          {HIGHLIGHTS.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 12 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.05 * index }}
                className="rounded-2xl p-5 md:p-6 bg-white border border-black/[0.05]"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-500/15 text-amber-700 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-[#1d1d1f] mb-2">{item.title}</h3>
                <p className="text-sm text-[#6e6e73] leading-relaxed">{item.text}</p>
              </motion.article>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/pulse/"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#1d1d1f] text-white font-medium hover:bg-black transition-colors"
          >
            Read the update on Pulse
          </Link>
          <Link
            href="/business/support/"
            className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-black/10 text-[#1d1d1f] font-medium hover:bg-white transition-colors"
          >
            Visitors FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}
