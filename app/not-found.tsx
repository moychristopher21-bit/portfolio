import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head">
      <div className="container">
        <p className="eyebrow">404</p>
        <h1 className="page-title">That page isn&rsquo;t here.</h1>
        <p className="page-lede">
          <Link className="text-link" href="/">
            Back to the home page
          </Link>
        </p>
      </div>
    </section>
  );
}
