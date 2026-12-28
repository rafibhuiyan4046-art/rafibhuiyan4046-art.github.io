import { profile } from "@/lib/profile";
import { Link } from "@tanstack/react-router";

import { contactEmail, socialLinks } from "@/lib/social";

export function SiteFooter() {
  return (
    <footer className="border-t bg-surface/40">
      <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link to="/about" className="hover:text-foreground">
            About
          </Link>
          <Link to="/services" className="hover:text-foreground">
            Services
          </Link>
          <Link to="/contact" className="hover:text-foreground">
            Contact
          </Link>
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
          <a href={`mailto:${contactEmail}`} className="hover:text-foreground">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
