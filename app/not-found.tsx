import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-lg rounded-xl border border-slate-800 bg-slate-900 p-8 text-center">
      <h1 className="text-5xl font-bold text-rose-500">404</h1>

      <h2 className="mt-3 text-xl font-semibold text-white">Page Not Found</h2>

      <p className="mt-2 text-sm text-slate-400">
        The requested employee or page does not exist.
      </p>

      <Link
        href="/employees"
        className="mt-6 inline-block rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
      >
        Back to Employees
      </Link>
    </section>
  );
}
