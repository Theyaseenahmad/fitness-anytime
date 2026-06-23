import Link from "next/link";
import {
  ArrowRight,
  Dumbbell,
  Clock,
  Users,
  Zap,
  Heart,
  Star,
  Phone,
  Mail,
  MapPin,
} from "lucide-react";
// import AuthorImg from "@/assets/author.webp";
// import gymBgImg from "@/assets/gym-bg.png";
import AuthorImg from "@/assets/author.webp";
import type { Metadata } from "next";
import Reveal from "@/components/site/Reveal";
import SectionHeading from "@/components/site/SectionHeading";
import HomePageSection from "@/components/site/HomePageSection";
import Image from "next/image";
import grid1 from "@/assets/grid1.webp";
import grid2 from "@/assets/grid2.webp";
import grid3 from "@/assets/grid3.webp";
import grid4 from "@/assets/grid4.webp";
import grid5 from "@/assets/grid5.webp";
import grid6 from "@/assets/grid6.webp";
export const metadata: Metadata = {
  title: "Fitness Anytime — 24/7 Gym & Personal Training",
  description:
    "A results-driven gym open 24/7. Expert coaching, premium equipment, and a community that keeps you coming back.",
};

const programs = [
  {
    icon: Dumbbell,
    title: "Strength Training",
    desc: "Progressive overload programming, free weights, and machines for every level.",
  },
  {
    icon: Zap,
    title: "HIIT & Cardio",
    desc: "High-intensity interval sessions and cardio zones built for fat loss and endurance.",
  },
  {
    icon: Heart,
    title: "Group Classes",
    desc: "Yoga, spin, bootcamp and more — over 20 classes weekly led by certified coaches.",
  },
  {
    icon: Users,
    title: "Personal Training",
    desc: "One-on-one sessions with dedicated trainers who tailor every session to your goals.",
  },
  {
    icon: Clock,
    title: "24/7 Open Access",
    desc: "Train at 2 AM or 2 PM — secure keycard access means we're never closed.",
  },
  {
    icon: Star,
    title: "Nutrition Coaching",
    desc: "Practical guidance on fuelling your training without fad diets or confusion.",
  },
];

const stats = [
  { value: "24/7", label: "Gym Access" },
  { value: "200+", label: "Active Members" },
  { value: "20+", label: "Weekly Classes" },
  { value: "4.9★", label: "Member Rating" },
];

const why = [
  {
    title: "Premium Equipment",
    image: grid1,
  },
  {
    title: "Certified Coaches",
    image: grid2,
  },
  {
    title: "No Lock-In Contracts",
    image: grid3,
  },
  {
    title: "Real Community",
    image: grid4,
  },
  {
    title: "Proven Results",
    image: grid5,
  },
  {
    title: "Clean Facilities",
    image: grid6,
  },
];

const testimonials = [
  {
    quote:
      "I've tried four gyms in this city. Fitness Anytime is the only one that actually made me look forward to showing up. The coaches make all the difference.",
    name: "Aarav Mehta",
    role: "Member since 2022",
  },
  {
    quote:
      "The 24/7 access was what sold me initially, but it's the community and the programming that kept me. Down 14 kg in seven months.",
    name: "Ishita Banerjee",
    role: "Member since 2023",
  },
  {
    quote:
      "As someone returning after injury, I needed a coach who listened. The personal training here is genuinely world-class.",
    name: "Vikram Sethi",
    role: "Member since 2021",
  },
];

