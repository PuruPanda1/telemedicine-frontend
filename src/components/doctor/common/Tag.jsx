import React from "react";

const levelClasses = {
  LOW: "bg-emerald-50 text-emerald-700 border-emerald-100",
  MEDIUM: "bg-amber-50 text-amber-700 border-amber-100",
  HIGH: "bg-orange-50 text-orange-700 border-orange-100",
  CRITICAL: "bg-red-50 text-red-700 border-red-100",
};

const LevelTag = ({ level }) => {
  if (!level) return null;
  const cls = levelClasses[level] || levelClasses.LOW;
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${cls}`}
    >
      {level}
    </span>
  );
};

export default LevelTag;
