"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function V2MobileNav({ items }: { items: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="v2-mobile-menu"
        className="grid size-12 place-items-center text-charcoal"
      >
        {open ? <X className="size-6" /> : <Menu className="size-6" />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      {open && (
        <nav
          id="v2-mobile-menu"
          aria-label="Main"
          className="absolute inset-x-0 top-full flex flex-col border-b border-ink-100 bg-white px-5 pb-6 pt-2 shadow-lg sm:px-8"
        >
          {items.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setOpen(false)}
              className="border-b border-ink-100 py-4 font-instrument text-2xl last:border-0"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
