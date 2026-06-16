import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

// import { PageHero } from "@/components/site/PageHero";
// import { Reveal } from "@/components/site/Reveal";
import HishamImg from "@/assets/Hisham.png";

import { ArrowRight } from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";

export const metadata: Metadata = {
  title: "About — Hisham & Associates",
  description:
    "Learn about the philosophy, history and values that define Hisham & Associates, a distinguished Delhi-based legal chambers.",
};

const milestones = [
  {
    year: "2024",
    title: "Chambers Established",
    desc: "Founded after enrolment with the Bar Council of Delhi.",
  },
  {
    year: "2026",
    title: "Commercial Practice",
    desc: "Expansion into commercial and corporate dispute resolution.",
  },
  {
    year: "2025",
    title: "High Court Bench",
    desc: "Regular appearances before the Hon'ble High Court.",
  },
  {
    year: "2027",
    title: "Associate Team",
    desc: "Three advocates supporting trial, advisory and research desks.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Chambers"
        title="A practice built on principle, prepared for every brief."
        intro="Since 2024, we have stood beside individuals, families and enterprises — offering clear counsel, steady representation and outcomes that endure."
      />

      <section className="py-24 md:py-32">
        <div className="container-x grid lg:grid-cols-12 gap-14 lg:gap-20">
          <div className="lg:col-span-5">
            <Reveal>
              <div className="relative">
                <div className="absolute -inset-4 border border-gold/40 -z-10" />

                <Image
                  src={HishamImg}
                  alt="Founder portrait"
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
                Quiet diligence.{" "}
                <span className="italic text-gold">
                  Unyielding
                </span>{" "}
                advocacy.
              </h2>

              <div className="space-y-5 text-foreground/85 leading-relaxed">
                <p>
                  Hisham &amp; Associates was founded with a simple
                  commitment — to provide considered, principled legal counsel
                  that clients can rely upon at the most consequential moments
                  of their lives and businesses.
                </p>

                <p>
                  Our work is shaped by deep preparation and a refusal to
                  shortcut process. Each matter is studied in its entirety,
                  argued with restraint, and pursued with conviction. We believe
                  enduring outcomes are won through clarity, not theatre.
                </p>

                <p>
                  We serve clients across India from our Delhi chambers,
                  appearing before trial courts, High Courts, the Supreme Court
                  and a range of statutory tribunals.
                </p>
              </div>

              <Link
                href="/contact"
                className="mt-10 inline-flex items-center gap-3 text-sm tracking-[0.18em] uppercase text-gold hover:gap-5 transition-all"
              >
                Speak With Us
                <ArrowRight size={14} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32 border-t border-border bg-card/30">
        <div className="container-x">
          <Reveal>
            <div className="eyebrow mb-5 flex items-center gap-3">
              <span className="gold-rule" />
              Milestones
            </div>

            <h2 className="text-4xl md:text-5xl leading-tight max-w-2xl">
              A timeline of{" "}
              <span className="italic text-gold">
                conviction.
              </span>
            </h2>
          </Reveal>

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-px bg-border">
            {milestones.map((m, i) => (
              <Reveal key={m.year} delay={i * 0.05}>
                <div className="bg-background p-10 h-full">
                  <div className="font-serif text-5xl text-gold mb-6">
                    {m.year}
                  </div>

                  <h3 className="text-xl mb-3">
                    {m.title}
                  </h3>

                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                title: "Integrity",
                desc: "Honest advice, even when difficult — the only foundation worth building on.",
              },
              {
                title: "Excellence",
                desc: "Rigorous preparation and the discipline to argue only what is sound.",
              },
              {
                title: "Discretion",
                desc: "Privileged matters guarded with institutional confidentiality.",
              },
            ].map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="border-t border-gold/40 pt-6">
                  <h3 className="text-2xl mb-3">
                    {v.title}
                  </h3>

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