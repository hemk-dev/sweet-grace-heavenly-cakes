"use client";

import { useId, useState } from "react";
import { faqs } from "@/content/site";
import { PlusIcon } from "./icons";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <ul className="divide-y divide-line border-y border-line">
      {faqs.map((f, i) => {
        const isOpen = open === i;
        const id = `${base}-${i}`;
        return (
          <li key={f.q} className="acc" data-open={isOpen}>
            <h3>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-[1.25rem] sm:text-[1.4rem]"
              >
                {f.q}
                <span className="acc-icon grid size-9 shrink-0 place-items-center rounded-full border border-line text-plum-deep">
                  <PlusIcon className="size-4" />
                </span>
              </button>
            </h3>
            <div id={id} className="acc-body" role="region" aria-label={f.q}>
              <div>
                <p className="max-w-[60ch] pb-6 leading-relaxed text-muted" inert={!isOpen ? true : undefined}>
                  {f.a}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
