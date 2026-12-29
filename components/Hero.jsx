import Link from "next/link";

export default function Hero({
  badge = "AI-Powered PG Management",
  headline = "Run Your PG Smarter with PGMate AI",
  subheadline = "Track rent, allocate rooms, manage tenants, and triage Hindi/English complaints automatically from one clean dashboard.",
  ctaLabel = "Get Started",
  ctaHref = "/login",
  secondaryLabel = "View Dashboard",
  secondaryHref = "/dashboard",
  showIllustration = true,
}) {
  return (
    <section className="w-full border-b border-slate-200 bg-gradient-to-b from-brand-50/70 via-white to-slate-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-12 lg:items-center lg:gap-12 lg:px-8">
        {/* Copy */}
        <div className="lg:col-span-7">
          {badge && (
            <span className="inline-flex items-center rounded-full border border-brand-100 bg-white px-3.5 py-1 text-xs font-semibold text-brand-700 shadow-sm">
              {badge}
            </span>
          )}
          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-tight">
            {headline}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center rounded-lg bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-brand-700 transition-colors"
            >
              {ctaLabel}
            </Link>
            {secondaryLabel && secondaryHref && (
              <Link
                href={secondaryHref}
                className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
              >
                {secondaryLabel}
              </Link>
            )}
          </div>
        </div>

        {/* Optional Illustration / Product Preview */}
        {showIllustration && (
          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-md">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <p className="text-xs font-medium text-slate-500">
                    Owner Overview (Preview)
                  </p>
                  <p className="text-sm font-bold text-slate-900">
                    PGMate Sunrise Residency
                  </p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
                  Demo UI
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">Rent Collected</p>
                  <p className="mt-1 text-lg font-bold text-slate-900">86%</p>
                </div>
                <div className="rounded-xl bg-slate-50 p-3">
                  <p className="text-xs text-slate-500">Occupancy</p>
                  <p className="mt-1 text-lg font-bold text-slate-900">
                    28 / 32
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-xl border border-brand-100 bg-brand-50/60 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-brand-900">
                    AI Complaint Triage
                  </p>
                  <span className="rounded bg-amber-100 px-2 py-0.5 text-[11px] font-semibold text-amber-800">
                    High Priority
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-slate-700">
                  &ldquo;Room 204 me paani ka pressure kam hai&rdquo; →{" "}
                  <span className="font-semibold text-brand-700">Plumbing</span>
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
