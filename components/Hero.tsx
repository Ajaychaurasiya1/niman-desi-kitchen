"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { HERO_IMAGE, BRAND } from "@/lib/constants";
import { OrderButton } from "@/components/OrderButton";

const spices = [
  { top: "18%", left: "8%", size: 10, delay: 0 },
  { top: "28%", left: "88%", size: 8, delay: 1.2 },
  { top: "62%", left: "6%", size: 12, delay: 0.6 },
  { top: "72%", left: "90%", size: 9, delay: 1.8 },
  { top: "40%", left: "14%", size: 7, delay: 2.2 },
  { top: "55%", left: "82%", size: 11, delay: 0.3 },
];

const particles = Array.from({ length: 18 }, (_, i) => ({
  id: i,
  left: `${6 + ((i * 17) % 88)}%`,
  delay: i * 0.35,
  duration: 5 + (i % 5),
  size: 2 + (i % 4),
}));

function FloatingCurryBowl({ className = "" }: { className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.5 }}
      className={`relative mx-auto w-full ${className}`}
    >
      <div className="animate-float relative aspect-square">
        <div className="absolute inset-3 rounded-full border border-gold/20 sm:inset-4" />
        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-gold/20 via-transparent to-brown/40 blur-2xl" />
        <div className="relative h-full overflow-hidden rounded-full border border-gold/25 shadow-[0_0_50px_rgba(212,175,55,0.22)] sm:shadow-[0_0_80px_rgba(212,175,55,0.2)]">
          <Image
            src={HERO_IMAGE}
            alt="Signature chicken curry bowl"
            fill
            sizes="(max-width: 1024px) 280px, 400px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brown-deep/50 to-transparent" />
        </div>
      </div>
      <div className="glass absolute -bottom-1 left-1/2 w-[90%] -translate-x-1/2 rounded-2xl px-3 py-2.5 text-center sm:-bottom-2 sm:w-[85%] sm:px-5 sm:py-4">
        <p className="text-[9px] tracking-[0.25em] text-gold uppercase sm:text-[10px]">
          Signature Bowl
        </p>
        <p className="mt-0.5 font-display text-sm text-cream sm:mt-1 sm:text-lg">
          Organic Mustard Oil · Uttarakhand
        </p>
      </div>
    </motion.div>
  );
}

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <Image
          src={HERO_IMAGE}
          alt="Premium desi curry bowl"
          fill
          priority
          sizes="100vw"
          className="animate-ken-burns object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080605] via-[#080605]/88 to-[#080605]/55" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080605] via-transparent to-[#080605]/70" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(8,6,5,0.7)_100%)]" />
      </div>

      {spices.map((s, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="animate-drift absolute rounded-full bg-gradient-to-br from-gold/40 to-brown/60 blur-[1px]"
          style={{
            top: s.top,
            left: s.left,
            width: s.size,
            height: s.size,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}

      {particles.map((p) => (
        <motion.span
          key={p.id}
          aria-hidden
          className="pointer-events-none absolute rounded-full bg-gold/50"
          style={{
            left: p.left,
            bottom: "-5%",
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -900],
            opacity: [0, 0.7, 0],
            x: [0, p.id % 2 === 0 ? 20 : -20],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      ))}

      <div
        aria-hidden
        className="animate-pulse-glow pointer-events-none absolute top-1/3 right-[10%] h-72 w-72 rounded-full bg-gold/10 blur-[100px]"
      />

      <div className="relative z-10 container-wide w-full px-5 pt-24 pb-24 sm:px-8 sm:pt-28 md:px-12 lg:px-16 lg:pt-32 lg:pb-20">
        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-4 text-xs tracking-[0.35em] text-gold uppercase sm:mb-5"
            >
              Cloud Kitchen · Premium Desi
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 }}
              className="font-display text-4xl leading-[1.05] text-cream sm:text-6xl md:text-7xl lg:text-[5.25rem]"
            >
              <span className="block">{BRAND.name.split(" ").slice(0, 1)}</span>
              <span className="gold-text block">
                {BRAND.name.split(" ").slice(1).join(" ")}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="mt-4 font-display text-xl text-cream/90 italic sm:mt-5 sm:text-3xl"
            >
              {BRAND.tagline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-4 max-w-lg text-sm leading-relaxed text-muted sm:mt-5 sm:text-lg"
            >
              Premium Quality Chicken & Mutton Curry. Cloud Kitchen, Delivery
              Available. Cooked with Organic Cold Press Mustard Oil from
              Uttarakhand.
            </motion.p>

            {/* Mobile / tablet floating bowl */}
            <div className="mt-8 mb-2 flex justify-center lg:hidden">
              <FloatingCurryBowl className="max-w-[220px] sm:max-w-[260px]" />
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.95 }}
              className="mt-8 flex flex-nowrap gap-2 sm:mt-9 sm:gap-4"
            >
              <OrderButton
                label="Order Now"
                size="lg"
                className="min-w-0 flex-1 px-3 text-sm sm:flex-none sm:px-8 sm:text-base"
              />
              <OrderButton
                label="WhatsApp Order"
                variant="outline"
                size="lg"
                showIcon
                className="min-w-0 flex-1 px-3 text-sm sm:flex-none sm:px-8 sm:text-base"
              />
            </motion.div>
          </div>

          {/* Desktop floating bowl */}
          <div className="hidden lg:block">
            <FloatingCurryBowl className="max-w-md" />
          </div>
        </div>

        <motion.a
          href="#menu"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-muted transition hover:text-gold sm:bottom-8"
        >
          <span className="text-[10px] tracking-[0.3em] uppercase">
            Explore
          </span>
          <ArrowDown className="size-4 animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}
