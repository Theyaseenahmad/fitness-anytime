"use client";
import { useState } from "react";
import type { FormEvent, ReactNode } from "react";

import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react";
import PageHero from "@/components/site/PageHero";
import Reveal from "@/components/site/Reveal";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    area: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      setLoading(true);

      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      setSubmitted(true);
      setFormData({ name: "", email: "", phone: "", area: "", message: "" });
    } catch (error) {
      console.error(error);
      alert("Failed to submit. Please try again or call us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Get In Touch"
        title="Start your fitness journey today."
        intro="Have a question or ready to book your free trial? Reach out and we'll get back to you within one business day."
      />

      <section className="py-24 md:py-32">
        <div className="container-x grid lg:grid-cols-12 gap-14 lg:gap-20">
          {/* CONTACT INFO */}
          <Reveal className="lg:col-span-5 space-y-10">
            {[
              {
                icon: MapPin,
                label: "Location",
                value: (
                  <>
                    2nd Floor, BDS Tower,
                    <br />
                    Opposite Green Garden Road,
                    <br />
                    City Center, Patel Nagar,
                    <br />
                    Gwalior, MP 474002
                  </>
                ),
              },
              {
                icon: Phone,
                label: "Phone",
                value: (
                <a
                  href="tel:+918815468808"
                  className="hover:text-gold transition-colors"
                >
                  +91 88154 68808
                </a>
              ),
              },
              {
                icon: Mail,
                label: "Email",
                value: (
                  <a
                    href="mailto:hello@fitnessanytime.in"
                    className="hover:text-gold transition-colors"
                  >
                    hello@fitnessanytime.in
                  </a>
                ),
              },
              {
                icon: Clock,
                label: "Gym Hours",
                value: (
                  <>
                    Open 24 / 7
                    <br />
                    <span className="text-sm text-muted-foreground">
                      Staff on desk: Mon – Sat, 7:00 — 21:00
                    </span>
                  </>
                ),
              },
            ].map((c) => (
              <div
                key={c.label}
                className="flex gap-5 border-t border-border pt-6"
              >
                <div className="w-11 h-11 border border-gold/50 flex items-center justify-center shrink-0">
                  <c.icon size={16} className="text-gold" />
                </div>

                <div className="min-w-0">
                  <div className="text-[0.65rem] tracking-[0.22em] uppercase text-gold mb-2">
                    {c.label}
                  </div>
                  <div className="text-base text-foreground/90 leading-relaxed">
                    {c.value}
                  </div>
                </div>
              </div>
            ))}

            
            <a
            href="https://wa.me/918815468808"
            target="_blank"
            rel="noreferrer"
            className="btn-outline btn-outline-hover w-full sm:w-auto"
          >
            Message on WhatsApp
            <ArrowRight size={14} />
          </a>
              
          </Reveal>

          {/* FORM */}
          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="border border-border p-8 md:p-12 bg-card/40">
              <div className="eyebrow mb-3">Book a Free Trial</div>

              <h2 className="text-3xl md:text-4xl mb-10 leading-tight">
                Tell us about your goals.
              </h2>

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="font-serif text-5xl text-gold mb-4">✓</div>
                  <h3 className="text-2xl mb-3">You are all set!</h3>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    We have received your enquiry and will be in touch within one
                    business day to confirm your free trial session.
                  </p>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <Field label="Full Name" required>
                      <input
                        required
                        type="text"
                        className={inputCls}
                        placeholder="Rahul Sharma"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </Field>

                    <Field label="Phone" required>
                      <input
                        required
                        type="tel"
                        className={inputCls}
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                      />
                    </Field>
                  </div>

                  <Field label="Email" required>
                    <input
                      required
                      type="email"
                      className={inputCls}
                      placeholder="rahul@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </Field>

                  <Field label="I'm Interested In">
                    <select
                      className="w-full bg-transparent border-0 border-b border-border focus:border-gold outline-none py-3 text-sm text-foreground transition-colors"
                      value={formData.area}
                      onChange={(e) =>
                        setFormData({ ...formData, area: e.target.value })
                      }
                    >
                      <option value="" disabled>
                        Select a programme
                      </option>
                      {[
                        "Strength Training",
                        "HIIT & Cardio",
                        "Group Classes",
                        "Personal Training",
                        "Nutrition Coaching",
                        "General Membership",
                        "Other",
                      ].map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field label="Anything Else?">
                    <textarea
                      rows={4}
                      className={inputCls}
                      placeholder="Tell us your current fitness level, goals, or any questions."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                    />
                  </Field>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold btn-gold-hover disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? "Submitting..." : "Book Free Trial"}
                    {!loading && <ArrowRight size={14} />}
                  </button>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Your free trial includes a full gym tour, a fitness
                    assessment, and a session with one of our coaches — no
                    commitment required.
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

const inputCls =
  "w-full bg-transparent border-0 border-b border-border focus:border-gold outline-none py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-[0.65rem] tracking-[0.22em] uppercase text-muted-foreground mb-2">
        {label}
        {required && <span className="text-gold ml-1">*</span>}
      </span>
      {children}
    </label>
  );
}