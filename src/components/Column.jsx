import FeedbackCard from "./FeedbackCard";

export default function Column({ title, count, status, items }) {
  return (
    <div className={`card p-4 min-h-[420px] border border-transparent `}>
      <div className="flex items-center gap-2 mb-4">
        {status === "open" && (
          <span className="i w-2 h-2 rounded-full bg-yellow-400" />
        )}
        {status === "in-progress" && (
          <span className="i w-2 h-2 rounded-full bg-violet-500" />
        )}
        {status === "completed" && (
          <span className="i w-2 h-2 rounded-full bg-emerald-500" />
        )}
        <h3 className="font-semibold">{title}</h3>
        <span className="text-slate-500 text-sm">({count})</span>
      </div>

      <div className="space-y-3">
        {items.map((item) => (
          <FeedbackCard key={item.id} item={item} />
        ))}
        {items.length === 0 && (
          <div className="text-sm text-slate-500 py-6 text-center">
            No items here yet
          </div>
        )}
      </div>
    </div>
  );
}
