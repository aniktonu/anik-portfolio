import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#how", label: "How I work" },
  { href: "/#about", label: "About" },
  { href: "/#cv", label: "CV" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="no-print sticky top-0 z-30 border-b border-line bg-page">
      <div className="flex px-[clamp(1.25rem,4vw,3.5rem)] flex-wrap items-center justify-between gap-x-8 py-2.5">
      <Link href="/" className="text-lg font-bold tracking-tight">
        Anik Hasan Ahmed
      </Link>
      <nav aria-label="Main" className="order-3 w-full md:order-2 md:ml-auto md:w-auto">
        <ul className="-mx-2 flex flex-wrap">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block px-2 py-2 decoration-2 underline-offset-8 hover:text-accent hover:underline md:px-3">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="order-2 md:order-3">
        <ThemeToggle />
      </div>
      </div>
    </header>
  );
}
