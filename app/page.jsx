import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Card from "@/components/Card";
import Footer from "@/components/Footer";

const CORE_FEATURES = [
  {
    badge: "Owner Overview",
    title: "Rent & Occupancy Dashboard",
    description:
      "Monitor monthly rent collected, pending dues, bed occupancy, and mess rating summaries at a glance without messy spreadsheets.",
    action: { label: "Explore Dashboard", href: "/dashboard" },
    image: (
      <svg
        className="h-16 w-16 text-brand-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="7" height="9" rx="1.5" />
        <rect x="14" y="3" width="7" height="5" rx="1.5" />
        <rect x="14" y="12" width="7" height="9" rx="1.5" />
        <rect x="3" y="16" width="7" height="5" rx="1.5" />
      </svg>
    ),
  },
  {
    badge: "Room Allocation",
    title: "Tenant & Room Management",
    description:
      "Keep tenant profiles, room assignments, check-in/out dates, and rent payment statuses organized in one searchable directory.",
    action: { label: "View Tenants", href: "/tenants" },
    image: (
      <svg
        className="h-16 w-16 text-brand-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    badge: "AI Feature",
    title: "AI Complaint Manager (Hindi / English)",
    description:
      "Tenants submit issues in Hindi or English. PGMate AI automatically assigns the right category and priority badge for faster resolution.",
    action: { label: "Preview in Dashboard", href: "/dashboard" },
    image: (
      <svg
        className="h-16 w-16 text-brand-600"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        <path d="M9 9h6" />
        <path d="M9 13h4" />
      </svg>
    ),
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <Hero />

        {/* Core Features Grid using reusable Card component */}
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Everything Your PG Needs in One Place
            </h2>
            <p className="mt-3 text-sm text-slate-600 sm:text-base">
              Built for owners, tenants, and caretakers with clean workflows and
              AI-assisted triage.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_FEATURES.map((feature) => (
              <Card
                key={feature.title}
                badge={feature.badge}
                title={feature.title}
                description={feature.description}
                image={feature.image}
                action={feature.action}
              />
            ))}
          </div>
        </section>

        {/* Role Banner Section */}
        <section className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 rounded-2xl bg-slate-900 p-8 text-white sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold sm:text-2xl">
                  Role-Based Access for Every Resident
                </h2>
                <p className="mt-2 max-w-xl text-sm text-slate-300">
                  Dedicated views for PG Owners, Tenants, and Caretakers — auth
                  and backend APIs will connect in upcoming weeks.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium">
                  Owner
                </span>
                <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium">
                  Tenant
                </span>
                <span className="rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-medium">
                  Caretaker
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
