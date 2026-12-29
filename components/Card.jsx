import Link from "next/link";

export default function Card({ title, description, image, action, badge }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
      {/* Optional Image / Visual Header */}
      {image && (
        <div className="w-full overflow-hidden border-b border-slate-100 bg-slate-100">
          {typeof image === "string" ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={image}
              alt={title}
              className="h-44 w-full object-cover"
            />
          ) : (
            <div className="flex h-36 w-full items-center justify-center bg-gradient-to-br from-brand-50 to-slate-100 p-4">
              {image}
            </div>
          )}
        </div>
      )}

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        {badge && (
          <span className="mb-3 inline-flex w-fit items-center rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-700">
            {badge}
          </span>
        )}
        <h3 className="text-lg font-bold text-slate-900">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
          {description}
        </p>

        {/* Optional Action Prop (supports object { label, href } or custom React node) */}
        {action && (
          <div className="mt-5 pt-4 border-t border-slate-100">
            {typeof action === "object" && "href" in action && "label" in action ? (
              <Link
                href={action.href}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700 transition-colors"
              >
                {action.label}
                <span aria-hidden="true">&rarr;</span>
              </Link>
            ) : (
              action
            )}
          </div>
        )}
      </div>
    </article>
  );
}
