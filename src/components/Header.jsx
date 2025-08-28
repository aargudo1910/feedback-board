import { useFeedback } from "../state/useFeedback";

const categories = [
  "All Categories",
  "UX",
  "UI",
  "Feature",
  "Performance",
  "Bug",
];
const sorts = ["Most Upvoted", "Newest", "Oldest"];

export default function Header() {
  const {
    categoryFilter,
    setCategoryFilter,
    sortBy,
    setSortBy,
    setShowNewModal,
  } = useFeedback();

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <h1 className="text-2xl md:text-3xl font-bold">Feedback Board</h1>
          <p className="text-slate-500 hidden md:block">
            Share ideas, vote on suggestions, and help improve our platform
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border bg-white rounded-xl px-3 py-2 text-sm"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border bg-white rounded-xl px-3 py-2 text-sm"
          >
            {sorts.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <button
            onClick={() => setShowNewModal(true)}
            className="btn btn-primary px-4 py-2 text-sm"
          >
            + New Feedback
          </button>
        </div>
      </div>
    </header>
  );
}
