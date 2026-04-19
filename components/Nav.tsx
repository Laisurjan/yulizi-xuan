"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const items = [
  { id: "intro", label: "導讀", n: "01" },
  { id: "house", label: "魯般", n: "02" },
  { id: "farm", label: "鄙人學蓋", n: "03" },
  { id: "themes", label: "統整", n: "04" },
  { id: "quiz", label: "測驗", n: "05" },
];

export default function Nav() {
  const [active, setActive] = useState("intro");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { threshold: 0.25 }
    );
    items.forEach((it) => {
      const el = document.getElementById(it.id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-bg/75 border-b border-ink/8">
      <div className="mx-auto max-w-[1200px] flex items-center justify-between px-6 md:px-10 h-[60px]">
        <button onClick={() => goTo("intro")} className="flex items-baseline gap-0.5 group">
          <span className="font-serif text-lg font-black tracking-[0.25em] text-ink group-hover:text-stamp transition-colors">
            郁離子
          </span>
          <span className="font-sans text-[10px] text-stamp align-super">®</span>
        </button>

        <div className="hidden md:flex items-center gap-1">
          {items.map((it) => (
            <button
              key={it.id}
              onClick={() => goTo(it.id)}
              className={`px-3.5 py-1.5 rounded-full text-sm transition-all flex items-baseline gap-1.5 ${
                active === it.id
                  ? "bg-ink text-bg"
                  : "text-ink-2 hover:text-ink"
              }`}
            >
              <span className="font-display text-[10px] opacity-70">{it.n}</span>
              <span>{it.label}</span>
            </button>
          ))}
        </div>

        <button
          className="md:hidden text-ink-2 p-1"
          onClick={() => setOpen((o) => !o)}
          aria-label="menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-ink/8 bg-bg/95 backdrop-blur-md">
          {items.map((it) => (
            <button
              key={it.id}
              onClick={() => goTo(it.id)}
              className={`w-full flex items-baseline gap-3 px-8 py-3 border-b border-ink/5 text-left ${
                active === it.id ? "text-ink" : "text-ink-2"
              }`}
            >
              <span className="font-display text-sm opacity-60">{it.n}</span>
              <span className="font-serif">{it.label}</span>
            </button>
          ))}
        </div>
      )}
    </nav>
  );
}
