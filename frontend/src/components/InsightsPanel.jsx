import EmotionBadge from "./EmotionBadge";

export default function InsightsPanel({ insights }) {
  if (!insights) return null;

  return (
    <div className="bg-white border rounded-xl shadow-sm p-6 space-y-6 lg:sticky lg:top-20">
      <h2 className="text-lg font-semibold border-b pb-2">Insights</h2>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-500">Total Entries</p>
          <p className="text-2xl font-semibold">{insights.totalEntries}</p>
        </div>

        <div className="bg-gray-50 rounded-lg p-4 text-center">
          <p className="text-sm text-gray-500">Top Emotion</p>

          <div className="flex justify-center mt-1">
            <EmotionBadge emotion={insights.topEmotion} />
          </div>
        </div>
      </div>

      {/* Ambience */}
      <div className="space-y-1">
        <p className="text-sm text-gray-500">Most Used Ambience</p>
        <p className="font-medium capitalize">{insights.mostUsedAmbience}</p>
      </div>

      {/* Keywords */}
      <div className="space-y-2">
        <p className="text-sm text-gray-500">Recent Keywords</p>

        <div className="flex flex-wrap gap-2">
          {insights.recentKeywords?.map((keyword, i) => (
            <span
              key={i}
              className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded-md"
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