export default function Page() {
  return (
    <>
      {/* HERO */}
      <HomePageSection />

      {/* STATS STRIP */}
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

      {/* ABOUT / HEAD TRAINER PREVIEW */}
      <section className="py-24 md:py-36">
        <div className="container-x grid lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          <Reveal className="lg:col-span-5 order-2 lg:order-1">
            <div className="relative">
              <div className="absolute -inset-4 border border-gold/40 -z-10" />
              <Image
                src={AuthorImg}
                alt="Head coach at Fitness Anytime"
                width={1024}
                height={1024}
                loading="lazy"
                className="w-full grayscale-[15%]"
              />
            </div>
          </Reveal>

          <div className="lg:col-span-7 order-1 lg:order-2">
            <SectionHeading
              eyebrow="Meet Your Coach"
              title={
                <>
                  Training built around{" "}
                  <span className="italic text-gold">you, not a template.</span>
                </>
              }
              intro="Our head coach brings over a decade of competitive fitness and personal training experience. Every programme is designed from the ground up around your body, your goals, and your schedule."
            />

            <Reveal delay={0.15}>
              <div className="mt-10 grid sm:grid-cols-2 gap-6 max-w-xl">
                {[
                  { label: "Certification", value: "NSCA-CSCS, Level 2 PT" },
                  { label: "Speciality", value: "Strength, Hypertrophy & Rehab" },
                  { label: "Experience", value: "10+ years coaching" },
                  { label: "Languages", value: "English · Hindi" },
                ].map((m) => (
                  <div key={m.label}>
                    <div className="text-[0.65rem] tracking-[0.22em] uppercase text-gold mb-1.5">
                      {m.label}
                    </div>
                    <div className="text-sm text-foreground/85">{m.value}</div>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <Link
                href="/about"
                className="mt-10 inline-flex items-center gap-3 text-sm tracking-[0.18em] uppercase text-gold hover:gap-5 transition-all"
              >
                Meet the Full Team <ArrowRight size={14} />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE */}
      <section className="py-24 md:py-32">
  <div className="container-x">
    <SectionHeading
      eyebrow="Why Fitness Anytime"
      title={
        <>
          Six reasons members{" "}
          <span className="italic text-gold">never leave.</span>
        </>
      }
    />
    <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {why.map((w, i) => (
        <Reveal key={w.title} delay={i * 0.04}>
          <div className="group">
            {/* Image */}
            <div className="relative overflow-hidden aspect-[4/3]">
              <Image
                src={w.image}
                alt={w.title}
                className="w-full h-full object-cover grayscale-[20%] group-hover:scale-105 group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* Caption */}
            <div className="pt-4 border-t border-gold/30 mt-4">
              <p className="text-sm tracking-[0.15em] uppercase text-foreground/80">
                {w.title}
              </p>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </div>
</section>


      {/* PROGRAMMES */}
      <section className="py-24 md:py-32 border-t border-border bg-card/30">
        <div className="container-x">
          <SectionHeading
            eyebrow="What We Offer"
            title={
              <>
                Six ways to reach your{" "}
                <span className="italic text-gold">best shape.</span>
              </>
            }
            intro="Whether you're a first-timer or a seasoned athlete, every programme is designed to move you forward."
          />
          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {programs.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.04}>
                <Link
                  href="/programs"
                  className="group relative block bg-background p-10 h-full hover:bg-card transition-colors duration-500"
                >
                  <p.icon size={28} className="text-gold mb-8" strokeWidth={1.2} />
                  <h3 className="text-2xl mb-3">{p.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {p.desc}
                  </p>
                  <ArrowRight
                    size={16}
                    className="mt-8 text-gold opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      
      {/* TESTIMONIALS */}
      <section className="py-24 md:py-32 border-t border-border bg-card/40">
        <div className="container-x">
          <SectionHeading
            eyebrow="Member Stories"
            title={
              <>
                Real people,{" "}
                <span className="italic text-gold">real results.</span>
              </>
            }
            align="center"
          />
          <div className="mt-16 grid md:grid-cols-3 gap-px bg-border">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.06}>
                <figure className="bg-background p-10 h-full flex flex-col">
                  <div className="font-serif text-5xl text-gold leading-none mb-4">
                    "
                  </div>
                  <blockquote className="text-base leading-relaxed text-foreground/90 flex-1">
                    {t.quote}
                  </blockquote>
                  <figcaption className="mt-8 pt-6 border-t border-border">
                    <div className="font-serif text-lg">{t.name}</div>
                    <div className="text-[0.7rem] tracking-[0.2em] uppercase text-muted-foreground mt-1">
                      {t.role}
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32">
        <div className="container-x">
          <div className="border border-border p-10 md:p-16 lg:p-20 relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-gold/10 blur-3xl" />
            <div className="relative grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="eyebrow mb-5 flex items-center gap-3">
                  <span className="gold-rule" /> Start Today
                </div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
                  Your first session is on{" "}
                  <span className="italic text-gold">us.</span>
                </h2>
                <p className="mt-6 text-muted-foreground max-w-md">
                  Book a free trial session and see the gym, meet a coach, and
                  decide with zero pressure.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link href="/contact" className="btn-gold btn-gold-hover">
                    Book Free Trial
                  </Link>
                </div>
              </div>
              <div className="grid gap-5 lg:pl-10 lg:border-l border-border">
                {[
                  {
                    icon: Phone,
                    label: "Call Us",
                    value: "+91 88154 68808",
                    href: "tel:+918815468808",
                  },
                  {
                    icon: Mail,
                    label: "Email",
                    value: "hello@fitnessanytime.in",
                    href: "mailto:hello@fitnessanytime.in",
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: "2nd, floor, Bds tower, opposite Green Garden Road, City Center, Patel Nagar, Gwalior, Madhya Pradesh 474002, India",
                    href: undefined,
                  },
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