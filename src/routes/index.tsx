import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import portrait from "@/assets/rafi-portrait.webp.asset.json";
import { TypingHeadline } from "@/components/typing-headline";
import { Button } from "@/components/ui/button";
import { profile, skillGroups } from "@/lib/profile";
import { focus } from "@/lib/content";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${profile.name} — Portfolio` },
      {
        name: "description",
        content:
          `Portfolio of ${profile.name}, a ${profile.field} student at ${profile.institute}.`,
      },
      { property: "og:title", content: `${profile.name}` },
      {
        property: "og:description",
        content:
          `Portfolio of ${profile.name}, a ${profile.field} student at ${profile.institute}.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="mx-auto grid max-w-5xl items-center gap-12 px-6 pt-14 pb-16 sm:pt-20 sm:pb-24 md:grid-cols-[3fr_2fr]">
        <div>
        <p className="inline-flex items-center gap-2 glass rounded-full px-3 py-1 text-xs font-medium text-muted-foreground">
          <span className="size-1.5 rounded-full bg-primary" />
          {profile.field} student
        </p>
        <h1 className="mt-6 max-w-3xl font-display text-5xl leading-[1.05] sm:text-6xl">
            <TypingHeadline />
          </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          I'm a {profile.semester} semester student at {profile.institute}. This site is
          where I share who I am, what I'm studying and how I can help. I'm also learning to work
          with AI tools and automation.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <Link to="/contact">
              Get in touch <ArrowRight />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link to="/about">More about me</Link>
          </Button>
        </div>
        </div>

        <div className="relative mx-auto w-full max-w-xs md:max-w-none">
          <div className="relative aspect-square overflow-hidden rounded-[2.5rem] bg-linear-to-br from-primary to-primary-glow shadow-soft ring-1 ring-(--glass-border)">
            <img
              src={portrait.url}
              alt={`Portrait of ${profile.name}`}
              width={880}
              height={880}
              fetchPriority="high"
              className="size-full object-cover object-top"
            />
          </div>
          <p className="dark glass-night absolute -bottom-4 left-1/2 -translate-x-1/2 rounded-full px-4 py-2 text-xs font-medium whitespace-nowrap">
            {profile.semester} semester · {profile.field}
          </p>
        </div>
      </section>

      <section className="border-y bg-surface/40">
        <div className="mx-auto grid max-w-5xl gap-5 px-6 py-16 md:grid-cols-3">
          {focus.map((item) => (
            <article key={item.title} className="card-tint rounded-2xl p-6 transition-transform hover:-translate-y-1">
              <span className="flex size-11 items-center justify-center rounded-xl bg-linear-to-br from-primary to-primary-glow text-primary-foreground shadow-sm">
                <item.icon className="size-5" />
              </span>
              <h2 className="mt-5 text-base font-semibold">{item.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-16 sm:py-20">
        <div className="grid gap-8 md:grid-cols-[1fr_2fr] md:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">Skills</p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl">What I'm working on</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.title} className="card-tint rounded-2xl p-5">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {group.title}
                </h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="chip-fill cursor-default rounded-full px-3 py-1.5 text-sm font-medium"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 pb-20">
        <div className="rounded-3xl bg-linear-to-br from-primary to-primary-glow px-8 shadow-soft py-12 text-primary-foreground sm:px-12">
          <h2 className="max-w-xl font-display text-3xl sm:text-4xl">
            Have an idea, a question or an opportunity?
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/80">
            I'd be glad to hear from you. Send me a message and I'll get back to you.
          </p>
          <Button asChild size="lg" variant="secondary" className="mt-7">
            <Link to="/contact">
              Send a message <ArrowRight />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
