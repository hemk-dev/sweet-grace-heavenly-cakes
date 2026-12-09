"use client";

import Image from "next/image";
import { motion, useMotionValue, useScroll, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef } from "react";
import { useReduce } from "@/lib/useReduce";
import { photos, reviews, site } from "@/content/site";
import { ArrowIcon, PhoneIcon, WhatsAppIcon } from "./icons";

/**
 * The opening scene: a plum night stage where the bakery's own "pages" float in depth
 * under a soft key light. Scrolling moves the camera (dolly + orbit) through the
 * panels; on a mouse, the scene leans toward the pointer on a spring.
 * Reduced motion: a still, gently angled composition.
 */
export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const reduce = useReduce();
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  // Pointer lean (fine pointers only), springy so it can be interrupted.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 18 });
  const sy = useSpring(my, { stiffness: 80, damping: 18 });

  useEffect(() => {
    if (reduce || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduce, mx, my]);

  // Camera: orbit from left-high to right-level, then dolly toward the main window.
  const rotX = useTransform([p, sy], ([v, y]: number[]) => (reduce ? 10 : 18 - v * 16) - y * 6);
  const rotY = useTransform([p, sx], ([v, x]: number[]) => (reduce ? -14 : -26 + v * 34) + x * 8);
  const camZ = useTransform(p, [0, 0.55, 1], reduce ? [0, 0, 0] : [-30, 60, 230]);
  const camY = useTransform(p, [0, 1], reduce ? [0, 0] : [30, -20]);

  // Light and copy
  const beam = useTransform(p, [0, 0.5, 1], [0.55, 1, 0.75]);
  const beamX = useTransform(p, [0, 1], reduce ? ["0%", "0%"] : ["-6%", "8%"]);
  const copyY = useTransform(p, [0, 1], reduce ? [0, 0] : [0, -70]);
  const copyO = useTransform(p, [0.7, 1], reduce ? [1, 1] : [1, 0.15]);
  const cue = useTransform(p, [0, 0.08], [1, 0]);

  return (
    <section
      ref={section}
      id="top"
      data-dark-section
      aria-labelledby="hero-title"
      className={`on-dark grain relative bg-night text-white ${reduce ? "h-auto" : "h-[210svh] lg:h-[240svh]"}`}
    >
      <div className={`${reduce ? "relative" : "sticky top-0"} h-[100svh] min-h-[640px] overflow-hidden`}>
        {/* Heavenly key light, floor and haze */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_120%,#3a2250_0%,transparent_60%)]" />
          <motion.div
            style={{ opacity: beam, x: beamX }}
            className="absolute -top-[30%] left-[28%] h-[130%] w-[70%] bg-[radial-gradient(50%_55%_at_50%_30%,rgb(214_190_255/0.34)_0%,rgb(208_104_138/0.12)_45%,transparent_72%)] blur-2xl"
          />
          <div className="absolute inset-x-0 bottom-0 h-[38%] bg-[linear-gradient(to_top,#0f0816,transparent)]" />
        </div>

        <div className="relative mx-auto grid h-full max-w-[90rem] grid-rows-[auto_1fr] items-center gap-2 px-5 pt-[calc(var(--header-h)+1.25rem)] pb-6 sm:px-8 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:grid-rows-1 lg:gap-6 lg:pt-[var(--header-h)] lg:pb-0">
          {/* Copy */}
          <motion.div style={{ y: copyY, opacity: copyO }} className="relative z-10 max-w-[40rem]">
            <p className="kicker enter-fade text-lilac" style={{ "--i": -3 } as React.CSSProperties}>
              Lawrence, MA · 100 Essex St
            </p>
            <h1 id="hero-title" className="display mt-4 text-[clamp(2.2rem,9.6vw,3.4rem)] sm:text-[clamp(3.4rem,5.6vw,5.1rem)]">
              <span className="enter-line"><span style={{ "--i": 0 } as React.CSSProperties}>Heavenly cakes</span></span>
              <span className="enter-line"><span style={{ "--i": 1 } as React.CSSProperties}>for your most</span></span>
              <span className="enter-line">
                <span style={{ "--i": 2 } as React.CSSProperties}>
                  <em className="text-rose">important</em> moments.
                </span>
              </span>
            </h1>
            <p className="enter-fade mt-4 max-w-[30rem] text-[0.98rem] leading-relaxed text-white/80 sm:text-[1.1rem]" style={{ "--i": 0 } as React.CSSProperties}>
              Dominican bizcocho, flan, tres leches and custom celebration cakes, made to order by Danaris Mazara and her team.
            </p>
            <div className="enter-fade mt-6 flex flex-wrap items-center gap-3" style={{ "--i": 1 } as React.CSSProperties}>
              <a href={site.whatsapp} target="_blank" rel="noopener" className="btn btn-light">
                <WhatsAppIcon className="size-5" />
                Order on WhatsApp
              </a>
              <a href={`tel:${site.phone.tel}`} className="btn btn-ghost hidden sm:inline-flex">
                <PhoneIcon className="size-[18px]" />
                {site.phone.display}
              </a>
            </div>
            <p className="enter-fade mt-6 hidden text-sm text-white/65 sm:block" style={{ "--i": 2 } as React.CSSProperties}>
              {site.rating.percent}% recommend from {site.rating.count} Facebook reviews · Orders {site.orderHours}
            </p>
          </motion.div>

          {/* 3D stage */}
          <div aria-hidden className="stage relative h-full min-h-[340px] w-full [container-type:size] max-lg:-mx-2 max-lg:w-[calc(100%+1rem)] lg:h-[86%]">
            <motion.div
              className="preserve absolute inset-0"
              style={{ rotateX: rotX, rotateY: rotY, z: camZ, y: camY }}
            >
              <Floor />
              <Panels p={p} reduce={reduce} />
            </motion.div>
          </div>
        </div>

        {!reduce && (
          <motion.div style={{ opacity: cue }} aria-hidden className="pointer-events-none absolute bottom-5 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs tracking-[0.2em] text-white/55 uppercase lg:flex">
            Scroll
            <ArrowIcon className="size-4 rotate-90" />
          </motion.div>
        )}
      </div>
    </section>
  );
}

function Floor() {
  return (
    <div
      className="absolute top-[62%] left-1/2 h-[90cqh] w-[120cqw] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(closest-side,rgb(0_0_0/0.55),transparent)] blur-xl"
      style={{ transform: "translateX(-50%) translateY(10cqh) rotateX(90deg) translateZ(-40px)" }}
    />
  );
}

function useSpread(p: MotionValue<number>, reduce: boolean, from: number, to: number) {
  return useTransform(p, [0, 1], reduce ? [from, from] : [from, to]);
}

type PanelProps = { p: MotionValue<number>; reduce: boolean };

/** Every panel sits at its own depth and drifts apart as the camera moves in. */
function Panels({ p, reduce }: PanelProps) {
  // Each panel: x/y drift (in px) and its own small float.
  const menuX = useSpread(p, reduce, 0, -60);
  const menuY = useSpread(p, reduce, 0, 40);
  const revX = useSpread(p, reduce, 0, 70);
  const revY = useSpread(p, reduce, 0, -50);
  const ordX = useSpread(p, reduce, 0, 50);
  const backA = useSpread(p, reduce, 0, -40);
  const backB = useSpread(p, reduce, 0, 60);
  const logoR = useSpread(p, reduce, -8, 10);
  const review = reviews[0];

  return (
    <>
      {/* Back photos */}
      <motion.div
        className="panel sheen overflow-hidden"
        style={{ left: "-2%", top: "6%", width: "28cqw", aspectRatio: "675/1000", z: -160, x: backA, rotateZ: -5 }}
      >
        <Image src={photos.blackGold.src} alt="" fill sizes="22vw" className="object-cover" />
      </motion.div>
      <motion.div
        className="panel sheen overflow-hidden"
        style={{ right: "-3%", top: "-2%", width: "29cqw", aspectRatio: "4/5", z: -120, x: backB, rotateZ: 4 }}
      >
        <Image src={photos.andreaTiers.src} alt="" fill sizes="22vw" className="object-cover" />
      </motion.div>

      {/* Main browser window */}
      <motion.div
        className="panel panel-glass sheen overflow-hidden"
        style={{ left: "16%", top: "14%", width: "64cqw", z: 0 }}
      >
        <div className="flex items-center gap-[1.2cqw] border-b border-black/5 bg-white/80 px-[2cqw] py-[1.3cqw]">
          <span className="size-[1.3cqw] rounded-full bg-[#ef8a8a]" />
          <span className="size-[1.3cqw] rounded-full bg-[#f2c879]" />
          <span className="size-[1.3cqw] rounded-full bg-[#9fd49b]" />
          <span className="ml-[2cqw] flex-1 truncate rounded-full bg-black/[0.05] px-[2cqw] py-[0.5cqw] text-[1.6cqw] text-ink/60">
            sweetgraceheavenlycakes.com
          </span>
        </div>
        <div className="grid grid-cols-[1.05fr_1fr]">
          <div className="relative aspect-[4/5]">
            <Image src={photos.pearlBow.src} alt="" fill priority sizes="(min-width:1024px) 30vw, 55vw" className="object-cover" />
          </div>
          <div className="flex flex-col justify-between gap-[1.5cqw] p-[2.6cqw]">
            <div>
              <Image src="/images/sg/logo-256.webp" alt="" width={256} height={256} className="size-[8cqw] rounded-full" />
              <p className="mt-[2cqw] font-display text-[3.6cqw] leading-[1.02] text-plum-deep italic">Bizcochos personalizados</p>
              <p className="mt-[1.4cqw] text-[1.65cqw] leading-snug text-ink/70">
                Custom cakes, made with love, to celebrate your most important moments.
              </p>
            </div>
            <div className="space-y-[1cqw]">
              <div className="h-[0.5cqw] w-[70%] rounded-full bg-plum/15" />
              <div className="h-[0.5cqw] w-[52%] rounded-full bg-plum/10" />
              <span className="mt-[1.4cqw] inline-flex items-center gap-[0.8cqw] rounded-full bg-plum-deep px-[2cqw] py-[1cqw] text-[1.6cqw] font-bold text-white">
                Order a cake
              </span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Menu card */}
      <motion.div
        className="panel panel-glass sheen p-[2.4cqw]"
        style={{ left: "0%", bottom: "6%", width: "33cqw", z: 140, x: menuX, y: menuY, rotateZ: -2 }}
      >
        <p className="text-[1.35cqw] font-bold tracking-[0.18em] text-berry uppercase">Bizcochos</p>
        <p className="mt-[0.6cqw] font-display text-[2.8cqw] leading-none">Dominican cakes</p>
        <ul className="mt-[1.6cqw] space-y-[1cqw] text-[1.6cqw]">
          {[
            ["Bizcocho ½ lb", "$60"],
            ["Beso de ángel ½ lb", "$85"],
            ["Tres leches, medium", "$60"],
          ].map(([n, v]) => (
            <li key={n} className="flex justify-between gap-[1cqw] border-b border-dashed border-plum/15 pb-[0.8cqw]">
              <span>{n}</span>
              <span className="font-bold text-plum-deep">{v}</span>
            </li>
          ))}
        </ul>
      </motion.div>

      {/* Review card */}
      <motion.div
        className="panel sheen bg-velvet/95 p-[2.4cqw] text-white"
        style={{ right: "0%", top: "26%", width: "31cqw", z: 220, x: revX, y: revY, rotateZ: 2 }}
      >
        <p className="text-[1.35cqw] font-bold tracking-[0.18em] text-lilac uppercase">
          {site.rating.percent}% recommend
        </p>
        <p className="mt-[1.2cqw] font-display text-[2.3cqw] leading-[1.15] italic">&ldquo;{review.quote}&rdquo;</p>
        <p className="mt-[1.2cqw] text-[1.45cqw] text-white/70">{review.name} · Facebook review</p>
      </motion.div>

      {/* Order card */}
      <motion.div
        className="panel panel-glass sheen flex items-center gap-[1.6cqw] p-[2cqw]"
        style={{ right: "6%", bottom: "4%", width: "34cqw", z: 90, x: ordX, rotateZ: 1 }}
      >
        <span className="grid size-[5.4cqw] shrink-0 place-items-center rounded-full bg-[#25d366] text-white">
          <WhatsAppIcon className="size-[3.2cqw]" />
        </span>
        <span>
          <span className="block text-[1.9cqw] font-bold">Order on WhatsApp</span>
          <span className="block text-[1.5cqw] text-ink/65">{site.phone.display} · 10 AM to 7 PM</span>
        </span>
      </motion.div>

      {/* Logo seal */}
      <motion.div
        className="absolute rounded-full shadow-[0_30px_60px_-20px_rgb(0_0_0/0.8)]"
        style={{ left: "6%", top: "-2%", width: "13cqw", aspectRatio: "1", z: 300, rotateZ: logoR }}
      >
        <Image src="/images/sg/logo-256.webp" alt="" fill sizes="120px" className="rounded-full" />
      </motion.div>
    </>
  );
}
