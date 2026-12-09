"use client";

import Image from "next/image";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useReduce } from "@/lib/useReduce";
import { useRef, useState } from "react";
import { showcase } from "@/content/site";

const N = showcase.length;
const STEP = 360 / N;

/**
 * A ring of the bakery's cakes on a turntable. Scrolling turns the stand; on touch the
 * ring can be dragged. The cake facing the camera is lit, the rest fall into shadow.
 * Reduced motion: a plain swipeable row.
 */
export default function Showcase() {
  const reduce = useReduce();
  return (
    <section
      id="cakes"
      data-dark-section
      aria-labelledby="cakes-title"
      className="on-dark grain relative bg-[linear-gradient(#170d20,#1f1029_40%,#170d20)] text-white"
    >
      {reduce ? <FlatRow /> : <Ring />}
    </section>
  );
}

function Heading() {
  return (
    <div className="mx-auto max-w-[90rem] px-5 sm:px-8">
      <p className="kicker text-lilac">Made to order</p>
      <h2 id="cakes-title" className="display mt-3 max-w-[16ch] text-[clamp(2.3rem,5.4vw,4.4rem)]">
        Every cake starts with <em className="text-rose">someone&rsquo;s</em> day.
      </h2>
    </div>
  );
}

function Ring() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const drag = useMotionValue(0);
  const dragS = useSpring(drag, { stiffness: 90, damping: 20 });
  const turn = useTransform([scrollYProgress, dragS], ([v, d]: number[]) => -v * STEP * (N - 1) + d);
  const smooth = useSpring(turn, { stiffness: 140, damping: 32, mass: 0.5 });
  const [front, setFront] = useState(0);

  useMotionValueEvent(smooth, "change", (v) => {
    const i = ((Math.round(-v / STEP) % N) + N) % N;
    setFront((f) => (f === i ? f : i));
  });

  const item = showcase[front];

  return (
    <div ref={ref} className="relative h-[320svh]">
      <div className="sticky top-0 flex h-[100svh] min-h-[620px] flex-col justify-center overflow-hidden pt-[var(--header-h)] pb-20 md:pb-0">
        <Heading />
        <motion.div
          className="stage relative mx-auto mt-4 h-[56svh] w-full max-w-[90rem] cursor-grab touch-pan-y [container-type:size] [--w:min(40cqw,52cqh)] active:cursor-grabbing lg:[--w:min(17cqw,58cqh)]"
          onPan={(_, info) => drag.set(drag.get() + info.delta.x * 0.35)}
          aria-hidden
        >
          {/* turntable glow */}
          <div className="pointer-events-none absolute inset-x-[15%] bottom-[2%] h-[22%] rounded-[50%] bg-[radial-gradient(closest-side,rgb(205_185_230/0.28),transparent)] blur-2xl" />
          <motion.div className="preserve absolute top-1/2 left-1/2 size-0" style={{ rotateY: smooth, rotateX: -6 }}>
            {showcase.map((s, i) => (
              <RingItem key={s.photo.src} i={i} turn={smooth} src={s.photo.src} />
            ))}
          </motion.div>
        </motion.div>
        <div className="mx-auto mt-2 flex w-full max-w-[90rem] items-end justify-between gap-6 px-5 sm:px-8" aria-live="polite">
          <div key={front} className="copied">
            <p className="font-display text-[clamp(1.4rem,2.4vw,2rem)] italic">{item.title}</p>
            <p className="text-sm text-white/70">{item.note}</p>
          </div>
          <p className="shrink-0 font-display text-white/60 tabular-nums">
            {String(front + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
          </p>
        </div>
        {/* Visible to assistive tech: the list behind the ring */}
        <ul className="sr-only">
          {showcase.map((s) => (
            <li key={s.title}>
              {s.title}: {s.photo.alt}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function RingItem({ i, turn, src }: { i: number; turn: MotionValue<number>; src: string }) {
  // Angle of this card relative to the camera, 0 = facing.
  const rel = useTransform(turn, (t) => {
    const a = (((i * STEP + t) % 360) + 540) % 360 - 180;
    return Math.abs(a);
  });
  const shade = useTransform(rel, [0, 60, 150], [0, 0.55, 0.85]);
  return (
    <div
      className="preserve absolute"
      style={{
        width: "var(--w)",
        aspectRatio: "3/4",
        left: "calc(var(--w) / -2)",
        top: "calc(var(--w) * -0.666)",
        transform: `rotateY(${i * STEP}deg) translateZ(calc(var(--w) * 1.62))`,
      }}
    >
      <div className="panel sheen absolute inset-0 overflow-hidden bg-dusk">
        <Image src={src} alt="" fill sizes="(min-width:1024px) 18vw, 40vw" className="object-cover" />
        <motion.div className="absolute inset-0 bg-night" style={{ opacity: shade }} />
      </div>
    </div>
  );
}

function FlatRow() {
  return (
    <div className="py-24">
      <Heading />
      <ul className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8">
        {showcase.map((s) => (
          <li key={s.title} className="w-[70vw] max-w-[280px] shrink-0 snap-start">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image src={s.photo.src} alt={s.photo.alt} fill sizes="280px" className="object-cover" />
            </div>
            <p className="mt-3 font-display text-lg italic">{s.title}</p>
            <p className="text-sm text-white/70">{s.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
