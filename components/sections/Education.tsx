"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { education, certifications, achievements } from "@/data/resume";

gsap.registerPlugin(ScrollTrigger);

export function Education() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".edu-item", {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="education" className="section-pad">
      <div className="container-xl">
        <div className="flex items-center gap-4 mb-12">
          <span className="text-mono-sm" style={{ color: "var(--color-accent)" }}>
            007
          </span>
          <div className="hairline flex-1" />
          <span className="text-mono-sm" style={{ color: "var(--color-muted)" }}>
            EDUCATION &amp; CREDENTIALS
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          {/* Education + Achievements */}
          <div>
            <h3
              className="text-mono mb-8"
              style={{ color: "var(--color-accent)", fontSize: "0.875rem" }}
            >
              EDU / ACADEMIC
            </h3>

            <div className="space-y-6">
              {education.map((edu, idx) => (
                <div
                  key={edu.id}
                  className="edu-item pl-6 border-l border-[var(--color-border-strong)]"
                >
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-mono-sm" style={{ color: "var(--color-accent)" }}>
                      0{idx + 1}
                    </span>
                    <span className="text-mono-sm" style={{ color: "var(--color-muted)" }}>
                      {edu.duration}
                    </span>
                  </div>
                  <h4
                    className="text-lg font-semibold mb-1"
                    style={{ fontFamily: "var(--font-display)", color: "var(--color-fg)" }}
                  >
                    {edu.degree}
                  </h4>
                  <span className="text-sm" style={{ color: "var(--color-muted)" }}>
                    {edu.institution}
                  </span>
                  {edu.grade !== "Ongoing" && (
                    <span className="text-mono-sm ml-3" style={{ color: "var(--color-accent)" }}>
                      {edu.grade}
                    </span>
                  )}
                </div>
              ))}
            </div>

            <h3
              className="text-mono mt-12 mb-6"
              style={{ color: "var(--color-accent)", fontSize: "0.875rem" }}
            >
              HONORS / ACHIEVEMENTS
            </h3>
            <ul className="space-y-3">
              {achievements.map((a, i) => (
                <li
                  key={i}
                  className="edu-item flex items-start gap-3 text-sm p-3.5 rounded-sm"
                  style={{
                    color: "var(--color-fg)",
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <span style={{ color: "var(--color-accent)", marginTop: "0.125rem" }}>◆</span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Certifications */}
          <div>
            <h3
              className="text-mono mb-8"
              style={{ color: "var(--color-accent)", fontSize: "0.875rem" }}
            >
              CERT / VERIFIED CREDENTIALS
            </h3>

            <div className="border-t border-[var(--color-border)]">
              {certifications.map((cert, idx) => (
                <a
                  key={cert.id}
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="edu-item flex items-center justify-between gap-4 py-5 px-3 border-b border-[var(--color-border)] group hover:bg-[var(--color-card)] transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-1.5">
                      <span className="text-mono-sm" style={{ color: "var(--color-accent)" }}>
                        [{String(idx + 1).padStart(2, "0")}]
                      </span>
                      <span className="text-mono-sm" style={{ color: "var(--color-muted)" }}>
                        {cert.date} — {cert.issuer}
                      </span>
                    </div>
                    <h4
                      className="text-sm md:text-base font-medium group-hover:text-[var(--color-accent)] transition-colors"
                      style={{ fontFamily: "var(--font-mono)", color: "var(--color-fg)" }}
                    >
                      {cert.name}
                    </h4>
                  </div>
                  <span
                    className="text-mono-sm flex-shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    style={{ color: "var(--color-accent)" }}
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
