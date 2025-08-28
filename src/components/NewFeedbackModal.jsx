import { createPortal } from "react-dom";
import { useEffect, useRef, useState } from "react";
import { useFeedback } from "../state/useFeedback";

const cats = ["UX", "UI", "Feature", "Performance", "Bug"];

export default function NewFeedbackModal() {
  const { showNewModal, setShowNewModal, addFeedback } = useFeedback();
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [cat, setCat] = useState("UX");
  const ref = useRef(null);

  useEffect(() => {
    if (showNewModal) {
      setTitle("");
      setDesc("");
      setCat("UX");
      setTimeout(() => ref.current?.focus(), 0);
    }
  }, [showNewModal]);

  if (!showNewModal) return null;

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addFeedback({
      title: title.trim(),
      description: desc.trim(),
      category: cat,
    });
    setShowNewModal(false);
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="absolute inset-0 bg-black/30"
        onClick={() => setShowNewModal(false)}
      />
      <form
        onSubmit={submit}
        className="relative card w-full max-w-lg p-5 space-y-4"
      >
        <h3 className="text-lg font-semibold">New Feedback</h3>

        <label className="block">
          <span className="text-sm font-medium">Title</span>
          <input
            ref={ref}
            className="mt-1 w-full border rounded-xl px-3 py-2"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Short descriptive title"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium">Description</span>
          <textarea
            className="mt-1 w-full border rounded-xl px-3 py-2 min-h-[96px]"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            placeholder="What is the problem or the idea?"
            required
          />
        </label>

        <label className="block">
          <span className="text-sm font-medium">Category</span>
          <select
            className="mt-1 w-full border rounded-xl px-3 py-2"
            value={cat}
            onChange={(e) => setCat(e.target.value)}
          >
            {cats.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            className="btn px-4 py-2 border rounded-xl"
            onClick={() => setShowNewModal(false)}
          >
            Cancel
          </button>
          <button type="submit" className="btn btn-primary px-4 py-2">
            Create
          </button>
        </div>
      </form>
    </div>,
    document.getElementById("modal-root")
  );
}
