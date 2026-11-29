"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import SplitType from "split-type";
import { personalInfo } from "@/data/resume";
import { useSmoothScroll } from "@/components/layout/SmoothScroll";

export function Hero({ ready = true }: { ready?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    if (!ready) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !nameRef.current || !sectionRef.current) return;

    const split = new SplitType(nameRef.current, { types: "lines,chars" });

    split.lines?.forEach((line) => {
      const wrapper = document.createElement("div");
      wrapper.style.overflow = "hidden";
      line.parentNode?.insertBefore(wrapper, line);
      wrapper.appendChild(line);
    });

    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      if (split.chars) {
        tl.from(split.chars, {
          y: "100%",
          opacity: 0,
          duration: 1,
          ease: "power4.out",
          stagger: 0.025,
        });
      }

      tl.from(
        ".hero-stagger",
        { y: 24, opacity: 0, stagger: 0.08, duration: 0.75, ease: "power3.out" },
        "-=0.55"
      );
    }, sectionRef);

    return () => {
      ctx.revert();
      split.revert();
    };
  }, [ready]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col justify-between editorial-grid-bg pt-28 pb-10 md:pt-36 md:pb-14"
    >
      <div className="container-xl w-full my-auto">
        {/* Top index labels */}
        <div className="hero-stagger flex items-center gap-4 mb-8 md:mb-10">
          <span className="text-mono-sm" style={{ color: "var(--color-muted)" }}>
            IDX / RK
          </span>
          <div className="hairline flex-1" />
          <span className="text-mono-sm hidden sm:inline" style={{ color: "var(--color-muted)" }}>
            {personalInfo.location}
          </span>
          <div className="hairline w-10 hidden sm:block" />
          <span className="text-mono-sm" style={{ color: "var(--color-accent)" }}>
            MOD — 01
          </span>
        </div>

        {/* Giant editorial name */}
        <h1 ref={nameRef} className="text-hero mb-8 md:mb-12" aria-label={personalInfo.name}>
          {personalInfo.firstName}
          <br />
          {personalInfo.lastName}
        </h1>

        {/* Middle statement + role row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-end pt-8 border-t border-[var(--color-border)]">
          <div className="hero-stagger md:col-span-6">
            <span className="text-mono-sm block mb-2" style={{ color: "var(--color-muted)" }}>
              DISCIPLINE
            </span>
            <p
              className="text-lg md:text-xl font-medium leading-snug max-w-xl"
              style={{ color: "var(--color-fg)" }}
            >
              {personalInfo.headline}
            </p>
          </div>

          <div className="hero-stagger md:col-span-3">
            <span className="text-mono-sm block mb-2" style={{ color: "var(--color-muted)" }}>
              STATUS
            </span>
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full"
              style={{
                border: "1px solid var(--color-accent)",
                backgroundColor: "color-mix(in srgb, var(--color-accent) 8%, transparent)",
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ backgroundColor: "var(--color-accent)" }}
              />
              <span className="text-mono-sm" style={{ color: "var(--color-accent)" }}>
                {personalInfo.availability}
              </span>
            </div>
          </div>

          <div className="hero-stagger md:col-span-3 md:flex md:justify-end">
            <button
              type="button"
              onClick={() => scrollTo("#projects")}
              className="magnetic-wrap inline-flex items-center gap-3 px-6 py-3 rounded-full text-mono-sm font-medium transition-colors hover:bg-[var(--color-accent)] hover:text-[var(--color-accent-fg)]"
              style={{
                border: "1px solid var(--color-border-strong)",
                color: "var(--color-fg)",
              }}
            >
              <span>SELECTED WORK</span>
              <span aria-hidden="true">↓</span>
            </button>
          </div>
        </div>
      </div>

      {/* Bottom metadata strip */}
      <div className="container-xl w-full mt-12">
        <div className="hero-stagger flex items-center justify-between pt-6 border-t border-[var(--color-border)]">
          <span className="text-mono-sm" style={{ color: "var(--color-muted)" }}>
            {personalInfo.role} / {personalInfo.tagline}
          </span>
          <div className="flex items-center gap-3">
            <span className="text-mono-sm" style={{ color: "var(--color-muted)" }}>
              SCROLL TO EXPLORE
            </span>
            <span
              className="inline-block w-2 h-2 rounded-full"
              style={{ backgroundColor: "var(--color-accent)" }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
