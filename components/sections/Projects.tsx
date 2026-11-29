"use client";

import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ArrowUpRight } from "lucide-react";
import { projects, type ProjectItem } from "@/data/resume";
import { ProjectArtwork } from "@/components/ui/ProjectArtwork";

gsap.registerPlugin(ScrollTrigger);

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackWrapperRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !galleryRef.current || !sectionRef.current || !trackWrapperRef.current) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const gallery = galleryRef.current!;
      const wrapper = trackWrapperRef.current!;
      const getScrollAmount = () => Math.max(0, gallery.scrollWidth - wrapper.clientWidth);

      gsap.to(gallery, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          scrub: 1,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    const ctx = gsap.context(() => {
      gsap.from(".project-card", {
        y: 50,
        opacity: 0,
        stagger: 0.12,
        duration: 0.9,
        ease: "power4.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      gsap.utils.toArray<HTMLElement>(".project-media-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(100% 0 0 0)", scale: 1.15 },
          {
            clipPath: "inset(0% 0 0 0)",
            scale: 1,
            duration: 1.1,
            ease: "power3.inOut",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  // Lock body scroll and close on Escape when modal is open
  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <section ref={sectionRef} id="projects" className="section-pad overflow-hidden">
        <div className="container-xl mb-10 md:mb-12">
          <div className="flex items-center gap-4 mb-10">
            <span className="text-mono-sm" style={{ color: "var(--color-accent)" }}>
              006
            </span>
            <div className="hairline flex-1" />
            <span className="text-mono-sm" style={{ color: "var(--color-muted)" }}>
              SELECTED WORK
            </span>
          </div>
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-section-title">Selected Work</h2>
            <span className="text-mono-sm hidden md:inline" style={{ color: "var(--color-muted)" }}>
              SCROLL TO EXPLORE →
            </span>
          </div>
        </div>

        {/* Horizontal scroll gallery (desktop) / stacked (mobile) */}
        <div ref={trackWrapperRef} className="w-full overflow-hidden">
          <div
            ref={galleryRef}
            className="flex flex-col md:flex-row gap-6 md:gap-8 px-5 md:px-10 lg:px-16 md:w-max"
          >
            {featured.map((project, i) => {
              const num = String(i + 1).padStart(2, "0");

              return (
                <article
                  key={project.id}
                  onClick={() => setSelected(project)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelected(project);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open case study for ${project.title}`}
                  className="project-card flex-shrink-0 w-full md:w-[480px] lg:w-[560px] group rounded-md overflow-hidden transition-colors duration-300 hover:border-[var(--color-accent)] cursor-pointer text-left"
                  data-cursor-view
                  style={{
                    border: "1px solid var(--color-border)",
                    backgroundColor: "var(--color-bg)",
                  }}
                >
                  {/* Visual block */}
                  <div
                    className="relative h-[230px] md:h-[270px] overflow-hidden border-b border-[var(--color-border)]"
                    style={{ backgroundColor: "var(--color-card)" }}
                  >
                    <div className="project-media-reveal w-full h-full">
                      {project.image ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={project.image}
                          alt={project.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        />
                      ) : (
                        <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
                          <ProjectArtwork project={project} index={i} />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card details */}
                  <div className="p-6 md:p-8">
                    <div className="flex items-center justify-between gap-4 mb-3">
                      <span className="text-mono-sm" style={{ color: "var(--color-accent)" }}>
                        MOD / {num}
                      </span>
                      <span className="text-mono-sm" style={{ color: "var(--color-muted)" }}>
                        {project.year}
                      </span>
                    </div>

                    <h3
                      className="text-xl md:text-2xl font-semibold mb-2.5 group-hover:text-[var(--color-accent)] transition-colors"
                      style={{ fontFamily: "var(--font-display)", color: "var(--color-fg)" }}
                    >
                      {project.title}
                    </h3>

                    <p
                      className="text-sm mb-3 line-clamp-2 leading-relaxed"
                      style={{ color: "var(--color-muted)" }}
                    >
                      {project.description}
                    </p>

                    <p
                      className="text-xs mb-5 font-medium"
                      style={{ color: "var(--color-fg)" }}
                    >
                      ↗ {project.impact}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.techStack.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="text-mono-sm px-3 py-1 rounded-full"
                          style={{
                            border: "1px solid var(--color-border)",
                            color: "var(--color-muted)",
                          }}
                        >
                          {tech}
                        </span>
                      ))}
                      {project.techStack.length > 4 && (
                        <span
                          className="text-mono-sm px-3 py-1 rounded-full"
                          style={{
                            border: "1px solid var(--color-border)",
                            color: "var(--color-muted)",
                          }}
                        >
                          +{project.techStack.length - 4}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-4 border-t border-[var(--color-border)]">
                      <div className="flex gap-5">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-mono-sm magnetic-wrap hover:text-[var(--color-accent)] transition-colors"
                            style={{ color: "var(--color-fg)" }}
                          >
                            Live ↗
                          </a>
                        )}
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-mono-sm magnetic-wrap hover:text-[var(--color-accent)] transition-colors"
                            style={{ color: "var(--color-fg)" }}
                          >
                            Source ↗
                          </a>
                        )}
                      </div>
                      <span className="text-mono-sm" style={{ color: "var(--color-accent)" }}>
                        Case Study +
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Case Study Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[10005] flex items-center justify-center p-4 md:p-8"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.78)", backdropFilter: "blur(8px)" }}
          onClick={() => setSelected(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          data-lenis-prevent
        >
          <div
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-md p-6 md:p-10"
            style={{
              backgroundColor: "var(--color-bg)",
              border: "1px solid var(--color-border-strong)",
              color: "var(--color-fg)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-6 mb-6 border-b border-[var(--color-border)]">
              <div>
                <span className="text-mono-sm block mb-2" style={{ color: "var(--color-accent)" }}>
                  {selected.caption} — {selected.year}
                </span>
                <h3
                  id="case-study-title"
                  className="text-2xl md:text-4xl font-bold"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  {selected.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close case study"
                className="p-2.5 rounded-full hover:border-[var(--color-accent)] transition-colors"
                style={{ border: "1px solid var(--color-border-strong)" }}
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-base md:text-lg mb-8 leading-relaxed" style={{ color: "var(--color-muted)" }}>
              {selected.description}
            </p>

            <div className="grid md:grid-cols-3 gap-4 mb-8">
              {[
                { label: "01 / PROBLEM", text: selected.problem },
                { label: "02 / SOLUTION", text: selected.solution },
                { label: "03 / IMPACT", text: selected.impact },
              ].map((block) => (
                <div
                  key={block.label}
                  className="p-5 rounded-sm"
                  style={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                  }}
                >
                  <span
                    className="text-mono-sm block mb-3"
                    style={{ color: "var(--color-accent)" }}
                  >
                    {block.label}
                  </span>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--color-fg)" }}>
                    {block.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mb-8">
              <span className="text-mono-sm block mb-3" style={{ color: "var(--color-muted)" }}>
                TECHNOLOGY STACK
              </span>
              <div className="flex flex-wrap gap-2">
                {selected.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-mono-sm px-3.5 py-1.5 rounded-full"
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

            <div className="flex flex-wrap gap-4 pt-6 border-t border-[var(--color-border)]">
              {selected.liveUrl && (
                <a
                  href={selected.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-mono-sm font-medium"
                  style={{
                    backgroundColor: "var(--color-accent)",
                    color: "var(--color-accent-fg)",
                  }}
                >
                  VIEW LIVE DEMO
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
              {selected.githubUrl && (
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-mono-sm font-medium hover:border-[var(--color-accent)] transition-colors"
                  style={{
                    border: "1px solid var(--color-border-strong)",
                    color: "var(--color-fg)",
                  }}
                >
                  VIEW SOURCE CODE
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
