import { site } from "@/content/site";

export function Footer() {
  return (
    <footer id="contact" className="mt-28 bg-panel sm:mt-40">
      <div className="wrap py-20 sm:py-32">
        <h2 className="title max-w-[14ch]">Have a project or a role in mind?</h2>
        <p className="lead mt-6 max-w-[46ch] text-soft">Tell me what you’re trying to make. A rough idea is enough to start.</p>
        <a href={`mailto:${site.email}`} className="mail wide">{site.email}</a>
        <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
          <li><a className="link" href={`tel:${site.phone.replaceAll(" ", "")}`}>{site.phone}</a></li>
          <li><a className="link" href={site.linkedin}>LinkedIn</a></li>
          <li><a className="link" href={site.dribbble}>Dribbble</a></li>
        </ul>
      </div>
    </footer>
  );
}
