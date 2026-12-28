import { profile } from "@/lib/profile";
import { createFileRoute, Link } from "@tanstack/react-router";

import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import { services, steps } from "@/lib/content";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: `Services — ${profile.name}` },
      {
        name: "description",
        content:
          `How ${profile.name} can help: simple websites, page layouts, basic computer help and study support.`,
      },
      { property: "og:title", content: `Services — ${profile.name}` },
      {
        property: "og:description",
        content:
          `How ${profile.name} can help: simple websites, page layouts, basic computer help and study support.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Services,
});

function Services() {
  return (
    <>
      <PageIntro
        eyebrow="Services"
        title="Small tasks, done with care."
        lead="I'm still a student, so I take on work that matches what I've learned. Here is how I can help right now."
      />

      <section className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((service) => (
            <article key={service.title} className="card-tint rounded-2xl p-7 transition-transform hover:-translate-y-1">
              <span className="flex size-12 items-center justify-center rounded-xl bg-linear-to-br from-primary to-primary-glow text-primary-foreground shadow-sm">
                <service.icon className="size-5" />
              </span>
              <h2 className="mt-5 text-lg font-semibold">{service.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-t bg-surface/40">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <h2 className="font-display text-3xl">How it works</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-primary pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                  Step {i + 1}
                </p>
                <h3 className="mt-2 text-base font-semibold">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
          <Button asChild size="lg" className="mt-10">
            <Link to="/contact">Ask me about a task</Link>
          </Button>
        </div>
      </section>
    </>
  );
}
