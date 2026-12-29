import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SAMPLE_TENANTS = [
  {
    name: "Sample Tenant 1",
    room: "Room 101 (Bed A)",
    checkIn: "01 Jul 2026",
    rent: "₹8,500",
    status: "Paid",
  },
  {
    name: "Sample Tenant 2",
    room: "Room 204 (Bed B)",
    checkIn: "15 Aug 2026",
    rent: "₹7,500",
    status: "Pending",
  },
  {
    name: "Sample Tenant 3",
    room: "Room 302 (Single)",
    checkIn: "10 Oct 2026",
    rent: "₹11,000",
    status: "Paid",
  },
];

export default function TenantsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="border-b border-slate-200 pb-6">
          <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
            Placeholder Route &bull; /tenants
          </span>
          <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Tenants &amp; Room Allocation
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
            This placeholder page previews the tenant directory, room
            assignments, check-in dates, and monthly rent status table. Search,
            filters, and live CRUD controls will be added in future weeks.
          </p>
        </div>

        {/* Filter Bar Placeholder */}
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="h-10 w-full rounded-lg border border-dashed border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-400 sm:max-w-sm">
            Search tenant name or room (placeholder)...
          </div>
          <div className="flex flex-wrap gap-2">
            <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600">
              All Rooms
            </span>
            <span className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600">
              Rent Pending
            </span>
          </div>
        </div>

        {/* Responsive Table Wrapper */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
              <tr>
                <th scope="col" className="px-6 py-3.5 whitespace-nowrap">
                  Tenant Name
                </th>
                <th scope="col" className="px-6 py-3.5 whitespace-nowrap">
                  Room Allocation
                </th>
                <th scope="col" className="px-6 py-3.5 whitespace-nowrap">
                  Check-in Date
                </th>
                <th scope="col" className="px-6 py-3.5 whitespace-nowrap">
                  Monthly Rent
                </th>
                <th scope="col" className="px-6 py-3.5 whitespace-nowrap">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {SAMPLE_TENANTS.map((tenant) => (
                <tr key={tenant.room} className="hover:bg-slate-50/70">
                  <td className="px-6 py-4 font-medium text-slate-900 whitespace-nowrap">
                    {tenant.name}
                  </td>
                  <td className="px-6 py-4 text-slate-600 whitespace-nowrap">
                    {tenant.room}
                  </td>
                  <td className="px-6 py-4 text-slate-600 whitespace-nowrap">
                    {tenant.checkIn}
                  </td>
                  <td className="px-6 py-4 font-medium text-slate-800 whitespace-nowrap">
                    {tenant.rent}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        tenant.status === "Paid"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-amber-50 text-amber-700"
                      }`}
                    >
                      {tenant.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>

      <Footer />
    </div>
  );
}
