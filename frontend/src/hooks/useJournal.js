import { useState, useEffect, useCallback } from "react";
import {
  fetchJournalsAPI,
  fetchInsightsAPI,
  createJournalAPI,
  analyzeJournalAPI,
} from "../services/api";

export default function useJournal(userId) {
  const [journals, setJournals] = useState([]);
  const [insights, setInsights] = useState(null);
  const [createLoading, setCreateLoading] = useState(false);
  const [analyzeLoading, setAnalyzeLoading] = useState(null);

  const fetchData = useCallback(async () => {
    const journalsData = await fetchJournalsAPI(userId);
    const insightsData = await fetchInsightsAPI(userId);

    setJournals(journalsData);
    setInsights(insightsData);
  }, [userId]);

  useEffect(() => {
    let mounted = true;

    const loadData = async () => {
      const journalsData = await fetchJournalsAPI(userId);
      const insightsData = await fetchInsightsAPI(userId);

      if (mounted) {
        setJournals(journalsData);
        setInsights(insightsData);
      }
    };

    loadData();

    return () => {
      mounted = false;
    };
  }, [userId]);

  const createJournal = async (data) => {
    setCreateLoading(true);
    await createJournalAPI(data);
    await fetchData();
    setCreateLoading(false);
  };

  const analyzeJournal = async (journalId) => {
    setAnalyzeLoading(journalId);
    await analyzeJournalAPI(journalId);
    await fetchData();
    setAnalyzeLoading(null);
  };

  return {
    journals,
    insights,
    createLoading,
    analyzeLoading,
    createJournal,
    analyzeJournal,
  };
}
