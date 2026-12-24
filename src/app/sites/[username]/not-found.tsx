import Link from 'next/link';

export default function SubdomainNotFound() {
  return (
    <main className="min-h-screen bg-[#f5f5f3] text-neutral-900 flex items-center justify-center px-4">
      <div className="w-full max-w-md rounded-3xl bg-white border border-black/8 p-8 text-center shadow-sm">
        <h1 className="text-xl font-semibold tracking-tight mb-2">
          This LinkFile is available
        </h1>
        <p className="text-sm text-neutral-500 mb-6">
          Nobody has claimed this username yet. Sign in to make it yours.
        </p>
        <Link
          href="/login"
          className="inline-flex items-center justify-center rounded-full bg-neutral-900 text-white text-sm font-medium px-6 py-3 hover:bg-neutral-800 transition"
        >
          Claim this username
        </Link>
      </div>
    </main>
  );
}