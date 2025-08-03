import { useEffect, useState, useCallback } from "react";
import { Link, useParams } from "react-router";
import problemList from "./problemList";
import ComingSoon from "./ComingSoon";

interface ProblemItem {
  id: string;
  title: string;
}


function TopicPage() {
  const { topic } = useParams<{ topic: string }>();
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [currentProblems, setCurrentProblems] = useState<ProblemItem[] | null>(null);
  const storageKey = `dsa-progress-${topic?.toLowerCase()}`;

  useEffect(() => {
    if (!topic) return;

    const matchedTopic = problemList.find(
      (t) => t.topic.toLowerCase() === topic.toLowerCase()
    );

    setCurrentProblems(matchedTopic?.problems || []);
  }, [topic]);

  useEffect(() => {
    if (!topic) return;

    try {
      const stored = localStorage.getItem(storageKey);
      const parsed = stored ? JSON.parse(stored) : {};
      if (typeof parsed === "object" && parsed !== null) {
        setCompleted(parsed);
      }
    } catch (e) {
      console.error("Error parsing localStorage:", e);
      setCompleted({});
    }
  }, [topic]);

  const toggleComplete = useCallback(
    (id: string) => {
      setCompleted((prev) => {
        const updated = { ...prev, [id]: !prev[id] };
        localStorage.setItem(storageKey, JSON.stringify(updated));
        return updated;
      });
    },
    [storageKey]
  );

  if (!topic) {
    return <div className="text-red-500 font-semibold">Invalid topic</div>;
  }

  if (currentProblems === null || currentProblems.length === 0) {
    return (
      <div>
        <h1 className="text-3xl font-bold mb-6">Topic: {topic}</h1>
        <ComingSoon />
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-4">Topic: {topic}</h1>

      <p className="text-gray-600 mb-4">
        {Object.values(completed).filter(Boolean).length} / {currentProblems.length} completed
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {currentProblems.map((q) => (
          <div
            key={q.id}
            className="flex items-center justify-between p-4 bg-white rounded shadow hover:shadow-md transition"
          >
            <Link
              to={`/${topic}/${q.id}`}
              className={`text-blue-600 hover:underline font-medium ${completed[q.id] ? "line-through" : ""}`}
            >
              {q.title}
            </Link>
            <button
              onClick={() => toggleComplete(q.id)}
              className={`ml-4 w-6 h-6 rounded-full border-2 
                ${completed[q.id] ? "bg-green-500 border-green-500" : "border-gray-400"}
                flex items-center justify-center`}
              title="Mark as completed"
            >
              {completed[q.id] && <span className="text-white text-sm">✔</span>}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TopicPage;
