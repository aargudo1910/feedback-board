export default function Requirements() {
  return (
    <section className="card p-5">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h2 className="font-semibold text-lg mb-2">
            React Learning Project Requirements
          </h2>
          <h3 className="text-sm font-semibold text-slate-500 mb-1">
            Core Features
          </h3>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li>Kanban board with drag &amp; drop functionality</li>
            <li>Create new feedback submissions</li>
            <li>Vote on feedback (upvote system)</li>
            <li>Filter by category and status</li>
            <li>Add and view comments</li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-500 mb-1">
            React Concepts
          </h3>
          <ul className="text-sm list-disc pl-5 space-y-1">
            <li>useState, useEffect, useReducer hooks</li>
            <li>Context API for state management</li>
            <li>Fetch API for data operations</li>
            <li>Loading and error state handling</li>
            <li>Component composition patterns</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
