import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 sm:py-36">
      <h1 className="title">This page doesn’t exist</h1>
      <p className="lead mt-5 text-soft">The link may be old. All my projects are on the home page.</p>
      <p className="mt-8"><Link className="link text-lg" href="/#work">See my work</Link></p>
    </div>
  );
}
