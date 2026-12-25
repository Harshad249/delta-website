import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-[720px] flex-col items-center px-6 py-28 text-center">
      <p className="text-6xl font-bold text-accent">404</p>
      <h1 className="mt-4 text-3xl font-bold text-brand-dark">Page not found</h1>
      <p className="mt-3 font-body text-muted">The page you’re looking for doesn’t exist or has moved.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="rounded-full bg-accent px-7 py-3.5 font-semibold text-white hover:bg-accent-dark">Go to home page</Link>
        <Link href="/services" className="rounded-full border-2 border-brand-dark px-7 py-3 font-semibold text-brand-dark hover:bg-brand-dark hover:text-white">See our services</Link>
      </div>
    </section>
  );
}
