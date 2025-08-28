import { useEffect, useMemo, useState } from "react";
import { FeedbackContext } from "./FeedbackContext";

const STORAGE_KEY = "fb_board_v1";

const seed = [
  {
    id: "f1",
    title: "Improve user onboarding flow",
    description:
      "New users seem confused about how to get started. We need better…",
    category: "UX",
    status: "open",
    upvotes: 22,
    comments: 0,
    tags: [],
  },
  {
    id: "f2",
    title: "Add dark mode support",
    description:
      "Many users prefer dark interfaces, especially developers working late…",
    category: "Feature",
    status: "in-progress",
    upvotes: 28,
    comments: 1,
    tags: ["Feature", "Doing"],
  },
  {
    id: "f3",
    title: "Optimize image loading performance",
    description:
      "Large images take too long to load, especially on slower connections.",
    category: "Performance",
    status: "completed",
    upvotes: 15,
    comments: 1,
    tags: ["Performance", "Done"],
  },
  {
    id: "f4",
    title: "Improve button hover states",
    description:
      "The current button hover effects feel too subtle. Users might not realize…",
    category: "UI",
    status: "open",
    upvotes: 12,
    comments: 2,
    tags: [],
  },
  {
    id: "f5",
    title: "Navigation menu overlaps content on mobile",
    description:
      "On smaller screens, the dropdown navigation menu covers important content.",
    category: "Bug",
    status: "open",
    upvotes: 8,
    comments: 0,
    tags: [],
  },
];

export function FeedbackProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : seed;
    } catch {
      return seed;
    }
  });

  const [categoryFilter, setCategoryFilter] = useState("All Categories");
  const [sortBy, setSortBy] = useState("Most Upvoted");
  const [showNewModal, setShowNewModal] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const counts = useMemo(() => {
    const open = items.filter((i) => i.status === "open").length;
    const doing = items.filter((i) => i.status === "in-progress").length;
    const done = items.filter((i) => i.status === "completed").length;
    return { open, doing, done };
  }, [items]);

  const filteredAndSorted = useMemo(() => {
    let list = [...items];
    if (categoryFilter !== "All Categories") {
      list = list.filter((i) => i.category === categoryFilter);
    }

    switch (sortBy) {
      case "Most Commented":
        list.sort((a, b) => b.comments - a.comments);
        break;
      case "Newest":
        list = list.slice().reverse();
        break;
      case "Oldest":
        break;
      default:
        list.sort((a, b) => b.upvotes - a.upvotes);
    }
    return list;
  }, [items, categoryFilter, sortBy]);

  const upvote = (id) =>
    setItems((curr) =>
      curr.map((it) => (it.id === id ? { ...it, upvotes: it.upvotes + 1 } : it))
    );

  const moveTo = (id, status) =>
    setItems((curr) =>
      curr.map((it) => (it.id === id ? { ...it, status } : it))
    );

  const addFeedback = (payload) => {
    const id = `f${Math.random().toString(36).slice(2, 8)}`;
    const item = {
      id,
      title: payload.title,
      description: payload.description,
      category: payload.category,
      status: "open",
      upvotes: 0,
      comments: 0,
      tags:
        payload.category === "Feature"
          ? ["FEATURE"]
          : payload.category === "Performance"
          ? ["Performance"]
          : [],
    };
    setItems((curr) => [...curr, item]);
  };

  const value = {
    items,
    setItems,
    filteredAndSorted,
    counts,
    categoryFilter,
    setCategoryFilter,
    sortBy,
    setSortBy,
    showNewModal,
    setShowNewModal,
    upvote,
    moveTo,
    addFeedback,
  };

  return (
    <FeedbackContext.Provider value={value}>
      {children}
    </FeedbackContext.Provider>
  );
}
