import { useState } from "react";

export default function JournalForm({ onCreate, loading }) {
  const [text, setText] = useState("");
  const [ambience, setAmbience] = useState("forest");
  const [customAmbience, setCustomAmbience] = useState("");

  const finalAmbience = ambience === "other" ? customAmbience.trim() : ambience;

  const handleSubmit = () => {
    if (!text.trim() || !finalAmbience) return;

    onCreate({
      userId: "123",
      text,
      ambience: finalAmbience,
    });

    setText("");
    setCustomAmbience("");
    setAmbience("forest");
  };

  return (
    <div className="bg-white border rounded-xl shadow-sm p-6 space-y-5">
      <h2 className="text-lg font-semibold">Write Journal</h2>

      {/* Journal Text */}
      <div className="space-y-1">
        <label className="text-sm text-gray-500">Journal Entry</label>

        <textarea
          rows="4"
          placeholder="Write about your day..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full border rounded-md p-3 resize-none
          focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Environment */}
      <div className="space-y-1">
        <label className="text-sm text-gray-500">Environment</label>

        <div className="flex flex-col sm:flex-row gap-3">
          <select
            className="border rounded-md p-2 bg-white"
            value={ambience}
            onChange={(e) => setAmbience(e.target.value)}
          >
            <option value="forest">Forest</option>
            <option value="ocean">Ocean</option>
            <option value="mountain">Mountain</option>
            <option value="home">Home</option>
            <option value="cafe">Cafe</option>
            <option value="rain">Rainy Day</option>
            <option value="night">Night</option>
            <option value="park">Park</option>
            <option value="city">City</option>
            <option value="other">Other</option>
          </select>

          {ambience === "other" && (
            <input
              type="text"
              placeholder="Enter environment"
              value={customAmbience}
              onChange={(e) => setCustomAmbience(e.target.value)}
              className="border rounded-md p-2 flex-1"
            />
          )}

          <button
            onClick={handleSubmit}
            disabled={loading || !text.trim()}
            className="bg-blue-600 hover:bg-blue-700 text-white
            px-4 py-2 rounded-md transition
            disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Saving..." : "Save Journal"}
          </button>
        </div>
      </div>
    </div>
  );
}
