
import Link from "next/link";
import { ArrowRight, Shield, Scale, Users, Gavel, Building2, FileCheck, Phone, Mail, MapPin } from "lucide-react";
import portraitImg from "@/assets/advocate-portrait.png";
import scalesImg from "@/assets/scales.png";
import HishamImg from "@/assets/Hisham.png";
import type { Metadata } from "next";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import HomePageSection from "@/components/site/HomePageSection";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Hisham & Associates — Advocates & Legal Counsel in Jabalpur/Delhi",
  description:
    "Trusted Delhi-based chambers offering distinguished legal counsel in litigation, corporate advisory, family and property law.",
};

const practiceAreas = [
  { icon: Gavel, title: "Criminal Law", desc: "Bail, trials, and white-collar defence across trial and appellate courts." },
  { icon: Scale, title: "Civil Litigation", desc: "Commercial suits, recoveries and injunctions before High Courts." },
  { icon: Users, title: "Family Law", desc: "Matrimonial, custody, succession and mediation with discretion." },
  { icon: Building2, title: "Property Disputes", desc: "Title, partition, tenancy and real estate transactional advisory." },
  { icon: FileCheck, title: "Corporate Law", desc: "Contracts, compliance, MSME and shareholder disputes." },
  { icon: Shield, title: "Consumer Matters", desc: "Representation before consumer fora at district, state and national levels." },
];

const stats = [
  { value: "5+", label: "Years of Practice" },
  { value: "120+", label: "Matters Handled" },
  { value: "06", label: "Practice Verticals" },
  { value: "98%", label: "Client Retention" },
];

const why = [
  { title: "Decades of Experience", desc: "Seasoned representation built on years before trial and appellate forums." },
  { title: "Absolute Confidentiality", desc: "Privileged communication safeguarded with institutional discipline." },
  { title: "Personalised Attention", desc: "Every brief is led personally — not handed to juniors or interns." },
  { title: "Transparent Communication", desc: "Clear advice on merits, costs, timelines and probable outcomes." },
  { title: "Proven Track Record", desc: "A consistent record of favourable orders and amicable resolutions." },
  { title: "Multi-Forum Presence", desc: "Regular appearances across district courts, High Courts and tribunals." },
];

const testimonials = [
  {
    quote: "Their counsel during a complex commercial dispute was measured, strategic, and decisive. We were guided with both clarity and conviction.",
    name: "Aarav Mehta",
    role: "Managing Director, Verthen Industries",
  },
  {
    quote: "What set the chambers apart was the genuine care and discretion shown throughout a sensitive matrimonial matter. We felt protected at every step.",
    name: "Ishita Banerjee",
    role: "Private Client",
  },
  {
    quote: "Sharp, prepared, and unwavering in court. Few advocates combine rigour and humanity the way this firm does.",
    name: "Vikram Sethi",
    role: "Partner, Sethi & Khan LLP",
  },
];

