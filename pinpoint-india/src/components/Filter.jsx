import React from "react";

export default function Filter({ value, onFilter }) {
  return (
    <div className="filter-wrap">
      <span className="filter-icon">🔍</span>
      <input
        type="text"
        className="filter-input"
        placeholder="Filter by post office name…"
        value={value}
        onChange={(e) => onFilter(e.target.value)}
      />
      {value && (
        <button className="filter-clear" onClick={() => onFilter("")} title="Clear filter">
          ✕
        </button>
      )}
    </div>
  );
}
