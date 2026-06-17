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
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || "Something went wrong");
    }

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      area: "",
      message: "",
    });
  } catch (error) {
    console.error(error);
    alert("Failed to submit enquiry.");
  } finally {
    setLoading(false);
  }
};

  return (
    <>
      <PageHero
        eyebrow="Contact the Chambers"
        title="Speak with us in confidence."
        intro="All initial enquiries are reviewed personally and treated with strict discretion. We aim to respond within one business day."
      />

      <section className="py-24 md:py-32">
        <div className="container-x grid lg:grid-cols-12 gap-14 lg:gap-20">
          <Reveal className="lg:col-span-5 space-y-10">
            {[
              {
                icon: MapPin,
                label: "Chambers",
                value: (
                  <>
                    Chamber No. 412, Tis Hazari Courts Complex,
                    <br />
                    New Delhi 110054
                  </>
                ),
              },
              {
                icon: Phone,
                label: "Telephone",
                value: (
                  <a
                    href="tel:+917898418925"
                    className="hover:text-gold transition-colors"
                  >
                    +91 78 9841 8925
                  </a>
                ),
              },
              {
                icon: Mail,
                label: "Email",
                value: (
                  <a
                    href="mailto:chambers@HishamLaw.in"
                    className="hover:text-gold transition-colors"
                  >
                    chambers@HishamLaw.in
                  </a>
                ),
              },
              {
                icon: Clock,
                label: "Consultation Hours",
                value: (
                  <>
                    Monday – Saturday
                    <br />
                    10:00 — 18:00 IST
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
              href="https://wa.me/917898418925"
              target="_blank"
              rel="noreferrer"
              className="btn-outline btn-outline-hover w-full sm:w-auto"
            >
              Message on WhatsApp
              <ArrowRight size={14} />
            </a>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="border border-border p-8 md:p-12 bg-card/40">
              <div className="eyebrow mb-3">
                Request a Consultation
              </div>

              <h2 className="text-3xl md:text-4xl mb-10 leading-tight">
                Tell us about your matter.
              </h2>

              {submitted ? (
                <div className="py-12 text-center">
                  <div className="font-serif text-5xl text-gold mb-4">
                    ✓
                  </div>

                  <h3 className="text-2xl mb-3">
                    Thank you
                  </h3>

                  <p className="text-muted-foreground max-w-md mx-auto">
                    Your enquiry has been received. A member of the
                    chambers will be in touch within one business day.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={onSubmit}
                  className="space-y-6"
                >
                  <div className="grid sm:grid-cols-2 gap-6">
                    <Field label="Full Name" required>
                      <input
                        required
                        type="text"
                        className={inputCls}
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            name: e.target.value,
                          })
                        }
                      />
                    </Field>

                    <Field label="Phone" required>
                     <input
                        required
                        type="tel"
                        className={inputCls}
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            phone: e.target.value,
                          })
                        }
                      />
                    </Field>
                  </div>

                  <Field label="Email" required>
                    <input
                        required
                        type="email"
                        className={inputCls}
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            email: e.target.value,
                          })
                        }
                      />
                  </Field>

                  <Field label="Area of Concern">
                   <select
                      className="w-full btn-gold btn-gold-hover border-0 border-b border-border focus:border-gold outline-none py-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors"
                      value={formData.area}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          area: e.target.value,
                        })
                      }
                    >
                      <option value="" disabled>
                        Select a practice area
                      </option>

                      {[
                        "Criminal Law",
                        "Civil Litigation",
                        "Family Law",
                        "Property Disputes",
                        "Corporate Law",
                        "Consumer Matters",
                        "Other",
                      ].map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field
                    label="Brief Description"
                    required
                  >
                    <textarea
                        required
                        rows={5}
                        className={inputCls}
                        placeholder="Please share the nature of your matter in confidence."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            message: e.target.value,
                          })
                        }
                      />
                  </Field>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold btn-gold-hover disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? "Submitting..." : "Submit Enquiry"}

                    {!loading && <ArrowRight size={14} />}
                  </button>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Submission of this form does not establish
                    an advocate-client relationship. All
                    information shared is treated as strictly
                    confidential.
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
        {required && (
          <span className="text-gold ml-1">*</span>
        )}
      </span>

      {children}
    </label>
  );
}