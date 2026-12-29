import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#how", label: "How I work" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="wrap no-print flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-5">
      <Link href="/" className="text-lg font-bold tracking-tight">
        Anik Hasan Ahmed
      </Link>
      <nav aria-label="Main" className="order-3 w-full sm:order-2 sm:ml-auto sm:w-auto">
        <ul className="-mx-2 flex flex-wrap">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="block px-2 py-2.5 decoration-2 underline-offset-8 hover:text-accent hover:underline sm:px-3">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="order-2 sm:order-3">
        <ThemeToggle />
      </div>
    </header>
  );
}
