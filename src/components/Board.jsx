import Column from "./Column";
import { useFeedback } from "../state/useFeedback";

export default function Board() {
  const { filteredAndSorted, counts } = useFeedback();

  const open = filteredAndSorted.filter((i) => i.status === "open");
  const doing = filteredAndSorted.filter((i) => i.status === "in-progress");
  const done = filteredAndSorted.filter((i) => i.status === "completed");

  return (
    <section className="grid lg:grid-cols-3 gap-6">
      <Column title="Open" count={counts.open} status="open" items={open} />
      <Column
        title="In Progress"
        count={counts.doing}
        status="in-progress"
        items={doing}
      />
      <Column
        title="Completed"
        count={counts.done}
        status="completed"
        items={done}
      />
    </section>
  );
}
