'use client'

import React from 'react'
import { motion } from "framer-motion";
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import heroImg from "@/assets/heroimg2.avif";
import Image from 'next/image';

const HomePageSection = () => {
return ( <section className="relative min-h-svh flex items-end overflow-hidden"> <div className="absolute inset-0"> <Image
       src={heroImg}
       alt="Fitness Anytime gym interior"
       width={1080}
       height={1080}
       priority
       className="w-full h-full object-cover grayscale-[10%]"
     />

```
    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/55" />
    <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-transparent" />
  </div>

  <div className="container-x relative pb-20 md:pb-32 pt-40">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="max-w-3xl"
    >
      <div className="eyebrow mb-6 flex items-center gap-3">
        <span className="gold-rule" />
        24/7 Access · Expert Coaching · Premium Equipment
      </div>

      <h1 className="text-5xl md:text-7xl lg:text-[5.75rem] leading-[0.98] tracking-tight">
        Train anytime.
        <br />
        Build a <span className="italic text-gold">stronger</span> you.
      </h1>

      <p className="mt-8 max-w-xl text-lg text-foreground/80 leading-relaxed">
        Join a fitness community built around consistency, expert guidance
        and real results. Access world-class equipment, certified trainers
        and a welcoming environment designed to help you achieve your goals.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <Link
          href="/contact"
          className="btn-gold btn-gold-hover"
        >
          Start Free Trial
          <ArrowRight size={14} />
        </Link>

        <Link
          href="/facilities"
          className="btn-outline btn-outline-hover"
        >
          Explore Facilities
        </Link>
      </div>
    </motion.div>
  </div>

  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{
      delay: 1.2,
      duration: 1,
    }}
    className="absolute bottom-8 right-8 hidden md:flex items-center gap-3 text-[0.7rem] tracking-[0.25em] uppercase text-muted-foreground"
  >
    <span>Discover More</span>
    <span className="block w-12 h-px bg-gold" />
  </motion.div>
</section>

);
};

export default HomePageSection;
