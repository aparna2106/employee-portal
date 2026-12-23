import Link from "next/link";
import { employees } from "../../data/employees";

export default function EmployeesPage() {
  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
        Employee Directory
      </h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {employees.map((employee) => (
          <article
            key={employee.id}
            className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900 p-5 transition-colors hover:border-slate-700"
          >
            <div>
              <h2 className="text-lg font-semibold text-white">
                {employee.name}
              </h2>
              <p className="mt-1 text-sm text-slate-400">{employee.role}</p>
            </div>

            <Link
              href={`/employees/${employee.id}`}
              className="mt-5 inline-block w-fit rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
            >
              View Profile
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}
