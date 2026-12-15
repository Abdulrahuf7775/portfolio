import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ProjectMedia } from "@/components/ProjectMedia";
import { profile, projects } from "@/data/cv";

/** One page per project that has a `slug` in `src/data/cv.ts`. */
export function generateStaticParams() {
  return projects.flatMap((p) => (p.slug ? [{ slug: p.slug }] : []));
}

const find = (slug: string) => projects.find((p) => p.slug === slug);

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = find((await params).slug);
  if (!p) return {};
  return { title: `${p.name} · ${profile.name}`, description: p.summary };
}

const list = "list-disc pl-[18px] text-[15px] text-mute";

export default function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<main className="min-h-screen" />}>
      <ProjectDetail params={params} />
    </Suspense>
  );
}

async function ProjectDetail({ params }: Pick<PageProps<"/projects/[slug]">, "params">) {
  const p = find((await params).slug);
  if (!p) notFound();

  const back = (
    <Link href="/#projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-acc">
      <ArrowLeft className="size-4" aria-hidden /> All projects
    </Link>
  );

  return (
    <main className="mx-auto max-w-[760px] px-5 py-8">
      {back}
      <p className="mt-6 text-xs font-bold text-mute">{p.meta}</p>
      <h1 className="mt-2 text-[clamp(28px,5vw,40px)] leading-[1.15] font-extrabold tracking-[-0.02em]">{p.name}</h1>
      <p className="mt-4 mb-8 text-[17px] text-mute">{p.summary}</p>

      {p.points.length > 0 && (
        <section className="mb-8">
          <h2 className="mb-3 text-lg font-bold">What I did</h2>
          <ul className={list}>
            {p.points.map((x) => (
              <li key={x} className="mb-2">
                {x}
              </li>
            ))}
          </ul>
        </section>
      )}
      {p.groups?.map((g) => (
        <section key={g.label} className="mb-8">
          <h2 className="mb-3 text-lg font-bold">{g.label}</h2>
          <ul className={list}>
            {g.points.map((x) => (
              <li key={x} className="mb-2">
                {x}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <ProjectMedia videos={p.videos} images={p.images} name={p.name} />

      {p.links && p.links.length > 0 && (
        <ul className="mb-6 flex flex-wrap gap-x-5 gap-y-1">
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
      <ul className="mb-8 flex flex-wrap gap-1.5" aria-label="Tools and topics">
        {p.tags.map((t) => (
          <li key={t} className="rounded-full bg-[rgb(45_212_191/0.1)] px-2.5 py-1 text-xs font-bold text-acc">
            {t}
          </li>
        ))}
      </ul>
      {back}
    </main>
  );
}
