import JournalCard from "./JournalCard";

export default function JournalList({ journals, onAnalyze, loading }) {
  return (
    <div className="bg-white border rounded-lg shadow-sm p-6 space-y-6">
      <h2 className="text-lg font-semibold">Journal Entries</h2>

      {/* Scroll container */}
      <div className="max-h-[600px] overflow-y-auto pr-2">
        <div className="relative border-l border-gray-200 ml-3 space-y-8">
          {journals.map((j) => (
            <JournalCard
              key={j._id}
              journal={j}
              onAnalyze={onAnalyze}
              loading={loading}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
