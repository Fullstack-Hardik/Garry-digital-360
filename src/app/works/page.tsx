import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Images } from "lucide-react";
import Navbar from "@/components/navbar";
import MeadowRiseFooter from "@/components/ui/meadow-rise-footer";
import PageBackground from "@/components/ui/page-background";
import { WORKS } from "@/data/works";

export const metadata: Metadata = {
  title: "Our Work | Garry Digital 360",
  description: "Browse website and full-stack projects from Garry Digital 360’s portfolio, with project screenshots, design previews, and links to selected sites.",
  alternates: { canonical: "/works" },
};

export default function WorksPage() {
  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-white text-slate-900">
      <PageBackground />
      <Navbar />
      <main className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl pt-14 pb-10 text-center sm:pt-20 sm:pb-14">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-white bg-white/80 px-4 py-2 text-xs font-semibold tracking-[0.16em] uppercase text-indigo-800 shadow-sm">
            <Images aria-hidden="true" className="size-4" /> Portfolio
          </p>
          <h1 className="font-asimovian mt-5 text-5xl leading-none font-extrabold tracking-tight text-slate-950 sm:text-7xl">
            Our work<span className="text-indigo-600">.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-700 sm:text-lg">
            Websites, digital products and tools from our portfolio. Explore the projects and open available live sites.
          </p>
        </header>

        <section aria-labelledby="gallery-title">
          <div className="mb-4 flex items-baseline justify-between gap-4">
            <h2 id="gallery-title" className="text-lg font-semibold tracking-tight sm:text-xl">Project gallery</h2>
            <p className="text-sm text-slate-600">{WORKS.length} projects</p>
          </div>
          <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WORKS.map((work, index) => {
              const image = work.image ?? `/works/${work.id}.webp`;
              const isExternal = work.href?.startsWith("http");
              const isRemoteImage = Boolean(work.image);
              return (
                <li key={work.id} className="group flex min-w-0 flex-col overflow-hidden rounded-[1.4rem] border border-white bg-white/90 shadow-[0_8px_32px_rgba(49,46,129,0.09)] transition-shadow hover:shadow-[0_12px_36px_rgba(49,46,129,0.16)]">
                  <a
                    href={work.href || image}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={`Open ${work.name}${isExternal ? " live site (new tab)" : ""}`}
                    className={`relative block aspect-[16/10] overflow-hidden focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-indigo-600 focus-visible:outline-none ${work.screenshot ? "bg-slate-100" : "bg-slate-950"}`}
                  >
                    {isRemoteImage ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={image}
                        alt={work.imageAlt}
                        loading={index < 3 ? "eager" : "lazy"}
                        className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    ) : (
                      <Image
                        src={image}
                        alt={work.imageAlt}
                        fill
                        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 50vw, 100vw"
                        loading={index === 0 ? "eager" : "lazy"}
                        className={work.screenshot ? "object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" : "object-contain"}
                      />
                    )}
                    <span className="absolute bottom-3 left-3 rounded-full border border-white/70 bg-white/95 px-3 py-1 text-[11px] font-semibold text-slate-800 shadow-sm">
                      {work.screenshot ? "Live-site screenshot" : "Portfolio illustration"}
                    </span>
                  </a>
                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <p className="text-xs font-semibold tracking-widest text-indigo-800 uppercase">{work.category}</p>
                    <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-950">{work.name}</h3>
                    <p className="mt-2 mb-5 text-sm leading-relaxed text-slate-700">{work.summary}</p>
                    {work.href ? (
                      isExternal ? (
                        <a href={work.href} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50 px-3.5 py-2 text-sm font-semibold text-indigo-900 hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-indigo-600">
                          Visit live site <ArrowUpRight aria-hidden="true" className="size-4" />
                        </a>
                      ) : (
                        <Link href={work.href} className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50 px-3.5 py-2 text-sm font-semibold text-indigo-900 hover:bg-indigo-100 focus-visible:outline-2 focus-visible:outline-indigo-600">
                          Visit site <ArrowUpRight aria-hidden="true" className="size-4" />
                        </Link>
                      )
                    ) : (
                      <a href={image} target="_blank" rel="noreferrer" className="mt-auto inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-indigo-600">
                        View illustration <ArrowUpRight aria-hidden="true" className="size-4" />
                      </a>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <div className="mt-12 flex justify-center">
          <Link href="/contact" className="inline-flex items-center gap-2 rounded-full bg-slate-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
            Start a project <ArrowRight aria-hidden="true" className="size-4" />
          </Link>
        </div>
      </main>
      <div className="relative z-10"><MeadowRiseFooter /></div>
    </div>
  );
}
