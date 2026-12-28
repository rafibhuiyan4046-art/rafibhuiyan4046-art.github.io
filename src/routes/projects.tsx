import { profile } from "@/lib/profile";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";

import { PageIntro } from "@/components/page-intro";
import { categories, myProjects, type Category } from "@/lib/projects";

export const Route = createFileRoute("/projects")({
  head: () => ({ meta: [{ title: `Projects — ${profile.name}` }] }),
  component: Projects,
});

function Projects() {
  const [id, setId] = useState<Category>("web");
  // Resting the mouse on a subject shows its projects; touch and keyboard users click.
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const cancelHover = () => clearTimeout(timer.current);
  useEffect(() => cancelHover, []);
  const group = categories.find((c) => c.id === id)!;
  const real = myProjects.filter((p) => p.category === id);
  const items = real.length
    ? real.map((p) => ({ ...p, sample: false }))
    : group.samples.map(([title, description]) => ({ title, description, link: undefined, sample: true }));
  return (
    <>
      <PageIntro eyebrow="Projects" title="What I build and practise." lead="Pick a skill. Cards marked “Sample idea” are planned practice projects, not finished work." />
      <section className="mx-auto grid max-w-5xl gap-8 px-6 pb-20 md:grid-cols-[16rem_1fr]">
        <div className="flex flex-wrap gap-2 md:flex-col">
          {/* নরম রং বদলাতে নিচের from-pink-200, via-purple-200, to-indigo-200 বদলাও */}
          {categories.map((c) => (
            <button key={c.id} type="button" onClick={() => setId(c.id)} aria-pressed={c.id === id}
              onPointerEnter={(e) => {
                cancelHover();
                if (e.pointerType === "mouse") timer.current = setTimeout(() => setId(c.id), 120);
              }}
              onPointerLeave={cancelHover}
              className={`rounded-2xl border px-4 py-2.5 text-left text-sm font-medium bg-linear-to-r from-pink-200 via-purple-200 to-indigo-200 dark:from-pink-900/60 dark:via-purple-900/60 dark:to-indigo-900/60 bg-no-repeat transition-[background-size,border-color] duration-500 ease-out hover:bg-[length:100%_100%] hover:border-purple-300 focus-visible:bg-[length:100%_100%] motion-reduce:transition-none ${c.id === id ? "bg-[length:100%_100%] border-purple-400" : "bg-[length:0%_100%]"}`}>
              {c.name}
            </button>
          ))}
        </div>
        <ul className="border-t">
          {items.map((p) => (
            <li key={p.title} className="border-b py-5">
              <h2 className="font-display text-2xl">{p.title}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{p.description}</p>
              {p.sample && <span className="mt-2 inline-block rounded-full border px-2.5 py-0.5 text-xs">Sample idea</span>}
              {p.link && <a href={p.link} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-primary underline">View project</a>}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
