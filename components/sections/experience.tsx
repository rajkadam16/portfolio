"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "@/data/resume";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".exp-row", {
        y: 40,
        opacity: 0,
        stagger: 0.14,
        duration: 0.9,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="experience" className="section-pad">
      <div className="container-xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-mono-sm" style={{ color: "var(--color-accent)" }}>
            005
          </span>
          <div className="hairline flex-1" />
          <span className="text-mono-sm" style={{ color: "var(--color-muted)" }}>
            EXPERIENCE
          </span>
        </div>

        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <h2 className="text-section-title">Experience</h2>
          <span className="text-mono-sm" style={{ color: "var(--color-muted)" }}>
            {experience.length} ROLES / PRODUCTION ENGINEERING
          </span>
        </div>

        <div className="border-t border-[var(--color-border)] overflow-hidden">
          {experience.map((exp, idx) => (
            <div
              key={exp.id}
              className="exp-row group relative border-b border-[var(--color-border)] transition-colors duration-300 hover:bg-[var(--color-card)]"
            >
              {/* Hover accent line drawing across */}
              <div
                className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out pointer-events-none"
                style={{ backgroundColor: "var(--color-accent)" }}
              />

              <div className="py-8 md:py-10 px-2 md:px-4 grid grid-cols-1 lg:grid-cols-12 gap-6 transition-transform duration-300 ease-out group-hover:translate-x-2">
                {/* Index & Dates */}
                <div className="lg:col-span-4 flex flex-col justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="text-mono-sm" style={{ color: "var(--color-accent)" }}>
                      [{String(idx + 1).padStart(2, "0")}]
                    </span>
                    <span className="text-mono-sm" style={{ color: "var(--color-fg)" }}>
                      {exp.duration}
                    </span>
                  </div>
                  <span className="text-mono-sm" style={{ color: "var(--color-muted)" }}>
                    {exp.location}
                  </span>
                </div>

                {/* Role, Company, Bullets & Stack */}
                <div className="lg:col-span-8">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3
                        className="text-xl md:text-2xl font-semibold mb-1 group-hover:text-[var(--color-accent)] transition-colors"
                        style={{ fontFamily: "var(--font-display)", color: "var(--color-fg)" }}
                      >
                        {exp.position}
                      </h3>
                      <span className="text-mono" style={{ color: "var(--color-muted)" }}>
                        {exp.company}
                      </span>
                    </div>
                    <span
                      className="text-mono-sm opacity-0 group-hover:opacity-100 transition-opacity hidden sm:inline"
                      style={{ color: "var(--color-accent)" }}
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </div>

                  <ul className="space-y-2.5 mb-5">
                    {exp.description.map((item, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-3 text-sm leading-relaxed"
                        style={{ color: "var(--color-muted)" }}
                      >
                        <span
                          style={{
                            color: "var(--color-accent)",
                            marginTop: "0.2rem",
                            flexShrink: 0,
                          }}
                        >
                          ▹
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-mono-sm px-3 py-1 rounded-full"
                        style={{
                          border: "1px solid var(--color-border-strong)",
                          color: "var(--color-fg)",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
