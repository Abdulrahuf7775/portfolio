"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Mail } from "lucide-react";
import {
  about,
  certifications,
  contact,
  education,
  experience,
  glance,
  profile,
  projects,
  research,
  skills,
  type Entry,
  type Project,
} from "@/data/cv";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { ProjectMedia } from "./ProjectMedia";

/** Renders **bold** spans from the data file. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") ? (
          <b key={i} className="font-bold text-ink">
            {part.slice(2, -2)}
          </b>
        ) : (
          part
        ),
      )}
    </>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  return (
    <motion.section
      id={id}
      className="mb-28"
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <SecTitle>{title}</SecTitle>
      {children}
    </motion.section>
  );
}

function SecTitle({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <h2 className={`sec-title mb-7 flex items-center gap-3 text-[13px] font-extrabold text-mute ${className}`}>
      {children}
    </h2>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Tools and topics">
      {items.map((t) => (
        <li key={t} className="rounded-full bg-[rgb(45_212_191/0.1)] px-2.5 py-1 text-xs font-bold text-acc">
          {t}
        </li>
      ))}
    </ul>
  );
}

function Bullets({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ul className="mb-3 list-disc pl-[18px] text-[15px] text-mute">
      {items.map((x) => (
        <li key={x} className="mb-1">
          {x}
        </li>
      ))}
    </ul>
  );
}

function Timeline({ entries }: { entries: Entry[] }) {
  return (
    <div className="timeline relative pl-7">
      {entries.map((e) => (
        <article
          key={e.title + e.when}
          className="timeline-dot relative mb-3 rounded-2xl border border-transparent px-5 py-[18px] transition-colors duration-200 hover:border-line hover:bg-panel"
        >
          <div className="text-xs font-bold text-mute">{e.when}</div>
          <h3 className="mt-1 mb-2 text-lg leading-[1.35] font-bold">
            {e.title} · <span className="text-acc">{e.org}</span>
          </h3>
          <Bullets items={e.points} />
          {e.tags && <Tags items={e.tags} />}
        </article>
      ))}
    </div>
  );
}

function ProjectCard({ p }: { p: Project }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className={`overflow-hidden rounded-[18px] border border-line bg-panel transition-colors hover:border-edge ${
        p.featured ? "col-span-full" : ""
      }`}
    >
      <div
        className={`flex flex-col justify-center px-6 pb-3.5 ${p.featured ? "h-[150px]" : "h-[130px]"}`}
        style={{ background: `linear-gradient(135deg, ${p.color}33, ${p.color}08)` }}
      >
        <div
          className="text-[clamp(40px,5vw,64px)] leading-none font-extrabold tracking-[-0.03em]"
          style={{ color: p.color }}
        >
          {p.metric}
        </div>
        <div className="mt-2 text-sm font-semibold text-mute">{p.metricLabel}</div>
      </div>
      <div className="px-[18px] pt-4 pb-5">
        <div className="text-xs font-bold text-mute">{p.meta}</div>
        <h3 className="mt-1 mb-2 text-lg leading-[1.35] font-bold">{p.name}</h3>
        <p className="mb-4 text-[15px] text-mute">{p.summary}</p>
        {p.slug ? (
          // Short card: videos and one cover picture; the rest is on the project page.
          <>
            <ProjectMedia videos={p.videos} name={p.name} />
            {p.images?.[0] && (
              <Link href={`/projects/${p.slug}`} tabIndex={-1} aria-hidden className="mb-4 block">
                <Image
                  src={p.images[0].src}
                  alt=""
                  width={p.images[0].width}
                  height={p.images[0].height}
                  sizes="(min-width: 900px) 700px, 92vw"
                  className={`aspect-video w-full rounded-xl border border-line ${
                    p.images[0].photo ? "object-cover" : "bg-white object-contain"
                  }`}
                />
              </Link>
            )}
            <Link
              href={`/projects/${p.slug}`}
              className="mb-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-acc bg-[rgb(94_234_212/0.1)] px-5 text-sm font-bold text-acc"
            >
              See what I did <ArrowRight className="size-4" aria-hidden />
              <span className="sr-only">on {p.name}</span>
            </Link>
          </>
        ) : (
          <>
            <details className="more-details mb-3" open={p.featured}>
              <summary className="flex min-h-8 cursor-pointer items-center text-sm font-bold text-acc">
                {p.featured ? "How I built it" : "Read more"}
              </summary>
              {p.points.length > 0 && (
                <ul className="mt-1.5 list-disc pl-[18px] text-[15px] text-mute">
                  {p.points.map((x) => (
                    <li key={x} className="mb-1.5">
                      {x}
                    </li>
                  ))}
                </ul>
              )}
              {p.groups?.map((g) => (
                <div key={g.label} className="mt-3">
                  <h4 className="mb-1 text-sm font-bold text-ink">{g.label}</h4>
                  <ul className="list-disc pl-[18px] text-[15px] text-mute">
                    {g.points.map((x) => (
                      <li key={x} className="mb-1.5">
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </details>
            {p.links && p.links.length > 0 && (
              <ul className="mb-3 flex flex-wrap gap-x-5 gap-y-1">
                {p.links.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-8 items-center gap-1.5 border-b border-acc text-sm font-bold"
                    >
                      {l.label} <ArrowRight className="size-4" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
        <Tags items={p.tags} />
      </div>
    </motion.article>
  );
}

const pill =
  "inline-flex min-h-[46px] items-center gap-2 rounded-full border px-5 text-[15px] font-bold transition-transform hover:-translate-y-px";

export function CvButton({ className = "" }: { className?: string }) {
  const href = profile.links.cv ?? `mailto:${profile.email}?subject=CV%20request`;
  return (
    <a
      href={href}
      {...(profile.links.cv ? { download: "" } : {})}
      className={`${pill} border-acc bg-[rgb(94_234_212/0.1)] text-acc ${className}`}
    >
      <Download className="size-4" aria-hidden />
      {profile.links.cv ? "Download CV" : "Request my CV"}
    </a>
  );
}

export default function Sections() {
  return (
    <>
      <Section id="glance" title="At a glance">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="col-span-2 row-span-2 flex flex-col justify-end rounded-[18px] border border-line bg-linear-150 from-[rgb(94_234_212/0.12)] to-panel to-70% p-[18px]">
            <div className="text-[clamp(30px,3.4vw,44px)] leading-none font-extrabold tracking-[-0.03em]">
              {glance.big.value}
              <small className="text-[0.5em] text-acc">{glance.big.unit}</small>
            </div>
            <span className="mt-2 block text-[13px] font-semibold text-mute">{glance.big.label}</span>
          </div>
          {glance.stats.map((s) => (
            <div key={s.label} className="rounded-[18px] border border-line bg-panel p-[18px]">
              <div className="text-[clamp(30px,3.4vw,44px)] leading-none font-extrabold tracking-[-0.03em]">
                {s.value}
                {s.unit && <small className="text-[0.5em] text-acc">{s.unit}</small>}
              </div>
              <span className="mt-2 block text-[13px] font-semibold text-mute">{s.label}</span>
            </div>
          ))}
        </div>
      </Section>

      <Section id="about" title="About">
        <p className="mb-5 text-[clamp(24px,2.6vw,32px)] leading-tight font-bold tracking-[-0.015em] text-ink">
          {about.lead}
        </p>
        {about.paragraphs.map((p, i) => (
          <p key={i} className="mb-4 max-w-[62ch] text-mute">
            <Rich text={p} />
          </p>
        ))}
      </Section>

      <Section id="experience" title="Experience">
        <Timeline entries={experience} />
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-2 inline-flex min-h-[34px] items-center gap-2 border-b border-acc font-bold"
        >
          See more on LinkedIn <ArrowRight className="size-4" aria-hidden />
        </a>
      </Section>

      <Section id="projects" title="Projects">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {projects.map((p) => (
            <ProjectCard key={p.name} p={p} />
          ))}
        </div>
      </Section>

      <Section id="research" title="Research">
        <article className="rounded-2xl border border-line bg-panel px-5 py-[18px]">
          <div className="text-xs font-bold text-mute">{research.when}</div>
          <h3 className="mt-1 mb-2 text-lg leading-[1.35] font-bold">{research.title}</h3>
          <p className="mb-4 text-sm text-mute">
            {research.authorsBefore}
            <b className="font-bold text-ink">{research.me}</b>
            {research.authorsAfter}
          </p>
          <p className="mb-4 max-w-[62ch] text-mute">{research.summary}</p>
          <Tags items={research.tags} />
        </article>
      </Section>

      <Section id="education" title="Education">
        <Timeline entries={education} />
        <SecTitle className="mt-12">Certifications and training</SecTitle>
        <ul className="flex flex-wrap gap-2">
          {certifications.map((c) => (
            <li key={c} className="rounded-[10px] border border-line bg-panel px-3.5 py-2 text-sm font-semibold">
              {c}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="skills" title="Skills">
        <div className="grid gap-[18px]">
          {skills.map((g) => (
            <div key={g.group}>
              <h3 className="mb-2.5 text-sm font-bold">{g.group}</h3>
              <ul className="flex flex-wrap gap-2">
                {g.items.map((s) => (
                  <li key={s} className="rounded-[10px] border border-line bg-panel px-3.5 py-2 text-sm font-semibold">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <div className="rounded-2xl border border-line bg-panel p-[clamp(24px,4vw,40px)]">
          <h3 className="mb-2.5 text-[clamp(28px,3.4vw,40px)] leading-[1.1] font-bold tracking-[-0.02em]">
            {contact.heading}
          </h3>
          <p className="mb-[22px] max-w-[62ch] text-mute">{contact.body}</p>
          <div className="flex flex-wrap gap-2.5">
            <a href={`mailto:${profile.email}`} className={`${pill} border-acc bg-[rgb(94_234_212/0.1)] text-acc`}>
              <Mail className="size-4" aria-hidden />
              {profile.email}
            </a>
            <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer" className={`${pill} border-edge`}>
              <LinkedInIcon className="size-4" />
              LinkedIn
            </a>
            <a href={profile.links.github} target="_blank" rel="noopener noreferrer" className={`${pill} border-edge`}>
              <GitHubIcon className="size-4" />
              GitHub
            </a>
            {profile.links.cv && <CvButton className="" />}
          </div>
        </div>
      </Section>

      <footer className="pt-2 pb-16 text-[13px] text-dim">
        © {profile.name}. Designed in Figma, built with Next.js, Tailwind CSS and Motion,
        hosted on Vercel.
      </footer>
    </>
  );
}
