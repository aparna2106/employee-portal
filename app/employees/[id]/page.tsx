import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { employees } from "../../../data/employees";

type PageProps = {
  params: Promise<{ id: string }>;
};

async function EmployeeDetailsContent({ params }: PageProps) {
  const { id } = await params;

  const employee = employees.find((emp) => emp.id === id);

  if (!employee) {
    notFound();
  }

  return (
    <div className="space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-6">
      <p className="text-sm text-slate-300">
        <span className="font-semibold text-slate-400">ID:</span> {employee.id}
      </p>
      <p className="text-sm text-slate-300">
        <span className="font-semibold text-slate-400">Name:</span>{" "}
        {employee.name}
      </p>
      <p className="text-sm text-slate-300">
        <span className="font-semibold text-slate-400">Role:</span>{" "}
        {employee.role}
      </p>
      <p className="text-sm text-slate-300">
        <span className="font-semibold text-slate-400">Department:</span>{" "}
        {employee.department}
      </p>
      <p className="text-sm text-slate-300">
        <span className="font-semibold text-slate-400">Email:</span>{" "}
        <a
          href={`mailto:${employee.email}`}
          className="text-indigo-400 hover:underline"
        >
          {employee.email}
        </a>
      </p>
    </div>
  );
}

export default function EmployeeDetailsPage({ params }: PageProps) {
  return (
    <section className="mx-auto max-w-xl space-y-5">
      <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
        Employee Details
      </h1>

      <Suspense
        fallback={
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-sm text-slate-400">
            Loading employee details...
          </div>
        }
      >
        <EmployeeDetailsContent params={params} />
      </Suspense>

      <Link
        href="/employees"
        className="inline-block rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors hover:bg-slate-800"
      >
        Back to Employees
      </Link>
    </section>
  );
}
