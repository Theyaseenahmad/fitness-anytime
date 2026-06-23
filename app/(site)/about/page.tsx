import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

import CoachImg from "@/assets/author.webp";

import { ArrowRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";

export const metadata: Metadata = {
  title: "About — Fitness Anytime",
  description:
    "Meet the coaches and philosophy behind Fitness Anytime — a gym built around real people getting real results.",
};

const milestones = [
  {
    year: "2020",
    title: "Doors Open",
    desc: "Fitness Anytime launched with 800 sq ft, two coaches, and a waiting list on day one.",
  },
  {
    year: "2021",
    title: "24/7 Access Introduced",
    desc: "Keycard access extended to all members — the gym that never closes.",
  },
  {
    year: "2022",
    title: "200 Members",
    desc: "Community grew to 200 active members across all fitness levels and goals.",
  },
  {
    year: "2024",
    title: "New Training Wing",
    desc: "Expanded floor space with a dedicated functional training and HIIT zone.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Fitness Anytime"
        title="A gym built around people, not memberships."
        intro="Since 2020, we've helped hundreds of members build strength, consistency and confidence — one session at a time."
      />

      {/* PHILOSOPHY + COACH IMAGE */}
      <section className="py-24 md:py-32">
        <div className="container-x grid lg:grid-cols-12 gap-14 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative">
                <div className="absolute -inset-4 border border-gold/40 -z-10" />
                <Image
                  src={CoachImg}
                  alt="Head coach at Fitness Anytime"
                  width={1024}
                  height={1024}
                  className="w-full grayscale-[15%]"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal>
              <div className="eyebrow mb-5 flex items-center gap-3">
                <span className="gold-rule" />
                Our Philosophy
              </div>

              <h2 className="text-4xl md:text-5xl leading-tight mb-8">
                No shortcuts.{" "}
                <span className="italic text-gold">No excuses.</span>{" "}
                Just progress.
              </h2>

              <div className="space-y-5 text-foreground/85 leading-relaxed">
                <p>
                  Fitness Anytime was built on a simple idea — that great
                  training should not be reserved for elite athletes or
                  expensive private studios. Every person who walks through our
                  doors deserves expert coaching, quality equipment, and a
                  community that shows up for them.
                </p>

                <p>
                  We do not believe in quick fixes or fad programmes. Our
                  coaches design training around your body, your schedule, and
                  your actual goals — then hold you accountable to them. Progress
                  here is measured in months, not days.
                </p>

                <p>
                  Whether you are picking up a barbell for the first time or
                  training for your next competition, this is a place where you
                  belong and where you will be pushed to be better.
                </p>
              </div>

              <Link
                href="/contact"
                className="mt-10 inline-flex items-center gap-3 text-sm tracking-[0.18em] uppercase text-gold hover:gap-5 transition-all"
              >
                Book a Free Trial
                <ArrowRight size={14} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* MILESTONES */}
      <section className="py-24 md:py-32 border-t border-border bg-card/30">
        <div className="container-x">
          <Reveal>
            <div className="eyebrow mb-5 flex items-center gap-3">
              <span className="gold-rule" />
              Our Journey
            </div>

            <h2 className="text-4xl md:text-5xl leading-tight max-w-2xl">
              Six years of{" "}
              <span className="italic text-gold">showing up.</span>
            </h2>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 0.05}>
                <div className="bg-background p-10 h-full">
                  <div className="font-serif text-5xl text-gold mb-6">
                    {m.year}
                  </div>
                  <h3 className="text-xl mb-3">{m.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Consistency",
                desc: "Results come from showing up — we build habits, not hype.",
              },
              {
                title: "Expertise",
                desc: "Every coach is certified, experienced, and invested in your progress.",
              },
              {
                title: "Community",
                desc: "A gym where members know your name and celebrate your wins.",
              },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="border-t border-gold/40 pt-6">
                  <h3 className="text-2xl mb-3">{v.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {v.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}