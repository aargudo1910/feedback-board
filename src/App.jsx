import { FeedbackProvider } from "./state/FeedbackProvider";
import Board from "./components/Board";
import Header from "./components/Header";
import Requirements from "./components/Requirements";
import NewFeedbackModal from "./components/NewFeedbackModal";

export default function App() {
  return (
    <FeedbackProvider>
      <div className="min-h-full">
        <Header />
        <main className="max-w-7xl mx-auto px-4 lg:px-6 py-6 space-y-6">
          <Requirements />
          <Board />
        </main>

        <NewFeedbackModal />
      </div>
    </FeedbackProvider>
  );
}
