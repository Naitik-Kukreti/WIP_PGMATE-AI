import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

const KPI_CARDS = [
  {
    badge: "Finance",
    title: "Rent Collected",
    description:
      "Placeholder summary card for monthly rent collection progress (e.g., ₹2,15,000 / ₹2,50,000 collected).",
  },
  {
    badge: "Operations",
    title: "Pending Complaints",
    description:
      "Placeholder metric tracking open maintenance and mess complaints awaiting caretaker action.",
  },
  {
    badge: "Rooms",
    title: "Occupancy Rate",
    description:
      "Placeholder snapshot showing occupied vs. vacant beds across floors (e.g., 28 / 32 beds filled).",
  },
  {
    badge: "Feedback",
    title: "Mess Rating Summary",
    description:
      "Placeholder average rating and weekly food feedback summary submitted by tenants.",
  },
];

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <div className="flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="inline-flex items-center rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              Placeholder Route &bull; /dashboard
            </span>
            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Owner Dashboard
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              This is the owner dashboard shell for PGMate AI. Live rent data,
              occupancy charts, and AI complaint summaries will be connected in
              later weeks.
            </p>
          </div>
          <span className="inline-flex w-fit items-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600">
            Static Skeleton (Week 2)
          </span>
        </div>

        {/* KPI Cards Grid */}
        <section className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {KPI_CARDS.map((item) => (
            <Card
              key={item.title}
              badge={item.badge}
              title={item.title}
              description={item.description}
            />
          ))}
        </section>

        {/* AI Summary & Activity Placeholders */}
        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              AI Complaint Manager Preview
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Incoming Hindi and English tenant complaints will be categorized
              automatically with priority badges (High, Medium, Low).
            </p>
            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-3.5 text-sm">
                <span className="text-slate-700">
                  Room 204: &ldquo;Paani ka pressure kam hai&rdquo;
                </span>
                <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">
                  Plumbing &bull; High
                </span>
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-3.5 text-sm">
                <span className="text-slate-700">
                  Floor 3: &ldquo;Wi-Fi router disconnecting often&rdquo;
                </span>
                <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
                  Internet &bull; Medium
                </span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6">
            <h2 className="text-lg font-bold text-slate-900">
              Recent Rent &amp; Activity Placeholder
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Rent receipts, late payment reminders, and room check-in logs will
              appear here once backend APIs are integrated.
            </p>
            <div className="mt-4 space-y-3">
              <div className="h-11 rounded-xl bg-slate-100" />
              <div className="h-11 rounded-xl bg-slate-100" />
              <div className="h-11 rounded-xl bg-slate-100" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
