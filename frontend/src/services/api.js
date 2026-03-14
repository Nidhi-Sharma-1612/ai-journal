const API = "http://localhost:5001/api/journal";

export const fetchJournalsAPI = async (userId) => {
  const res = await fetch(`${API}/${userId}`);
  return res.json();
};

export const fetchInsightsAPI = async (userId) => {
  const res = await fetch(`${API}/insights/${userId}`);
  return res.json();
};

export const createJournalAPI = async (data) => {
  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  return res.json();
};

export const analyzeJournalAPI = async (journalId) => {
  const res = await fetch(`${API}/analyze`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ journalId }),
  });

  return res.json();
};
