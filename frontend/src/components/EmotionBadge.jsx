export default function EmotionBadge({ emotion }) {
  const emotionStyles = {
    calm: "bg-blue-100 text-blue-700",
    happy: "bg-green-100 text-green-700",
    stressed: "bg-red-100 text-red-700",
    sad: "bg-purple-100 text-purple-700",
    anxious: "bg-yellow-100 text-yellow-700",
  };

  const icons = {
    calm: "🌊",
    happy: "😊",
    stressed: "🔥",
    sad: "😔",
    anxious: "⚡",
  };

  const style = emotionStyles[emotion] || "bg-gray-100 text-gray-700";
  const icon = icons[emotion] || "💭";

  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded ${style}`}
    >
      <span>{icon}</span>
      {emotion}
    </span>
  );
}
