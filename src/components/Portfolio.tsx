"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { Download, Mail } from "lucide-react";
import { profile, sections } from "@/data/cv";
import HeroBackground from "./HeroBackground";
import { Avatar, Identity } from "./Identity";
import Sections, { CvButton } from "./Sections";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);

export default function Portfolio() {
  const heroRef = useRef<HTMLElement>(null);
  const belowRef = useRef<HTMLDivElement>(null);
  const heroSlot = useRef<HTMLDivElement>(null);
  const sideSlot = useRef<HTMLDivElement>(null);
  const sideId = useRef<HTMLDivElement>(null);
  const morph = useRef<HTMLDivElement>(null);
  const morphId = useRef<HTMLDivElement>(null);
  const morphAv = useRef<HTMLDivElement>(null);
  const morphRole = useRef<HTMLDivElement>(null);
  const [docked, setDocked] = useState(false);
  const [active, setActive] = useState<string>(sections[0].id);

  // Scroll-linked move of the profile from the hero into the sidebar.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px)");
    let scale = 0.5;
    let raf = 0;

    const frame = () => {
      raf = 0;
      const hero = heroRef.current;
      if (!hero) return;
      const h = hero.offsetHeight;
      const p = Math.min(1, Math.max(0, window.scrollY / (h * 0.85)));
      const e = ease(p);
      if (belowRef.current) belowRef.current.style.opacity = String(Math.max(0, 1 - p * 2.2));
      setDocked(p >= 0.98);
      if (!mq.matches) return;
      const a = heroSlot.current!.getBoundingClientRect();
      const b = sideSlot.current!.getBoundingClientRect();
      const id = morphId.current!;
      const av = morphAv.current!;
      const rl = morphRole.current!;
      const w = id.offsetWidth;
      const x0 = a.left + (a.width - w) / 2;
      const k = 1 - e;
      av.style.marginLeft = `${(k * (w - av.offsetWidth)) / 2}px`;
      rl.style.marginLeft = `${(k * (w - rl.offsetWidth)) / 2}px`;
      const s = 1 + (scale - 1) * e;
      morph.current!.style.transform = `translate(${x0 + (b.left - x0) * e}px, ${a.top + (b.top - a.top) * e}px) scale(${s})`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const fit = () => {
      const slot = sideSlot.current;
      const id = sideId.current;
      if (slot && id && mq.matches) {
        const col = slot.parentElement!.clientWidth;
        id.style.transform = "none";
        const iw = id.offsetWidth;
        const ih = id.offsetHeight;
        scale = Math.min(0.6, col / iw);
        id.style.transform = `scale(${scale})`;
        slot.style.width = `${iw * scale}px`;
        slot.style.height = `${ih * scale}px`;
      }
      frame();
    };

    const ro = new ResizeObserver(fit);
    ro.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    mq.addEventListener("change", fit);
    document.fonts?.ready.then(fit);
    fit();
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", schedule);
      mq.removeEventListener("change", fit);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // Cursor spotlight.
  useEffect(() => {
    const move = (e: PointerEvent) => {
      document.body.style.setProperty("--mx", `${e.clientX}px`);
      document.body.style.setProperty("--my", `${e.clientY}px`);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  // Highlight the section in view.
  useEffect(() => {
    const spy = new IntersectionObserver(
      (entries) => {
        for (const en of entries) if (en.isIntersecting) setActive(en.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const s of sections) {
      const el = document.getElementById(s.id);
      if (el) spy.observe(el);
    }
    return () => spy.disconnect();
  }, []);

  return (
    <>
      <header ref={heroRef} id="top" className="hero-fade relative h-svh min-h-[600px] overflow-hidden">
        <HeroBackground />

        <div className="absolute inset-x-0 top-0 z-[4] flex items-center justify-between px-[clamp(16px,4vw,48px)] py-5">
          <a href="#top" className="text-lg font-extrabold tracking-[-0.02em]">
            {profile.initials}.
          </a>
          <nav aria-label="Primary" className="flex flex-wrap gap-1.5">
            {[
              ["#about", "About"],
              ["#projects", "Projects"],
              ["#research", "Research"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="hidden rounded-full px-3.5 py-2 text-sm font-semibold text-[#e6e2da] hover:bg-white/10 desk:inline-block"
              >
                {label}
              </a>
            ))}
            <a href="#contact" className="rounded-full bg-ink px-3.5 py-2 text-sm font-semibold text-bg hover:bg-white">
              Contact me
            </a>
          </nav>
        </div>

        <div className="absolute top-[44%] left-1/2 z-[2] w-[min(1100px,94vw)] -translate-x-1/2 -translate-y-1/2 text-center">
          <div className="mb-[22px] inline-flex items-center gap-2 rounded-full bg-bg/45 px-3.5 py-1.5 text-[13px] font-bold backdrop-blur-md">
            <i className="size-2 rounded-full bg-[#5ee08a] shadow-[0_0_0_4px_rgb(94_224_138/0.2)]" />
            {profile.status}
          </div>
          {/* Visible on phones; on wide screens the travelling copy sits on top of it. */}
          <div ref={heroSlot} className="flex flex-col items-center desk:invisible">
            <Identity align="center" as="h1" />
          </div>
          <div ref={belowRef} className="mt-[18px] transition-opacity duration-150 ease-linear">
            <p className="mx-auto mt-[18px] mb-[26px] max-w-[40ch] text-[clamp(17px,2vw,20px)] text-[#e9e5dd]">
              {profile.pitch.before}
              <em className="font-semibold text-ink not-italic">{profile.pitch.em1}</em>
              {profile.pitch.middle}
              <em className="font-semibold text-ink not-italic">{profile.pitch.em2}</em>
              {profile.pitch.after}
            </p>
            <div className="flex flex-wrap justify-center gap-2.5">
              <CvButton className="backdrop-blur-md" />
              <a
                href="#projects"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/30 bg-bg/30 px-5 text-[15px] font-bold backdrop-blur-md transition-transform hover:-translate-y-px"
              >
                See my work
              </a>
            </div>
          </div>
        </div>

        <a
          href="#glance"
          className="absolute bottom-7 left-1/2 z-[2] grid -translate-x-1/2 justify-items-center gap-2 text-xs font-bold text-[#d8d3ca]"
        >
          <span className="cue-mouse" />
          Scroll
        </a>
      </header>

      {/* Phone header that slides in once the hero is gone */}
      <div
        className={`fixed inset-x-0 top-0 z-[5] flex items-center gap-3 border-b border-line bg-bg/90 px-[clamp(16px,4vw,40px)] py-2.5 backdrop-blur-md transition-transform duration-300 desk:hidden ${
          docked ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <Avatar className="size-9 text-[13px]" />
        <b className="hidden text-[15px] whitespace-nowrap min-[560px]:block">{profile.name}</b>
        <nav aria-label="Sections" className="ml-auto flex gap-1 overflow-x-auto [scrollbar-width:none]">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className={`shrink-0 rounded-lg px-2.5 py-2 text-[13px] font-bold ${
                active === s.id ? "bg-panel2 text-ink" : "text-mute"
              }`}
            >
              {s.label}
            </a>
          ))}
        </nav>
      </div>

      {/* The travelling profile (wide screens only) */}
      <div
        ref={morph}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[6] hidden origin-top-left will-change-transform desk:block"
      >
        <div ref={morphId} className="flex w-max flex-col items-start">
          <Identity align="start" avatarRef={morphAv} roleRef={morphRole} />
        </div>
      </div>

      <div className="relative z-[1] mx-auto grid max-w-[1240px] grid-cols-1 gap-[clamp(32px,6vw,88px)] px-[clamp(16px,4vw,40px)] desk:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <aside className="sticky top-0 hidden h-screen flex-col pt-[72px] pb-10 desk:flex">
          <div ref={sideSlot} className="invisible" aria-hidden="true">
            <div ref={sideId} className="flex w-max origin-top-left flex-col items-start">
              <Identity align="start" />
            </div>
          </div>
          <motion.div
            className="flex flex-1 flex-col"
            initial={false}
            animate={docked ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.4 }}
            style={{ pointerEvents: docked ? "auto" : "none" }}
          >
            <p className="mt-1 max-w-[32ch] text-mute">{profile.sidebarBlurb}</p>
            <nav aria-label="Sections" className="mt-10 mb-auto grid gap-1">
              {sections.map((s) => (
                <a
                  key={s.id}
                  href={`#${s.id}`}
                  data-on={active === s.id}
                  className={`side-link flex min-h-[34px] items-center gap-3.5 text-[13px] font-bold hover:text-ink ${
                    active === s.id ? "text-ink" : "text-dim"
                  }`}
                >
                  {s.label}
                </a>
              ))}
            </nav>
            <div className="mt-6 flex gap-2">
              {[
                { href: profile.links.github, label: "GitHub", icon: <GitHubIcon className="size-5" />, ext: true },
                { href: profile.links.linkedin, label: "LinkedIn", icon: <LinkedInIcon className="size-5" />, ext: true },
                { href: `mailto:${profile.email}`, label: "Email", icon: <Mail className="size-5" aria-hidden />, ext: false },
                ...(profile.links.cv
                  ? [{ href: profile.links.cv, label: "Download CV", icon: <Download className="size-5" aria-hidden />, ext: false }]
                  : []),
              ].map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  aria-label={l.label}
                  title={l.label}
                  {...(l.ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="grid size-11 place-items-center rounded-xl border border-line text-mute hover:border-edge hover:text-ink"
                >
                  {l.icon}
                </a>
              ))}
            </div>
          </motion.div>
        </aside>

        <main className="pt-10 pb-6 desk:pt-[72px]">
          <Sections />
        </main>
      </div>
    </>
  );
}
