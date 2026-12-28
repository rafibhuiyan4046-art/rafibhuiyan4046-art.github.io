import { useLocation, useNavigate } from "@tanstack/react-router";
import { useEffect, useLayoutEffect, useRef } from "react";

import { neighbourPage } from "@/lib/page-order";

// How far a visitor must keep scrolling past the edge of a page before the next page opens.
const WHEEL_PUSH = 40;
const TOUCH_PUSH = 40;
const COOLDOWN_MS = 400;
// A gap this long between wheel events means the previous scroll gesture has ended.
const GESTURE_GAP_MS = 150;

/** Opens the next page when the visitor scrolls past the bottom, and the previous one past the top. */
export function ScrollPageSwitch() {
  const pathname = useLocation({ select: (location) => location.pathname });
  const navigate = useNavigate();
  const openedByScroll = useRef(false);

  // Jump to the top before the new page is painted, so it never flashes in mid-scroll.
  useLayoutEffect(() => {
    if (!openedByScroll.current) return;
    openedByScroll.current = false;
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  useEffect(() => {
    let pushed = 0;
    let lockedUntil = Date.now() + COOLDOWN_MS;
    let idle: ReturnType<typeof setTimeout> | null = null;
    let touchStartY: number | null = null;
    // After a page opens, the scroll that opened it must end before another switch can start,
    // so one long scroll never skips a page.
    let waitingForPause = true;
    let lastWheel = 0;

    const atTop = () => window.scrollY <= 1;
    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;

    function go(direction: 1 | -1) {
      const to = neighbourPage(pathname, direction);
      if (!to) return;
      lockedUntil = Date.now() + COOLDOWN_MS;
      openedByScroll.current = true;
      void navigate({ to });
    }

    function onWheel(event: WheelEvent) {
      const now = Date.now();
      const gap = now - lastWheel;
      lastWheel = now;
      if (event.ctrlKey) return;
      // Scrolling inside a panel such as the chat must never switch the page.
      if (event.target instanceof Element && event.target.closest("[data-no-page-switch]")) return;
      if (waitingForPause) {
        if (gap < GESTURE_GAP_MS || now < lockedUntil) return;
        waitingForPause = false;
      }
      const down = event.deltaY > 0;
      if ((down && atBottom()) || (!down && atTop())) {
        if (Math.sign(pushed) !== Math.sign(event.deltaY)) pushed = 0;
        pushed += event.deltaY;
        if (idle) clearTimeout(idle);
        idle = setTimeout(() => (pushed = 0), 400);
        if (Math.abs(pushed) >= WHEEL_PUSH) {
          pushed = 0;
          go(down ? 1 : -1);
        }
      } else {
        pushed = 0;
      }
    }

    function onTouchStart(event: TouchEvent) {
      const touch = event.touches[0];
      const inPanel =
        event.target instanceof Element && event.target.closest("[data-no-page-switch]") !== null;
      const edge = !inPanel && (atTop() || atBottom());
      touchStartY = touch && edge ? touch.clientY : null;
    }

    function onTouchEnd(event: TouchEvent) {
      const touch = event.changedTouches[0];
      if (touchStartY === null || !touch || Date.now() < lockedUntil) return;
      const moved = touchStartY - touch.clientY; // positive: finger moved up (scrolling down)
      touchStartY = null;
      if (moved >= TOUCH_PUSH && atBottom()) go(1);
      else if (moved <= -TOUCH_PUSH && atTop()) go(-1);
    }

    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      if (idle) clearTimeout(idle);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [pathname, navigate]);

  return null;
}
