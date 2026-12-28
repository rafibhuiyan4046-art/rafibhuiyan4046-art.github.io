import { createFileRoute, Link } from "@tanstack/react-router";

import { BookOpen, Building2, CalendarDays, GraduationCap } from "lucide-react";

import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import { profile } from "@/lib/profile";
import { values } from "@/lib/content";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: `About — ${profile.name}` },
      {
        name: "description",
        content:
          `About ${profile.name}: a ${profile.semester} semester ${profile.field} student at ${profile.institute}.`,
      },
      { property: "og:title", content: `About — ${profile.name}` },
      {
        property: "og:description",
        content:
          `About ${profile.name}: a ${profile.semester} semester ${profile.field} student at ${profile.institute}.`,
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: About,
});

const facts = [
  { label: "Field", value: profile.field, icon: BookOpen },
  { label: "Institute", value: profile.institute, icon: Building2 },
  { label: "Currently", value: `${profile.semester} semester`, icon: CalendarDays },
];

function About() {
  return (
    <>
      <PageIntro
        eyebrow="About"
        title="A student at the start of the journey."
        lead={`I'm ${profile.name}, a ${profile.field} student. I don't have finished projects to show yet, and that's exactly what I'm working towards.`}
      />

      <section className="mx-auto grid max-w-5xl gap-12 px-6 py-16 md:grid-cols-[3fr_2fr]">
        <div className="space-y-5 text-lg leading-8 text-foreground/85">
          <h2 className="font-display text-3xl text-foreground">My story so far</h2>
          <p>
            I study {profile.field} at {profile.institute}, where I'm now in my {profile.semester}{" "}
            semester. My courses cover programming, databases, networking and how
            computers work underneath.
          </p>
          <p>
            Outside class, I spend time learning how websites are made and practising with small
            exercises of my own. My goal for the coming semesters is to turn that practice into
            real projects I can share here.
          </p>
          <p>
            I also use AI tools such as ChatGPT, Claude and Gemini, and I'm learning to connect
            them into automated workflows with n8n. I work on both Windows and Linux, write simple
            shell scripts, and I'm curious about cybersecurity, which I want to study more deeply.
          </p>
          <p>
            If you're a teacher, a fellow student or someone with a small task that needs a
            motivated learner, I'd love to hear from you.
          </p>
        </div>

        <aside className="card-tint h-fit overflow-hidden rounded-3xl">
          <div className="flex items-center gap-3 bg-linear-to-br from-primary to-primary-glow px-6 py-5 text-primary-foreground">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/15">
              <GraduationCap className="size-6" />
            </span>
            <div className="min-w-0">
              <h2 className="font-display text-2xl leading-tight">Education</h2>
              <p className="text-xs text-primary-foreground/80">Where I am right now</p>
            </div>
          </div>
          <dl className="space-y-5 p-6">
            {facts.map((fact) => (
              <div key={fact.label} className="flex gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/12 text-primary">
                  <fact.icon className="size-4" />
                </span>
                <div className="min-w-0">
                  <dt className="text-xs font-semibold uppercase tracking-wider text-primary">
                    {fact.label}
                  </dt>
                  <dd className="mt-0.5 text-base font-medium">{fact.value}</dd>
                </div>
              </div>
            ))}
          </dl>
        </aside>
      </section>

      <section className="border-t bg-surface/40">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-display text-3xl">How I like to work</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {values.map((value, i) => (
              <article key={value.title} className="card-tint rounded-2xl p-6 transition-transform hover:-translate-y-1 active:-translate-y-1">
                <p className="font-display text-2xl text-primary">0{i + 1}</p>
                <h3 className="mt-3 text-base font-semibold">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{value.text}</p>
              </article>
            ))}
          </div>
          <Button asChild size="lg" className="mt-10">
            <Link to="/contact">Get in touch</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
