import { profile } from "@/lib/profile";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { Briefcase, FolderKanban, House, Mail, User } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import avatar from "@/assets/rafi-avatar-full.webp.asset.json";

import { ThemeToggle } from "./theme-toggle";

const links = [
  { to: "/", label: "Home", icon: House },
  { to: "/about", label: "About", icon: User },
  { to: "/services", label: "Services", icon: Briefcase },
  { to: "/projects", label: "Projects", icon: FolderKanban },
  { to: "/contact", label: "Contact", icon: Mail },
] as const;

// How long the pointer rests on a menu item before its page opens without a click.
const HOVER_OPEN_DELAY_MS = 120;

export function SiteHeader() {
  const navigate = useNavigate();
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function cancelHover() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }

  function openOnHover(to: (typeof links)[number]["to"]) {
    cancelHover();
    timer.current = setTimeout(() => void navigate({ to }), HOVER_OPEN_DELAY_MS);
  }

  useEffect(() => cancelHover, []);

  // The pill slides under whichever tab is active.
  const pathname = useLocation({ select: (l) => l.pathname });
  const nav = useRef<HTMLElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  useEffect(() => {
    const move = () => {
      const a = nav.current?.querySelector<HTMLElement>('[data-status="active"]');
      setPill({ left: a?.offsetLeft ?? 0, width: a?.offsetWidth ?? 0 });
    };
    move();
    void document.fonts?.ready.then(move);
    window.addEventListener("resize", move);
    return () => window.removeEventListener("resize", move);
  }, [pathname]);

  return (
    <header className="sticky top-3 z-40 px-4 pt-3">
      <div className="dark glass-night mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-2 rounded-3xl px-4 py-2.5 lg:flex lg:justify-between lg:rounded-full lg:px-5">
        <Link to="/" className="flex min-w-0 items-center gap-3 lg:shrink-0">
          <img
            src={avatar.url}
            alt=""
            width={160}
            height={160}
            className="size-11 max-w-none shrink-0 aspect-square rounded-full bg-linear-to-br from-primary to-primary-glow object-cover object-top ring-2 ring-primary/60"
          />
          <span className="min-w-0">
            <span className="name-shine block truncate">{profile.name}</span>
            <span className="block text-[0.7rem] text-muted-foreground">Portfolio</span>
          </span>
        </Link>
        <div className="lg:order-last">
          <ThemeToggle />
        </div>
        <nav
          ref={nav}
          aria-label="Main"
          className="relative col-span-2 flex items-center justify-between gap-1 text-sm lg:ml-auto lg:justify-end"
        >
          <span aria-hidden="true" className="absolute inset-y-0 rounded-2xl sm:rounded-full border border-primary/50 bg-primary/15 transition-all duration-500 ease-[cubic-bezier(.3,1.4,.5,1)] motion-reduce:transition-none" style={pill} />
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              activeOptions={{ exact: true }}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") openOnHover(link.to);
              }}
              onPointerLeave={cancelHover}
              className="relative flex flex-col items-center gap-0.5 rounded-2xl px-1.5 py-1.5 text-xs font-medium sm:flex-row sm:gap-1.5 sm:rounded-full sm:px-3 sm:text-sm text-muted-foreground bg-linear-to-r from-pink-600 via-purple-600 to-indigo-600 bg-no-repeat bg-[length:0%_100%] transition-[background-size,color] duration-500 ease-out hover:bg-[length:100%_100%] hover:text-white focus-visible:bg-[length:100%_100%] focus-visible:text-white motion-reduce:transition-none"
              activeProps={{
                className: "text-foreground!",
              }}
            >
              <link.icon aria-hidden="true" className="size-4 shrink-0" />
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
