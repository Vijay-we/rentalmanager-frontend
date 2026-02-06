import PropertyCard from "./PropertyCard";

const listings = [
  {
    title: "2 BHK Apartment in MVP Colony",
    location: "MVP Colony, Visakhapatnam",
    price: "₹ 68 L",
    badge: "Featured",
  },
  {
    title: "3 BHK Gated Community Flat",
    location: "Madhurawada, Visakhapatnam",
    price: "₹ 92 L",
    badge: "Verified",
  },
  {
    title: "2 BHK Near Beach Road",
    location: "Rushikonda, Visakhapatnam",
    price: "₹ 74 L",
    badge: "Hot",
  },
  {
    title: "Commercial Space – Main Road",
    location: "Dwaraka Nagar, Visakhapatnam",
    price: "₹ 1.2 Cr",
    badge: "Prime",
  },
];

export default function FeaturedListings() {
  return (
    <section className="bg-[#eef1f5] pb-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Featured listings
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Handpicked properties to explore — updated regularly.
            </p>
          </div>

          <button className="hidden sm:inline-flex rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white hover:bg-black/90">
            View all
          </button>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {listings.map((p) => (
            <PropertyCard key={p.title} {...p} />
          ))}
        </div>

        <div className="mt-8 sm:hidden">
          <button className="w-full rounded-xl bg-black px-4 py-3 text-sm font-semibold text-white hover:bg-black/90">
            View all
          </button>
        </div>
      </div>
    </section>
  );
}
