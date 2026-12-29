import Link from "next/link";
import { Menu } from "./menu";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { href: "/#work", label: "Work" },
  { href: "/#how", label: "Process" },
  { href: "/#skills", label: "Skills" },
  { href: "/#about", label: "About" },
  { href: "/#cv", label: "CV" },
];

export function Header() {
  return (
    <header className="no-print sticky top-0 z-30 h-17 bg-page">
      <div className="wrap flex h-full items-center gap-x-3 lg:gap-x-6">
        <Link href="/" className="mr-auto font-semibold whitespace-nowrap">Anik Hasan Ahmed</Link>
        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex">
            {links.map((l) => (
              <li key={l.href}><Link href={l.href} className="nav-link">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <ThemeToggle />
        <Link href="/#contact" className="btn btn-solid btn-small hidden lg:inline-block">Contact me</Link>
        <Menu links={[...links, { href: "/#contact", label: "Contact" }]} />
      </div>
    </header>
  );
}
