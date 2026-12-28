
"use client";

import { useState } from "react";
import Link from "next/link";

const enquiries = [
  {
    id: "YS001",
    name: "Aarav Mehta",
    email: "aarav@example.com",
    destination: "Spiti Valley",
    date: "20 Jan 2027",
    travellers: 4,
    status: "New",
  },
  {
    id: "YS002",
    name: "Ananya Shah",
    email: "ananya@example.com",
    destination: "Sikkim",
    date: "25 Jan 2027",
    travellers: 2,
    status: "Contacted",
  },
  {
    id: "YS003",
    name: "Rohan Patel",
    email: "rohan@example.com",
    destination: "Manali",
    date: "02 Feb 2027",
    travellers: 5,
    status: "Confirmed",
  },
  {
    id: "YS004",
    name: "Ishita Rao",
    email: "ishita@example.com",
    destination: "Uttarakhand",
    date: "10 Feb 2027",
    travellers: 3,
    status: "New",
  },
];

const trips = [
  {
    name: "Spiti Winter Expedition",
    destination: "Himachal Pradesh",
    price: "₹17,750",
    seats: 7,
    status: "Open",
  },
  {
    name: "Sikkim Himalayan Escape",
    destination: "Sikkim",
    price: "₹21,500",
    seats: 5,
    status: "Open",
  },
  {
    name: "Manali Mountain Escape",
    destination: "Himachal Pradesh",
    price: "₹12,500",
    seats: 0,
    status: "Full",
  },
];

