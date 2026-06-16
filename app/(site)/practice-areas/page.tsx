import type { Metadata } from "next";
import Link from "next/link";


import {
  Gavel,
  Scale,
  Users,
  Building2,
  FileCheck,
  Shield,
  ArrowRight,
} from "lucide-react";
import Reveal from "@/components/site/Reveal";
import PageHero from "@/components/site/PageHero";

export const metadata: Metadata = {
  title: "Practice Areas — Hisham & Associates",
  description:
    "Six core practice areas: criminal law, civil litigation, family, property, corporate and consumer matters.",
};

const areas = [
  {
    icon: Gavel,
    title: "Criminal Law",
    summary:
      "Trial and appellate defence across IPC, BNS, NDPS, PMLA and economic offences.",
    points: [
      "Bail applications & anticipatory bail",
      "Trial representation",
      "Appeals before High Court & Supreme Court",
      "White-collar & economic offences",
    ],
  },
  {
    icon: Scale,
    title: "Civil Litigation",
    summary:
      "Commercial suits, recovery, injunctions and arbitration proceedings.",
    points: [
      "Commercial suits & recoveries",
      "Specific performance & injunctions",
      "Arbitration & enforcement",
      "Writ petitions",
    ],
  },
  {
    icon: Users,
    title: "Family Law",
    summary:
      "Sensitive counsel in matrimonial, succession and custody matters.",
    points: [
      "Divorce & mutual consent",
      "Child custody & guardianship",
      "Maintenance proceedings",
      "Succession & probate",
    ],
  },
  {
    icon: Building2,
    title: "Property Disputes",
    summary:
      "Title, partition, tenancy and real estate transactional support.",
    points: [
      "Title verification & due diligence",
      "Partition & succession",
      "Tenancy & eviction",
      "RERA proceedings",
    ],
  },
  {
    icon: FileCheck,
    title: "Corporate Law",
    summary:
      "Contracts, compliance and shareholder dispute resolution.",
    points: [
      "Contract drafting & negotiation",
      "MSME & startup advisory",
      "Shareholder disputes",
      "NCLT proceedings",
    ],
  },
  {
    icon: Shield,
    title: "Consumer Matters",
    summary:
      "Representation before consumer fora at all three tiers.",
    points: [
      "District Consumer Commission",
      "State Consumer Commission",
      "National Commission (NCDRC)",
      "Builder & service deficiencies",
    ],
  },
];

export default function PracticeAreasPage() { 
  return (
    <>
      <PageHero
        eyebrow="Practice Areas"
        title="Six verticals. One standard of counsel."
        intro="Across every brief, the chambers brings the same depth of preparation and steadiness of judgement that has defined our practice since 2024."
      />

      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="grid lg:grid-cols-2 gap-px bg-border">
            {areas.map((area, i) => (
              <Reveal
                key={area.title}
                delay={(i % 2) * 0.06}
              >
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

                      <h2 className="text-3xl md:text-4xl">
                        {area.title}
                      </h2>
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
                    Discuss Your Matter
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