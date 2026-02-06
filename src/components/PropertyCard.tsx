type PropertyCardProps = {
  title: string;
  location: string;
  price: string;
  badge?: string;
};

export default function PropertyCard({
  title,
  location,
  price,
  badge,
}: PropertyCardProps) {
  return (
    <div className="group overflow-hidden rounded-2xl border border-black/10 bg-white shadow-sm transition hover:shadow-md">
      {/* Image */}
      <div className="relative h-44 w-full bg-gradient-to-br from-slate-100 to-slate-200">
        {badge && (
          <span className="absolute left-3 top-3 rounded-full bg-black px-3 py-1 text-xs font-semibold text-white">
            {badge}
          </span>
        )}
        <div className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-3 py-1 text-xs font-medium text-slate-800">
          Photos
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-slate-900 leading-snug">
            {title}
          </h3>
          <span className="rounded-lg bg-slate-100 px-2 py-1 text-xs font-medium text-slate-700">
            New
          </span>
        </div>

        <p className="mt-1 text-sm text-slate-600">{location}</p>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-lg font-bold text-slate-900">{price}</p>
          <button className="rounded-xl border border-black/15 px-3 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-50">
            View
          </button>
        </div>
      </div>
    </div>
  );
}
