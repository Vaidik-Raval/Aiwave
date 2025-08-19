import React, { useState } from "react";

type Props = {
  text?: string;
};

export const EpisodeDescription: React.FC<Props> = ({ text = "" }) => {
  const [expanded, setExpanded] = useState(false);
  const limit = 200;

  if (!text) return null; // Don't render anything if text is empty

  const toggle = () => setExpanded((prev) => !prev);
  const isLong = text.length > limit;
  const displayText = expanded ? text : text.slice(0, limit) + (isLong ? "..." : "");

  return (
    <div className="bg-gray-800 rounded-xl p-6">
      <h2 className="text-xl font-semibold mb-4">About this episode</h2>
      <p className="text-gray-300 leading-relaxed whitespace-pre-wrap">{displayText}</p>
      {isLong && (
        <button
          onClick={toggle}
          className="mt-2 text-sm text-primary-400 hover:underline"
        >
          {expanded ? "Read less" : "Read more"}
        </button>
      )}
    </div>
  );
};

export default EpisodeDescription;