const navigation = [
  { id: "overview", label: "Overview", icon: "⌂" },
  { id: "enquiries", label: "Enquiries", icon: "✉" },
  { id: "bookings", label: "Bookings", icon: "▣" },
  { id: "trips", label: "Manage trips", icon: "⌖" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview");
  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedEnquiry, setSelectedEnquiry] = useState<string | null>(null);

  const filteredEnquiries = enquiries.filter((item) => {
    const matchesFilter = filter === "All" || item.status === filter;
    const matchesSearch =
      item.name.toLowerCase().includes(search.toLowerCase()) ||
      item.destination.toLowerCase().includes(search.toLowerCase()) ||
      item.email.toLowerCase().includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  const currentEnquiry = enquiries.find(
    (item) => item.id === selectedEnquiry
  );

  const stats = [
    { label: "Total enquiries", value: "48", change: "+12 this month", icon: "✉" },
    { label: "Confirmed bookings", value: "18", change: "+4 this month", icon: "▣" },
    { label: "Active trips", value: "06", change: "Across destinations", icon: "⌖" },
    { label: "Total revenue", value: "₹2.4L", change: "Sample dashboard data", icon: "₹" },
  ];

  return (
    <main className="min-h-screen bg-[#f5f5ef] text-[#183a30] md:flex">
      <aside className="flex w-full flex-col bg-[#183a30] text-white md:fixed md:inset-y-0 md:w-64">
        <div className="border-b border-white/15 px-7 py-7">
          <Link href="/" className="font-serif text-3xl">
            yourssherpa<span className="text-[#d8b98f]">.</span>
          </Link>
          <p className="mt-2 text-[10px] tracking-[0.25em] text-white/50">
            ADMINISTRATION PANEL
          </p>
        </div>

        <div className="px-5 py-7">
          <p className="mb-4 px-3 text-[10px] font-bold tracking-[0.2em] text-white/40">
            WORKSPACE
          </p>
          <nav className="flex flex-wrap gap-2 md:flex-col">
            {navigation.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setSelectedEnquiry(null);
                }}
                className={`flex items-center gap-3 rounded-sm px-4 py-3 text-left text-sm transition ${
                  activeTab === item.id
                    ? "bg-[#d8b98f] font-semibold text-[#183a30]"
                    : "text-white/75 hover:bg-white/10"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto hidden border-t border-white/15 p-6 md:block">
          <p className="text-xs text-white/50">Yourssherpa Admin</p>
          <p className="mt-1 text-sm">Dashboard preview</p>
          <Link href="/" className="mt-5 inline-block text-xs text-[#d8b98f] hover:underline">
            ← Back to website
          </Link>
        </div>
      </aside>

      <section className="min-w-0 flex-1 px-5 py-8 md:ml-64 md:px-10">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-[#deded5] pb-7">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#a17e53]">
              YOURSSHERPA / ADMIN
            </p>
            <h1 className="mt-2 font-serif text-4xl">
              {navigation.find((item) => item.id === activeTab)?.label}
            </h1>
            <p className="mt-2 text-sm text-[#777d72]">
              Manage your travel business from one place.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[#deded5] bg-white px-4 py-2 text-xs">
              Preview mode
            </span>
            <Link
              href="/"
              className="bg-[#183a30] px-5 py-3 text-xs font-semibold text-white hover:bg-[#285848]"
            >
              View website ↗
            </Link>
          </div>
        </header>

        {activeTab === "overview" && (
          <>
            <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="border border-[#e4e2d9] bg-white p-6">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-[#777d72]">{stat.label}</p>
                    <span className="text-xl text-[#a17e53]">{stat.icon}</span>
                  </div>
                  <p className="mt-5 font-serif text-4xl">{stat.value}</p>
                  <p className="mt-2 text-xs text-[#8b8b80]">{stat.change}</p>
                </div>
              ))}
            </div>

            <div className="mb-8 grid gap-6 lg:grid-cols-3">
              <div className="border border-[#e4e2d9] bg-white p-7 lg:col-span-2">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="font-serif text-2xl">Recent enquiries</h2>
                    <p className="mt-1 text-xs text-[#8b8b80]">
                      Latest traveller requests
                    </p>
                  </div>
                  <button
                    onClick={() => setActiveTab("enquiries")}
                    className="text-xs font-semibold text-[#a17e53] hover:underline"
                  >
                    View all →
                  </button>
                </div>
                <div className="mt-6 space-y-4">
                  {enquiries.slice(0, 3).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setSelectedEnquiry(item.id);
                        setActiveTab("enquiries");
                      }}
                      className="flex w-full flex-wrap items-center justify-between gap-3 border-b border-[#eeede7] pb-4 text-left"
                    >
                      <div>
                        <p className="text-sm font-semibold">{item.name}</p>
                        <p className="mt-1 text-xs text-[#8b8b80]">
                          {item.destination} · {item.travellers} travellers
                        </p>
                      </div>
                      <span className="text-xs text-[#a17e53]">{item.status}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-[#183a30] p-7 text-white">
                <p className="text-xs font-bold tracking-[0.2em] text-[#d8b98f]">
                  BUSINESS SNAPSHOT
                </p>
                <h2 className="mt-5 font-serif text-3xl">Your next journey starts here.</h2>
                <p className="mt-4 text-sm leading-7 text-white/65">
                  Keep track of enquiries, manage your trips and create memorable
                  travel experiences.
                </p>
                <button
                  onClick={() => setActiveTab("trips")}
                  className="mt-8 bg-[#f8f7f2] px-5 py-3 text-xs font-semibold text-[#183a30] hover:bg-white"
                >
                  View your trips ↗
                </button>
              </div>
            </div>

            <div className="border border-[#e4e2d9] bg-white p-7">
              <h2 className="font-serif text-2xl">Your current trips</h2>
              <div className="mt-5 grid gap-4 md:grid-cols-3">
                {trips.map((trip) => (
                  <div key={trip.name} className="border border-[#eeede7] p-5">
                    <p className="text-xs text-[#a17e53]">{trip.destination}</p>
                    <h3 className="mt-2 font-semibold">{trip.name}</h3>
                    <p className="mt-4 text-sm">{trip.price} / person</p>
                    <p className="mt-2 text-xs text-[#8b8b80]">
                      {trip.seats} seats remaining · {trip.status}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {activeTab === "enquiries" && (
          <div className="border border-[#e4e2d9] bg-white p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-serif text-2xl">Traveller enquiries</h2>
                <p className="mt-1 text-xs text-[#8b8b80]">
                  Review and follow up with interested travellers.
                </p>
              </div>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search enquiries..."
                className="w-full border border-[#deded5] px-4 py-3 text-sm outline-none focus:border-[#183a30] md:w-64"
              />
            </div>

            <div className="my-6 flex flex-wrap gap-2">
              {["All", "New", "Contacted", "Confirmed"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilter(status)}
                  className={`px-4 py-2 text-xs ${
                    filter === status
                      ? "bg-[#183a30] text-white"
                      : "border border-[#deded5] hover:bg-[#f5f5ef]"
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[650px] text-left text-sm">
                <thead className="border-b border-[#deded5] text-xs text-[#8b8b80]">
                  <tr>
                    <th className="py-4">Traveller</th>
                    <th>Destination</th>
                    <th>Travel date</th>
                    <th>Travellers</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredEnquiries.map((item) => (
                    <tr key={item.id} className="border-b border-[#eeede7]">
                      <td className="py-5">
                        <p className="font-semibold">{item.name}</p>
                        <p className="mt-1 text-xs text-[#8b8b80]">{item.email}</p>
                      </td>
                      <td>{item.destination}</td>
                      <td>{item.date}</td>
                      <td>{item.travellers}</td>
                      <td>
                        <span className="rounded-full bg-[#f5f5ef] px-3 py-1 text-xs">
                          {item.status}
                        </span>
                      </td>
                      <td>
                        <button
                          onClick={() => setSelectedEnquiry(item.id)}
                          className="font-semibold text-[#a17e53] hover:underline"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredEnquiries.length === 0 && (
                <p className="py-8 text-center text-sm text-[#8b8b80]">
                  No matching enquiries found.
                </p>
              )}
            </div>

            {currentEnquiry && (
              <div className="mt-8 border border-[#deded5] bg-[#f8f7f2] p-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="font-serif text-2xl">Enquiry details</h3>
                  <button
                    onClick={() => setSelectedEnquiry(null)}
                    className="text-sm text-[#a17e53]"
                  >
                    Close ✕
                  </button>
                </div>
                <div className="mt-5 grid gap-4 text-sm sm:grid-cols-2">
                  <p><strong>Name:</strong> {currentEnquiry.name}</p>
                  <p><strong>Email:</strong> {currentEnquiry.email}</p>
                  <p><strong>Destination:</strong> {currentEnquiry.destination}</p>
                  <p><strong>Travel date:</strong> {currentEnquiry.date}</p>
                  <p><strong>Travellers:</strong> {currentEnquiry.travellers}</p>
                  <p><strong>Status:</strong> {currentEnquiry.status}</p>
                </div>
                <a
                  href={`mailto:${currentEnquiry.email}?subject=${encodeURIComponent("Your Yourssherpa trip enquiry")}`}
                  className="mt-6 inline-block bg-[#183a30] px-5 py-3 text-xs font-semibold text-white"
                >
                  Email traveller ↗
                </a>
              </div>
            )}
          </div>
        )}

        {activeTab === "bookings" && (
          <div className="border border-[#e4e2d9] bg-white p-8">
            <h2 className="font-serif text-2xl">Bookings</h2>
            <p className="mt-3 text-sm leading-7 text-[#777d72]">
              Your booking management section is ready for the next integration.
              We'll connect real booking requests, customer records, payment
              status and confirmations here.
            </p>
            <button
              onClick={() => setActiveTab("enquiries")}
              className="mt-6 bg-[#183a30] px-5 py-3 text-xs font-semibold text-white"
            >
              Review enquiries →
            </button>
          </div>
        )}

        {activeTab === "trips" && (
          <div className="border border-[#e4e2d9] bg-white p-6 md:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-serif text-2xl">Manage trips</h2>
                <p className="mt-1 text-xs text-[#8b8b80]">
                  Your current sample travel packages.
                </p>
              </div>
              <span className="border border-[#deded5] px-4 py-2 text-xs">
                Demo data
              </span>
            </div>
            <div className="mt-6 space-y-4">
              {trips.map((trip) => (
                <div
                  key={trip.name}
                  className="flex flex-wrap items-center justify-between gap-4 border border-[#eeede7] p-5"
                >
                  <div>
                    <h3 className="font-semibold">{trip.name}</h3>
                    <p className="mt-1 text-xs text-[#8b8b80]">{trip.destination}</p>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{trip.price}</p>
                    <p className="mt-1 text-xs text-[#8b8b80]">
                      {trip.seats} seats · {trip.status}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <p className="mt-8 text-center text-xs text-[#9a9a8f]">
          Yourssherpa Admin · Preview interface · Not connected to live customer data
        </p>
      </section>
    </main>
  );
}