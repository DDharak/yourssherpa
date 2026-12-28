
import Link from "next/link";

type DestinationPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function DestinationPage({
  params,
}: DestinationPageProps) {
  const { slug } = await params;

  const destinationName = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return (
    <main className="min-h-screen bg-[#f8f7f2] text-[#183a30]">
      <header className="border-b border-[#e5e2d8]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <Link href="/" className="font-serif text-2xl">
            yourssherpa
          </Link>

          <Link href="/destinations" className="text-sm hover:underline">
            ← All destinations
          </Link>
        </div>
      </header>

      <section className="mx-auto flex min-h-[75vh] max-w-6xl flex-col justify-center px-6 py-24">
        <p className="mb-5 text-xs font-bold tracking-[0.25em] text-[#a17e53]">
          YOUR NEXT ADVENTURE
        </p>

        <h1 className="font-serif text-5xl leading-tight md:text-7xl">
          Discover {destinationName}.
        </h1>

        <p className="mt-7 max-w-xl text-base leading-8 text-[#777d72]">
          Explore unforgettable experiences, scenic routes and carefully
          planned journeys with Yourssherpa.
        </p>

        <div className="mt-10">
          <Link
            href={`/plan-trip?destination=${slug}`}
            className="inline-flex bg-[#183a30] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#285848]"
          >
            Plan your journey ↗
          </Link>
        </div>
      </section>
    </main>
  );
}