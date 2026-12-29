"use client";

import Link from "next/link";
import { useState } from "react";

/** The menu on phones. */
export function Menu({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="lg:hidden" onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
      <button type="button" aria-expanded={open} aria-controls="menu" className="btn btn-small" onClick={() => setOpen(!open)}>
        {open ? "Close" : "Menu"}
      </button>
      <nav id="menu" aria-label="Main" hidden={!open} className="absolute inset-x-0 top-full h-[calc(100svh-4.25rem)] bg-page px-5 pt-6">
        <ul>
          {links.map((l) => (
            <li key={l.href}><Link href={l.href} onClick={() => setOpen(false)} className="row title">{l.label}</Link></li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
