import type { Metadata } from "next";
import Link from "next/link";

import {
  Dumbbell,
  Zap,
  Users,
  Heart,
  Clock,
  Apple,
  ArrowRight,
} from "lucide-react";
import Reveal from "@/components/site/Reveal";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Programs & Facilities — Fitness Anytime",
  description:
    "Six training programmes and world-class facilities — strength, HIIT, group classes, personal training, 24/7 access and nutrition coaching.",
};

const areas = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    summary:
      "Progressive, coach-designed programming across free weights, barbells and machines for every level.",
    points: [
      "Full free-weights floor with squat racks",
      "Plate-loaded and cable machines",
      "Beginner to advanced programming",
      "One-on-one form checks available",
    ],
  },
  {
    icon: Zap,
    title: "HIIT & Cardio",
    summary:
      "High-intensity interval training and dedicated cardio zones built for fat loss, endurance and conditioning.",
    points: [
      "Treadmills, rowers and assault bikes",
      "Coached HIIT sessions weekly",
      "Heart-rate zone training",
      "Interval programming for all fitness levels",
    ],
  },
  {
    icon: Users,
    title: "Group Classes",
    summary:
      "Over 20 weekly classes — yoga, spin, bootcamp and more — led by certified coaches in a motivating group setting.",
    points: [
      "Yoga & mobility sessions",
      "Spin and indoor cycling",
      "Bootcamp & functional fitness",
      "Class timetable updated weekly",
    ],
  },
  {
    icon: Heart,
    title: "Personal Training",
    summary:
      "One-on-one sessions with dedicated coaches who design every workout around your body and goals.",
    points: [
      "Initial fitness assessment included",
      "Fully customised training plan",
      "Weekly progress tracking",
      "Flexible scheduling — morning to late night",
    ],
  },
  {
    icon: Clock,
    title: "24/7 Access",
    summary:
      "Secure keycard access around the clock — train whenever it fits your life, not the other way around.",
    points: [
      "Keycard entry for all members",
      "Full equipment access at all hours",
      "CCTV-monitored for safety",
      "No staffed hours required",
    ],
  },
  {
    icon: Apple,
    title: "Nutrition Coaching",
    summary:
      "Practical, sustainable guidance on fuelling your training — no fad diets, no calorie obsession.",
    points: [
      "Personalised macro guidance",
      "Meal planning support",
      "Supplement advice without the upsell",
      "Bundled with PT packages or standalone",
    ],
  },
];

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs & Facilities"
        title="Six programmes. One place to do it all."
        intro="From your first session to your hundredth, every programme at Fitness Anytime is built to move you forward — with expert coaching and equipment that doesn't get in the way."
      />

      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="grid lg:grid-cols-2 gap-px bg-border">
            {areas.map((area, i) => (
              <Reveal key={area.title} delay={(i % 2) * 0.06}>
                <article className="bg-background p-10 md:p-12 h-full">
                  <div className="flex items-start gap-5 mb-6">
                    <div className="w-14 h-14 border border-gold/50 flex items-center justify-center shrink-0">
                      <area.icon
                        size={22}
                        className="text-gold"
                        strokeWidth={1.3}
                      />
                    </div>

                    <div className="min-w-0">
                      <div className="text-[0.65rem] tracking-[0.22em] uppercase text-gold mb-2">
                        0{i + 1}
                      </div>
                      <h2 className="text-3xl md:text-4xl">{area.title}</h2>
                    </div>
                  </div>

                  <p className="text-foreground/85 leading-relaxed mb-8">
                    {area.summary}
                  </p>

                  <ul className="space-y-3 mb-10">
                    {area.points.map((point) => (
                      <li
                        key={point}
                        className="flex gap-3 text-sm text-muted-foreground"
                      >
                        <span className="text-gold mt-2 w-3 h-px bg-gold shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-3 text-[0.78rem] tracking-[0.18em] uppercase text-gold hover:gap-5 transition-all"
                  >
                    Book a Free Trial
                    <ArrowRight size={14} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}