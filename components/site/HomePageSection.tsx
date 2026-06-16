'use client'
import React from 'react'
import { motion } from "framer-motion";
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import heroImg from "@/assets/hero-office.png";
import Image from 'next/image';

const HomePageSection = () => {
  return (
    <section className="relative min-h-svh flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src={heroImg}
            alt="Distinguished law chambers interior with leather-bound legal volumes"
            width={1080}
            height={1080}
            loading="lazy"
            className="w-full grayscale-[15%]"
            // className="w-full h-full object-cover bg-red-900"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/55" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
        </div>

        <div className="container-x relative pb-20 md:pb-32 pt-40">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-3xl"
          >
            <div className="eyebrow mb-6 flex items-center gap-3">
              <span className="gold-rule" />
              Advocates · Counsel · Strategy
            </div>
            <h1 className="text-5xl md:text-7xl lg:text-[5.75rem] leading-[0.98] tracking-tight">
              Considered counsel.<br />
              <span className="italic text-gold">Decisive</span> representation.
            </h1>
            <p className="mt-8 max-w-xl text-lg text-foreground/80 leading-relaxed">
              A Jabalpur-Delhi based law firm serving individuals, families and enterprises
              with rigour, restraint and the unwavering pursuit of fair outcomes.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact" className="btn-gold btn-gold-hover">
                Book Consultation <ArrowRight size={14} />
              </Link>
              <Link href="/practice-areas" className="btn-outline btn-outline-hover">
                Our Practice
              </Link>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="absolute bottom-8 right-8 hidden md:flex items-center gap-3 text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground"
        >
          <span>Scroll</span>
          <span className="block w-12 h-px bg-gold" />
        </motion.div>
      </section>
  )
}

export default HomePageSection