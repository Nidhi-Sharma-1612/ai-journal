"use client";

import JournalForm from "../components/JournalForm";
import JournalList from "../components/JournalList";
import InsightsPanel from "../components/InsightsPanel";
import Loader from "../components/Loader";
import useJournal from "../hooks/useJournal";

export default function Home() {
  const {
    journals,
    insights,
    createLoading,
    analyzeLoading,
    createJournal,
    analyzeJournal,
  } = useJournal("123");

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
      {/* MAIN CONTENT */}
      <div className="space-y-8 order-1">
        <JournalForm onCreate={createJournal} loading={createLoading} />

        <JournalList
          journals={journals}
          onAnalyze={analyzeJournal}
          loading={analyzeLoading}
        />
      </div>

      {/* INSIGHTS PANEL */}
      <div className="order-2 lg:sticky lg:top-24 h-fit">
        <InsightsPanel insights={insights} />
      </div>
    </div>
  );
}
