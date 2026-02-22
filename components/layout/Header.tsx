import Link from "next/link";

export function Header() {
  return (
    <header className="bg-navy text-white shadow-md sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-2xl">✈️</span>
          <span className="text-xl font-bold">
            Refund<span className="text-gold">Expert</span>
          </span>
        </Link>
        <Link
          href="/claim"
          className="bg-gold text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-amber-500 transition-colors"
        >
          Start My Claim
        </Link>
      </div>
    </header>
  );
}
