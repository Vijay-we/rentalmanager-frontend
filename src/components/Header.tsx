import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
      <div className="mx-auto max-w-6xl px-4">
        <div className="h-16 flex items-center justify-between">
          {/* Logo + Branding */}
          <Link href="/" className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-black text-white grid place-items-center font-bold">
              V
            </div>

            <div className="leading-tight">
              <div className="font-semibold text-[15px]">RentalHomes</div>
              <div className="text-xs text-neutral-500">
                Buy • Rent • Sell properties
              </div>
            </div>
          </Link>

          {/* Buttons */}
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="px-4 py-2 rounded border text-sm hover:bg-neutral-50"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 rounded bg-black text-white text-sm hover:opacity-90"
            >
              Register
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
