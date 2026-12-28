import { profile } from "@/lib/profile";
import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, CheckCircle2, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { useState, type FormEvent } from "react";

import { PageIntro } from "@/components/page-intro";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema } from "@/lib/contact.schema";
import { contactWay } from "@/lib/contact-way";
import { contactEmail, socialLinks, whatsappHref } from "@/lib/social";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact — ${profile.name}` },
      {
        name: "description",
        content: `Send a message to ${profile.name} about a question, a task or an opportunity.`,
      },
      { property: "og:title", content: `Contact — ${profile.name}` },
      {
        property: "og:description",
        content: `Send a message to ${profile.name} about a question, a task or an opportunity.`,
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Contact,
});

const instagram = socialLinks.find((link) => link.label === "Instagram")?.href ?? "";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

function Contact() {
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  // Email typed: the button sends by email. Phone number typed: it sends on WhatsApp.
  const way = contactWay(values.email);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = contactSchema.pick({ name: true, message: true }).safeParse(values);
    const next: Errors = {};
    for (const issue of parsed.error?.issues ?? []) {
      const key = issue.path[0];
      if ((key === "name" || key === "message") && !next[key]) next[key] = issue.message;
    }
    if (!way) next.email = "Please enter a valid email address or phone number.";
    setErrors(next);
    if (!way || !parsed.success) return;

    const label = way === "email" ? "Email" : "Phone";
    const body = `${values.message}\n\nName: ${values.name}\n${label}: ${values.email}`;
    if (way === "email") {
      const subject = `Message from ${values.name}`;
      window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    } else {
      window.open(`${whatsappHref}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    }
    setSent(true);
  }

  const set = (key: keyof typeof values) => (value: string) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  return (
    <>
      <PageIntro
        eyebrow="Contact"
        title="Let's talk."
        lead="Have a question, a small task or an opportunity for a student? Write it below and send it by WhatsApp or email."
      />

      <section className="mx-auto grid max-w-5xl gap-10 px-6 py-16 md:grid-cols-[2fr_3fr]">
        <div className="space-y-6">
          <h2 className="font-display text-3xl">Contact details</h2>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <Mail className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="font-medium">Email</p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="break-words text-muted-foreground hover:text-foreground"
                >
                  {contactEmail}
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <Phone className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="font-medium">Phone / WhatsApp</p>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground"
                >
                  {profile.phone}
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <Instagram className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="font-medium">Instagram</p>
                <a href={instagram} target="_blank" rel="noopener noreferrer" className="break-all text-muted-foreground hover:text-foreground">
                  {instagram.replace(/^https:\/\/(www\.)?instagram\.com\/|\/$/g, "")}
                </a>
              </div>
            </li>
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-5 shrink-0 text-primary" />
              <div className="min-w-0">
                <p className="font-medium">Studying at</p>
                <p className="text-muted-foreground">{profile.institute}</p>
              </div>
            </li>
          </ul>
          <div>
            <p className="text-sm font-medium">Find me online</p>
            <ul className="mt-3 flex flex-wrap gap-2.5">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="chip-fill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium"
                  >
                    {link.label}
                    <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`mailto:${contactEmail}`}
                  className="chip-fill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium"
                >
                  Email
                  <Mail className="size-3.5" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="dark glass-night rounded-3xl p-6 sm:p-8">
          {sent ? (
            <div role="status" className="py-8 text-center">
              <CheckCircle2 className="mx-auto size-10 text-primary" />
              <h2 className="mt-4 text-lg font-semibold">Almost done</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Press Send in the app that opened to deliver your message.
              </p>
            </div>
          ) : (
            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="space-y-2">
                <Label htmlFor="name">Your name</Label>
                <Input
                  id="name"
                  value={values.name}
                  onChange={(e) => set("name")(e.target.value)}
                  autoComplete="name"
                  maxLength={100}
                  aria-invalid={errors.name ? true : undefined}
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Your email or phone number</Label>
                <Input
                  id="email"
                  type="text"
                  placeholder="name@example.com or 01XXXXXXXXX"
                  value={values.email}
                  onChange={(e) => set("email")(e.target.value)}
                  autoComplete="on"
                  maxLength={255}
                  aria-invalid={errors.email ? true : undefined}
                />
                {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  rows={6}
                  value={values.message}
                  onChange={(e) => set("message")(e.target.value)}
                  maxLength={2000}
                  aria-invalid={errors.message ? true : undefined}
                />
                {errors.message && <p className="text-sm text-destructive">{errors.message}</p>}
              </div>
              <Button type="submit" size="lg" className="w-full">
                {way === "phone" ? "Send on WhatsApp" : way === "email" ? "Send by email" : "Send message"}
              </Button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
