import { useState } from "react";
import { useFeedback } from "../state/useFeedback";

export default function FeedbackCard({ item }) {
  const { upvote, moveTo } = useFeedback();
  const [openMenu, setOpenMenu] = useState(false);

  const statuses = [
    { key: "open", label: "Open" },
    { key: "in-progress", label: "In Progress" },
    { key: "completed", label: "Completed" },
  ];
  const statusBadge =
    item.status === "in-progress"
      ? "Doing"
      : item.status === "completed"
      ? "Done"
      : null;

  const moveOptions = statuses.filter((s) => s.key !== item.status);

  const onChoose = (next) => {
    moveTo(item.id, next);
    setOpenMenu(false);
  };

  return (
    <article className="card p-4 relative">
      {" "}
      <div className="absolute top-2 right-2 z-10">
        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded={openMenu}
          onClick={() => setOpenMenu((v) => !v)}
          className="h-8 w-8 rounded-lg hover:bg-slate-100 flex items-center justify-center"
          title="Change status"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <circle cx="5" cy="12" r="2" fill="currentColor" />
            <circle cx="12" cy="12" r="2" fill="currentColor" />
            <circle cx="19" cy="12" r="2" fill="currentColor" />
          </svg>
        </button>

        {openMenu && (
          <>
            <button
              type="button"
              className="fixed inset-0 z-10 cursor-default"
              onClick={() => setOpenMenu(false)}
              aria-label="Close menu backdrop"
            />
            <div
              role="menu"
              className="absolute right-0 mt-2 w-44 bg-white border border-slate-200 rounded-xl shadow-lg z-20 py-1"
            >
              <div className="px-3 py-2 text-xs text-slate-500">Move to…</div>
              {moveOptions.map((opt) => (
                <button
                  key={opt.key}
                  role="menuitem"
                  type="button"
                  onClick={() => onChoose(opt.key)}
                  className="w-full text-left px-3 py-2 hover:bg-slate-50"
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
      <div className="flex gap-4">
        {/* Upvote */}
        <button
          onClick={() => upvote(item.id)}
          className="flex flex-col items-center justify-center min-w-12 h-16 rounded-xl border bg-slate-50 hover:bg-slate-100"
          title="Upvote"
          type="button"
        >
          <span className="text-xl leading-none">▲</span>
          <span className="font-semibold text-sm">{item.upvotes}</span>
        </button>

        {/* Content */}
        <div className="flex-1">
          <h4 className="font-semibold pr-10">{item.title}</h4>
          <p className="text-sm text-slate-600 mt-1 line-clamp-2">
            {item.description}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {item.tags?.map((t) => (
              <span key={t} className="pill bg-slate-100 text-slate-700">
                {t}
              </span>
            ))}
            <span className="pill pill-brand">{item.category}</span>
            {statusBadge && (
              <span
                className={`pill ${
                  item.status === "completed"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-violet-100 text-violet-700"
                }`}
              >
                {statusBadge}
              </span>
            )}
          </div>
        </div>

        {/* Comments */}
        <div className="self-center text-slate-600 text-sm">
          <span className="inline-flex items-center gap-1">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="M21 15a2 2 0 0 1-2 2H8l-5 5V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            {item.comments}
          </span>
        </div>
      </div>
    </article>
  );
}
