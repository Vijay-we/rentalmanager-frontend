"use client";

import { useMemo, useState } from "react";

type Tab = "Buy" | "Rent" | "Commercial" | "PG/Co-Living" | "Plots";

export default function Hero() {
  const [activeTab, setActiveTab] = useState<Tab>("Buy");

  const title = useMemo(() => {
    switch (activeTab) {
      case "Rent":
        return "Properties for rent";
      case "Commercial":
        return "Commercial properties";
      case "PG/Co-Living":
        return "PG & Co-living spaces";
      case "Plots":
        return "Plots and land";
      default:
        return "Properties to buy";
    }
  }, [activeTab]);

  const placeholder = useMemo(() => {
    switch (activeTab) {
      case "Commercial":
        return "Search offices, shops, warehouses...";
      case "PG/Co-Living":
        return "Search PG near colleges, offices...";
      case "Plots":
        return "Search plots by locality, landmark...";
      default:
        return "Search by city, locality, or project...";
    }
  }, [activeTab]);

  const tabs: Tab[] = ["Buy", "Rent", "Commercial", "PG/Co-Living", "Plots"];

  return (
    /* ⭐ New visible gradient background */
    <section className="bg-gradient-to-b from-white via-[#f6f7fb] to-[#eef1f5] min-h-[650px] flex items-center">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center">

        {/* ⭐ CENTERED SUMMARY TEXT */}
        <div className="text-neutral-600 leading-relaxed max-w-2xl mx-auto">
          <p className="text-base">
            <span className="font-semibold text-neutral-900">RentalHomes</span> helps you discover verified properties in top cities.
          </p>
          <p>
            Compare prices, explore neighbourhoods, and connect directly with owners and builders.
          </p>
          <p className="text-sm mt-1">Fast search • Clean listings • Simple experience</p>
        </div>

        {/* ⭐ CENTERED BIG TITLE */}
        <h1 className="mt-6 text-4xl md:text-5xl font-semibold tracking-tight text-[#111827]">
          {title}
        </h1>

        <p className="mt-3 text-neutral-700">
          Search homes, compare options, and connect with owners and builders easily.
        </p>

        {/* ⭐ CENTERED TABS */}
        <div className="mt-7 inline-flex rounded-lg border bg-white p-1 shadow-sm">
          {tabs.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={[
                  "px-3 py-2 text-sm rounded-md transition",
                  isActive
                    ? "bg-black text-white shadow-sm"
                    : "text-neutral-700 hover:bg-neutral-100",
                ].join(" ")}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* ⭐ SEARCH CARD */}
        <div className="mt-8 rounded-2xl border border-neutral-200 bg-white p-6 shadow-lg">
          <div className="flex flex-col md:flex-row gap-4">

            {/* Location */}
            <div className="md:w-56 w-full text-left">
              <label className="block text-xs text-neutral-500 mb-1">
                Location
              </label>
              <select className="h-12 w-full rounded-lg border px-3 bg-white outline-none focus:ring-2 focus:ring-black/20">
                <option>Visakhapatnam</option>
                <option>Hyderabad</option>
                <option>Bengaluru</option>
                <option>Chennai</option>
              </select>
            </div>

            {/* Search input */}
            <div className="flex-1 text-left">
              <label className="block text-xs text-neutral-500 mb-1">
                Search
              </label>
              <input
                className="h-12 w-full rounded-lg border px-4 outline-none focus:ring-2 focus:ring-black/20"
                placeholder={placeholder}
              />
            </div>

            {/* Button */}
            <div className="md:w-40 w-full md:self-end">
              <button className="h-12 w-full rounded-lg bg-black px-6 text-white hover:opacity-90">
                Search
              </button>
            </div>
          </div>

          <p className="mt-3 text-xs text-neutral-500 text-left">
            Example: MVP Colony, Madhurawada, Rushikonda
          </p>
        </div>

      </div>
    </section>
  );
}
