
import Link from "next/link";

const destinations = [
  {
    name: "Spiti Valley",
    location: "Himachal Pradesh, India",
    price: "From ₹17,750",
    description: "For the ones who find peace in the mountains.",
    image: "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?auto=format&fit=crop&w=1200&q=85",
    slug: "spiti-valley",
  },
  {
    name: "Sikkim",
    location: "Northeast India",
    price: "Explore journeys",
    description: "Where every turn brings a new perspective.",
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?auto=format&fit=crop&w=1200&q=85",
    slug: "sikkim",
  },
  {
    name: "Manali",
    location: "Himachal Pradesh, India",
    price: "Explore journeys",
    description: "A little adventure, a lot of mountain magic.",
    image: "https://images.unsplash.com/photo-1626014303757-7c6c8b7c1e2a?auto=format&fit=crop&w=1200&q=85",
    slug: "manali",
  },
];

const experiences = [
  {
    number: "01",
    title: "Personalized Trips",
    description: "Journeys shaped around your interests, pace and people.",
  },
  {
    number: "02",
    title: "Staycations",
    description: "Take a pause, escape the routine and recharge.",
  },
  {
    number: "03",
    title: "Last-minute Escapes",
    description: "Because the best stories don't always need a plan.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f8f7f2] text-[#183a30]">
      {/* NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-[#e8e5dc] bg-[#f8f7f2]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="font-serif text-2xl font-bold tracking-tight">
            yourssherpa<span className="text-[#a17e53]">.</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm md:flex">
            <Link href="/destinations" className="hover:text-[#a17e53]">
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

          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden text-sm md:block">
              Log in
            </Link>

            {/* ADMIN LINK */}
            <Link
              href="/admin"
              className="hidden border border-[#183a30] px-4 py-3 text-sm font-semibold text-[#183a30] transition hover:bg-[#183a30] hover:text-white md:block"
            >
              Admin ↗
            </Link>

            <Link
              href="/plan-trip"
              className="bg-[#183a30] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#285848]"
            >
              Plan a trip ↗
            </Link>
          </div>
        </nav>
      </header>

      {/* HERO */}
      <section
        className="relative flex min-h-[680px] items-center bg-cover bg-center px-6 text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(12,31,25,0.75), rgba(12,31,25,0.12)), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=2000&q=90')",
        }}
      >
        <div className="mx-auto w-full max-w-7xl py-28">
          <p className="mb-6 text-xs font-semibold tracking-[0.35em] text-[#e6cba4]">
            YOUR TRUSTED TRAVEL PARTNER
          </p>

          <h1 className="max-w-4xl font-serif text-6xl leading-[1.08] md:text-8xl">
            Life is short.
            <br />
            Take the long way.
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-white/85 md:text-lg">
            Not just another trip. A collection of moments, people and places
            that stay with you long after the journey ends.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/destinations"
              className="bg-[#f8f7f2] px-7 py-4 text-sm font-semibold text-[#183a30] transition hover:bg-white"
            >
              Explore journeys ↗
            </Link>

            <Link
              href="/plan-trip"
              className="border border-white/70 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#183a30]"
            >
              Plan your trip
            </Link>
          </div>

          <p className="mt-16 font-serif text-lg italic text-white/80">
            Ta' Umar Musafir.
          </p>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-12 md:grid-cols-2 md:items-end">
          <div>
            <p className="mb-5 text-xs font-bold tracking-[0.25em] text-[#a17e53]">
              TRAVEL DIFFERENTLY
            </p>
            <h2 className="font-serif text-5xl leading-tight md:text-6xl">
              Don't just visit.
              <br />
              Belong somewhere.
            </h2>
          </div>

          <p className="max-w-lg text-base leading-8 text-[#777d72]">
            We believe travel is more than ticking destinations off a list.
            It is about discovering new perspectives, meeting people and
            creating stories worth telling. Yourssherpa is here to make that
            happen.
          </p>
        </div>
      </section>

      {/* DESTINATIONS */}
      <section id="destinations" className="bg-[#eeede5] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="mb-4 text-xs font-bold tracking-[0.25em] text-[#a17e53]">
                FIND YOUR SOMEWHERE
              </p>
              <h2 className="font-serif text-5xl md:text-6xl">
                Places that call you.
              </h2>
            </div>

            <Link
              href="/destinations"
              className="border-b border-[#183a30] pb-2 text-sm font-semibold"
            >
              View all destinations ↗
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-3">
            {destinations.map((destination) => (
              <article key={destination.slug} className="group">
                <Link href={`/destinations/${destination.slug}`}>
                  <div className="relative h-[420px] overflow-hidden bg-[#d9d7cc]">
                    <div
                      className="h-full w-full bg-cover bg-center transition duration-700 group-hover:scale-105"
                      style={{
                        backgroundImage: `url('${destination.image}')`,
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />

                    <div className="absolute bottom-0 left-0 p-7 text-white">
                      <p className="mb-2 text-xs tracking-widest text-white/80">
                        {destination.location}
                      </p>
                      <h3 className="font-serif text-4xl">
                        {destination.name}
                      </h3>
                      <p className="mt-3 text-sm">{destination.price}</p>
                    </div>
                  </div>
                </Link>

                <div className="flex items-center justify-between py-5">
                  <p className="max-w-[75%] text-sm text-[#777d72]">
                    {destination.description}
                  </p>
                  <Link
                    href={`/destinations/${destination.slug}`}
                    aria-label={`Explore ${destination.name}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#c9c7bb] transition hover:bg-[#183a30] hover:text-white"
                  >
                    ↗
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section id="experiences" className="mx-auto max-w-7xl px-6 py-28">
        <div className="mb-14">
          <p className="mb-4 text-xs font-bold tracking-[0.25em] text-[#a17e53]">
            TRAVEL YOUR WAY
          </p>
          <h2 className="font-serif text-5xl md:text-6xl">
            Your kind of adventure.
          </h2>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {experiences.map((experience) => (
            <Link
              href="/experiences"
              key={experience.number}
              className="border-t border-[#dcd9ce] py-7 transition hover:border-[#183a30]"
            >
              <p className="mb-12 text-sm text-[#a17e53]">
                {experience.number}
              </p>
              <h3 className="font-serif text-3xl">{experience.title}</h3>
              <p className="mt-4 leading-7 text-[#777d72]">
                {experience.description}
              </p>
              <p className="mt-7 text-sm font-semibold">Discover more ↗</p>
            </Link>
          ))}
        </div>
      </section>

      {/* TRIP PLANNER */}
      <section id="plan" className="bg-[#183a30] px-6 py-28 text-white">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-5 text-xs font-bold tracking-[0.25em] text-[#d8b98f]">
              YOUR NEXT STORY STARTS HERE
            </p>
            <h2 className="font-serif text-5xl leading-tight md:text-6xl">
              The world is waiting.
              <br />
              Where to next?
            </h2>
          </div>

          <div>
            <p className="mb-8 max-w-lg leading-8 text-white/70">
              Tell us what you have in mind. We'll help you turn those travel
              dreams into a journey worth remembering.
            </p>
            <Link
              href="/plan-trip"
              className="inline-flex bg-[#f8f7f2] px-7 py-4 text-sm font-semibold text-[#183a30] transition hover:bg-white"
            >
              Let's plan your journey ↗
            </Link>
          </div>
        </div>
      </section>

      {/* COMMUNITY */}
      <section id="community" className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-12 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-5 text-xs font-bold tracking-[0.25em] text-[#a17e53]">
              BETTER TOGETHER
            </p>
            <h2 className="font-serif text-5xl leading-tight md:text-6xl">
              Good trips.
              <br />
              Better people.
            </h2>
          </div>

          <div>
            <p className="mb-8 max-w-lg leading-8 text-[#777d72]">
              Meet fellow travellers, discover shared interests and find
              people who are always ready for the next adventure.
            </p>
            <Link
              href="/community"
              className="inline-flex bg-[#183a30] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#285848]"
            >
              Find your travel tribe ↗
            </Link>
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section id="partners" className="bg-[#eeede5] px-6 py-24">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-5 text-xs font-bold tracking-[0.25em] text-[#a17e53]">
            GROW WITH US
          </p>
          <h2 className="font-serif text-5xl md:text-6xl">
            Let's create better journeys.
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-8 text-[#777d72]">
            Are you a travel advisor or an agency with experiences worth
            sharing? Let's bring more people closer to the world.
          </p>

          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link
              href="/advisor/register"
              className="bg-[#183a30] px-7 py-4 text-sm font-semibold text-white hover:bg-[#285848]"
            >
              Become an advisor ↗
            </Link>
            <Link
              href="/partner/register"
              className="border border-[#183a30] px-7 py-4 text-sm font-semibold hover:bg-[#183a30] hover:text-white"
            >
              Become a travel partner ↗
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#142e26] px-6 py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-10 md:flex-row">
          <div>
            <Link href="/" className="font-serif text-3xl">
              yourssherpa.
            </Link>
            <p className="mt-3 text-sm text-white/60">
              Ta' Umar Musafir. Your trusted travel partner.
            </p>
          </div>

          <div className="flex flex-wrap gap-7 text-sm text-white/75">
            <Link href="/destinations">Destinations</Link>
            <Link href="/experiences">Experiences</Link>
            <Link href="/community">Community</Link>
            <Link href="/partners">Partners</Link>
            <Link href="/plan-trip">Plan a trip</Link>
            <Link href="/login">Login</Link>
            <Link href="/admin" className="text-[#d8b98f] font-semibold">
              Admin ↗
            </Link>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/15 pt-6 text-xs text-white/45">
          © {new Date().getFullYear()} Yourssherpa. All rights reserved.
        </div>
      </footer>
    </main>
  );
}