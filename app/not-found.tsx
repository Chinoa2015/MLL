import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
      <div className="text-6xl mb-6">✈️</div>
      <h1 className="text-3xl font-bold text-navy mb-3">Page Not Found</h1>
      <p className="text-gray-500 mb-8 max-w-sm">
        This page doesn&apos;t exist. Let&apos;s get you back on track to
        claiming what you&apos;re owed.
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link href="/" className="btn-secondary text-center">
          ← Back to Home
        </Link>
        <Link href="/claim" className="btn-primary text-center">
          Start My Claim →
        </Link>
      </div>
    </div>
  );
}
