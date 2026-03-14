"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/lib/data";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-black/35 backdrop-blur-xl">
      <div className="container-shell flex items-center justify-between py-4">
        <a href="#top" className="min-w-0">
          <p className="font-cinzel text-[11px] uppercase tracking-[0.35em] text-yellow-200/70">
            The Wizard Portfolio
          </p>
          <p className="truncate text-lg font-semibold text-yellow-50">Shadman Rafid</p>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-white/72 transition hover:text-yellow-300">
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          aria-label="Toggle navigation"
          className="inline-flex rounded-full border border-yellow-200/15 bg-white/5 p-2 text-yellow-100 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open ? (
        <div className="container-shell pb-4 md:hidden">
          <div className="glass-panel rounded-3xl p-4">
            <nav className="grid gap-2">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="rounded-2xl px-4 py-3 text-sm text-white/75 transition hover:bg-white/5 hover:text-yellow-300"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        </div>
      ) : null}
    </header>
  );
}
