
import Link from "next/link";

type InnerPageProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryLabel?: string;
  primaryHref?: string;
};

export default function InnerPage({
  eyebrow,
  title,
  description,
  primaryLabel = "Explore journeys",
  primaryHref = "/destinations",
}: InnerPageProps) {
  return (
    <main className="min-h-screen bg-[#f8f7f2] text-[#183a30]">
      <header className="border-b border-[#e5e2d8]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <Link href="/" className="font-serif text-2xl">
            yourssherpa
          </Link>
          <Link href="/" className="text-sm hover:underline">
            ← Back to home
          </Link>
        </div>
      </header>

      <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-6 py-24">
        <p className="mb-5 text-xs font-bold tracking-[0.25em] text-[#a17e53]">
          {eyebrow}
        </p>

        <h1 className="max-w-3xl font-serif text-5xl leading-tight md:text-7xl">
          {title}
        </h1>

        <p className="mt-7 max-w-xl text-base leading-8 text-[#777d72]">
          {description}
        </p>

        <div className="mt-10">
          <Link
            href={primaryHref}
            className="inline-flex bg-[#183a30] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#285848]"
          >
            {primaryLabel} ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
