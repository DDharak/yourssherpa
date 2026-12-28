
import Link from "next/link";

const destinations = [
  {
    name: "Spiti Valley",
    location: "Himachal Pradesh, India",
    description:
      "Discover dramatic mountains, ancient monasteries and unforgettable Himalayan road trips.",
    price: "From ₹17,750",
    slug: "spiti-valley",
    image:
      "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
    tag: "THE MOUNTAIN ESCAPE",
  },
  {
    name: "Sikkim",
    location: "Northeast India",
    description:
      "Experience peaceful valleys, beautiful monasteries and breathtaking mountain landscapes.",
    price: "Explore journeys",
    slug: "sikkim",
    image:
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=85",
    tag: "THE HIDDEN GEM",
  },
  {
    name: "Manali",
    location: "Himachal Pradesh, India",
    description:
      "Find adventure, cosy mountain stays, scenic drives and unforgettable experiences.",
    price: "Explore journeys",
    slug: "manali",
    image:
      "https://images.unsplash.com/photo-1626014303757-7c6c8b7c1e2a?auto=format&fit=crop&w=1200&q=85",
    tag: "THE CLASSIC ESCAPE",
  },
];

export default function DestinationsPage() {
  return (
    <main className="min-h-screen bg-[#f8f7f2] text-[#183a30]">

      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-[#e5e2d8] bg-[#f8f7f2]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <Link href="/" className="font-serif text-2xl font-bold">
            yourssherpa<span className="text-[#a17e53]">.</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm md:flex">
            <Link href="/destinations" className="font-semibold text-[#a17e53]">
              Explore
            </Link>

            <Link href="/experiences" className="hover:text-[#a17e53]">
              Experiences
            </Link>

            <Link href="/community" className="hover:text-[#a17e53]">
              Community
            </Link>

            <Link href="/partners" className="hover:text-[#a17e53]">
              Partner with us
            </Link>
          </div>

          <Link
            href="/plan-trip"
            className="bg-[#183a30] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285848]"
          >
            Plan a trip ↗
          </Link>

        </nav>
      </header>

      {/* HERO */}
      <section
        className="relative flex min-h-[480px] items-center bg-cover bg-center px-6 text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(15,35,27,0.78), rgba(15,35,27,0.25)), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=90')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl py-24">

          <p className="mb-5 text-xs font-bold tracking-[0.3em] text-[#e6cba4]">
            FIND YOUR SOMEWHERE
          </p>

          <h1 className="max-w-4xl font-serif text-6xl leading-tight md:text-8xl">
            The world is
            <br />
            yours to explore.
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/85">
            From winding Himalayan roads to peaceful mountain escapes,
            discover places that turn journeys into lifelong memories.
          </p>

          <Link
            href="/plan-trip"
            className="mt-9 inline-flex bg-[#f8f7f2] px-7 py-4 text-sm font-semibold text-[#183a30] transition hover:bg-white"
          >
            Plan your next journey ↗
          </Link>

        </div>
      </section>

      {/* DESTINATIONS */}
      <section className="mx-auto max-w-7xl px-6 py-24">

        <div className="mb-14">
          <p className="mb-4 text-xs font-bold tracking-[0.25em] text-[#a17e53]">
            CURATED FOR THE CURIOUS
          </p>

          <h2 className="font-serif text-5xl md:text-6xl">
            Where will you go next?
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-[#777d72]">
            Every destination has a story. Find the one that feels like yours.
            Choose your next escape and let us help you plan it.
          </p>
        </div>

        <div className="grid gap-10 md:grid-cols-3">

          {destinations.map((destination) => (
            <article key={destination.slug} className="group">

              <Link href={`/destinations/${destination.slug}`}>

                <div className="relative h-[440px] overflow-hidden bg-[#e5e2d8]">

                  <div
                    className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-105"
                    style={{
                      backgroundImage: `url('${destination.image}')`,
                    }}
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/5 to-transparent" />

                  <div className="absolute left-6 top-6">
                    <span className="bg-[#f8f7f2] px-4 py-2 text-[10px] font-bold tracking-widest text-[#183a30]">
                      {destination.tag}
                    </span>
                  </div>

                  <div className="absolute bottom-0 left-0 p-7 text-white">

                    <p className="mb-3 text-xs tracking-wider text-white/80">
                      {destination.location}
                    </p>

                    <h3 className="font-serif text-4xl">
                      {destination.name}
                    </h3>

                    <p className="mt-3 text-sm">
                      {destination.price}
                    </p>

                  </div>

                </div>

              </Link>

              <p className="mt-6 min-h-[72px] text-sm leading-7 text-[#777d72]">
                {destination.description}
              </p>

              <Link
                href={`/destinations/${destination.slug}`}
                className="mt-4 inline-flex items-center gap-3 border-b border-[#183a30] pb-2 text-sm font-semibold transition hover:text-[#a17e53]"
              >
                Explore trip <span>↗</span>
              </Link>

            </article>
          ))}

        </div>
      </section>

      {/* CUSTOM JOURNEY */}
      <section className="bg-[#183a30] px-6 py-24 text-white">

        <div className="mx-auto max-w-7xl md:flex md:items-center md:justify-between">

          <div>
            <p className="mb-5 text-xs font-bold tracking-[0.25em] text-[#d8b98f]">
              YOUR JOURNEY, YOUR RULES
            </p>

            <h2 className="font-serif text-5xl leading-tight md:text-6xl">
              Didn't find your
              <br />
              somewhere?
            </h2>

            <p className="mt-6 max-w-xl leading-8 text-white/70">
              Have a destination in mind? Tell us what you're dreaming of.
              We'll help you turn that idea into a journey.
            </p>
          </div>

          <div className="mt-10 md:mt-0">
            <Link
              href="/plan-trip"
              className="inline-flex bg-[#f8f7f2] px-8 py-4 text-sm font-semibold text-[#183a30] transition hover:bg-white"
            >
              Let's plan your journey ↗
            </Link>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#142e26] px-6 py-12 text-white">

        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row">

          <div>
            <Link href="/" className="font-serif text-3xl">
              yourssherpa.
            </Link>

            <p className="mt-3 text-sm text-white/60">
              Ta' Umar Musafir. Your trusted travel partner.
            </p>
          </div>

          <div className="flex flex-wrap gap-7 text-sm text-white/70">
            <Link href="/">Home</Link>
            <Link href="/destinations">Explore</Link>
            <Link href="/experiences">Experiences</Link>
            <Link href="/community">Community</Link>
            <Link href="/partners">Partners</Link>
            <Link href="/plan-trip">Plan a trip</Link>
          </div>

        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/15 pt-6 text-xs text-white/45">
          © {new Date().getFullYear()} Yourssherpa. All rights reserved.
        </div>

      </footer>

    </main>
  );
}
