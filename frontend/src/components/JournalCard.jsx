import EmotionBadge from "./EmotionBadge";

export default function JournalCard({ journal, onAnalyze, loading }) {
  const hasAnalysis = journal.analysis?.emotion;

  return (
    <div className="relative pl-6">
      {/* Timeline dot */}
      <span className="absolute -left-[9px] top-2 h-4 w-4 bg-blue-500 rounded-full border-2 border-white"></span>

      <div className="bg-gray-50 p-4 rounded-md shadow-sm space-y-2">
        {/* Timestamp */}
        <p className="text-xs text-gray-400">
          {new Date(journal.createdAt).toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>

        {/* Journal text */}
        <p className="text-gray-800">{journal.text}</p>

        {/* Ambience */}
        <p className="text-sm text-gray-500">
          Ambience: <span className="capitalize">{journal.ambience}</span>
        </p>

        {/* Analysis */}
        {hasAnalysis ? (
          <div className="text-sm bg-white p-3 rounded-md space-y-2 border">
            <div className="flex items-center gap-2">
              <span className="font-medium">Emotion:</span>
              <EmotionBadge emotion={journal.analysis.emotion} />
            </div>

            {journal.analysis.summary && (
              <p>
                <span className="font-medium">Summary:</span>{" "}
                {journal.analysis.summary}
              </p>
            )}
          </div>
        ) : (
          <button
            onClick={() => onAnalyze(journal._id)}
            disabled={loading === journal._id}
            className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded-md"
          >
            {loading === journal._id ? "Analyzing..." : "Analyze"}
          </button>
        )}
      </div>
    </div>
  );
}