export default function Page() {
  return (
    <>
      {/* HERO */}
      <HomePageSection></HomePageSection>
      

      {/* TRUST / STATS */}
      <section className="border-y border-border bg-card/40">
  <div className="container-x py-16 md:py-20">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
      {stats.map((s, i) => (
        <Reveal key={s.label} delay={i * 0.05}>
          <div className="flex flex-col items-center text-center">
            <div className="font-serif text-5xl md:text-6xl text-gold leading-none">
              {s.value}
            </div>

            <div className="mt-3 text-[0.7rem] tracking-[0.22em] uppercase text-muted-foreground">
              {s.label}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </div>
</section>

      {/* ABOUT PREVIEW */}
      <section className="py-24 md:py-36">
        <div className="container-x grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <Reveal className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-4 border border-gold/40 -z-10" />
              <Image
                src={HishamImg}
                alt="Advocate Hisham in formal court attire"
                width={1024}
                height={1024}
                loading="lazy"
                className="w-full grayscale-[15%]"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <SectionHeading
              eyebrow="The Advocate"
              title={<>A practice rooted in <span className="italic text-gold">principle</span> and precision.</>}
              intro="Founded by Advocate Hisham Siddiqui, the chambers has earned its reputation through measured advocacy, deep preparation, and an enduring commitment to its clients. From private disputes to enterprise litigation, every matter receives the attention it deserves."
            />
            <Reveal delay={0.15}>
              <div className="mt-10 grid sm:grid-cols-2 gap-6 max-w-xl">
                {[
                  { label: "Bar Admission", value: "Bar Council of Delhi, 2024" },
                  { label: "Education", value: "LL.B., Faculty of Law, Rani Durgavati, Jabalpur" },
                  { label: "Practice Forums", value: "Delhi HC · Jabalpur HC" },
                  { label: "Languages", value: "English · Hindi" },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="text-[0.65rem] tracking-[0.22em] uppercase text-gold mb-1.5">{m.label}</div>
                    <div className="text-sm text-foreground/85">{m.value}</div>
                  </div>
                ))}
              </div>
            </Reveal>
            <Reveal delay={0.2}>
              <Link href="/about" className="mt-10 inline-flex items-center gap-3 text-sm tracking-[0.18em] uppercase text-gold hover:gap-5 transition-all">
                Read the Full Profile <ArrowRight size={14} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section className="py-24 md:py-32 border-t border-border bg-card/30">
        <div className="container-x">
          <SectionHeading
            eyebrow="Practice Areas"
            title={<>Counsel across six <span className="italic text-gold">core verticals</span>.</>}
            intro="Each vertical is led with specialised understanding — from courtroom strategy to long-horizon advisory."
          />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {practiceAreas.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.04}>
                <Link
                  href="/practice-areas"
                  className="group relative block bg-background p-10 h-full hover:bg-card transition-colors duration-500"
                >
                  <p.icon size={28} className="text-gold mb-8" strokeWidth={1.2} />
                  <h3 className="text-2xl mb-3">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                  <ArrowRight size={16} className="mt-8 text-gold opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-24 md:py-36 relative overflow-hidden">
        <div
          className="absolute right-0 top-0 w-1/2 h-full opacity-20 hidden lg:block"
          style={{ backgroundImage: `url(${scalesImg})`, backgroundSize: "cover", backgroundPosition: "center" }}
        />
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-transparent to-background hidden lg:block" />
        <div className="container-x relative">
          <SectionHeading
            eyebrow="Why Choose Our Chambers"
            title={<>Six convictions that define <span className="italic text-gold">our practice</span>.</>}
          />
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-12 max-w-5xl">
            {why.map((w, i) => (
              <Reveal key={w.title} delay={i * 0.04}>
                <div className="border-t border-gold/40 pt-6">
                  <div className="font-serif text-gold text-sm mb-3">{String(i + 1).padStart(2, "0")}</div>
                  <h3 className="text-xl mb-3">{w.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{w.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 md:py-32 border-t border-border bg-card/40">
        <div className="container-x">
          <SectionHeading
            eyebrow="In Their Words"
            title={<>Trusted by those we have <span className="italic text-gold">represented</span>.</>}
            align="center"
          />
          <div className="mt-16 grid md:grid-cols-3 gap-px bg-border">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06}>
                <figure className="bg-background p-10 h-full flex flex-col">
                  <div className="font-serif text-5xl text-gold leading-none mb-4">“</div>
                  <blockquote className="text-base leading-relaxed text-foreground/90 flex-1">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-8 pt-6 border-t border-border">
                    <div className="font-serif text-lg">{t.name}</div>
                    <div className="text-[0.7rem] tracking-[0.2em] uppercase text-muted-foreground mt-1">{t.role}</div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="border border-border p-10 md:p-16 lg:p-20 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="eyebrow mb-5 flex items-center gap-3">
                  <span className="gold-rule" /> Engage the Chambers
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
                  Discuss your matter in <span className="italic text-gold">confidence.</span>
                </h2>
                <p className="mt-6 text-muted-foreground max-w-md">
                  Initial consultations are scheduled by appointment and remain
                  strictly privileged.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/contact" className="btn-gold btn-gold-hover">Book Consultation</Link>
                </div>
              </div>
              <div className="grid gap-5 lg:pl-10 lg:border-l border-border">
                {[
                  { icon: Phone, label: "Telephone", value: "+91 78984 18925", href: "tel:+91 7898418925" },
                  { icon: Mail, label: "Email", value: "chambers@Hisham.in", href: "mailto:chambers@Hisham.in" },
                  { icon: MapPin, label: "Chambers", value: "Chamber No. 412, Hazari Courts, Delhi 110054" },
                ].map((c) => (
                  <a
                    key={c.label}
                    href={c.href}
                    className="flex gap-4 group min-w-0"
                  >
                    <div className="w-11 h-11 border border-border group-hover:border-gold flex items-center justify-center shrink-0 transition-colors">
                      <c.icon size={16} className="text-gold" />
                    </div>

                    <div className="min-w-0">
                      <div className="text-[0.65rem] tracking-[0.22em] uppercase text-muted-foreground">
                        {c.label}
                      </div>

                      <div className="text-base text-foreground/90 group-hover:text-gold transition-colors break-words">
                        {c.value}
                      </div>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
