import React from "react";

export default function Card({ data }) {
  return (
    <div className="card">
      <div className="card-header">
        <div className="card-icon">📮</div>
        <div>
          <h3 className="card-name">{data.Name}</h3>
          <span className="card-badge">{data.BranchType} · {data.DeliveryStatus}</span>
        </div>
      </div>
      <div className="card-grid">
        <div className="card-chip card-chip--accent">
          <span className="chip-label">Pincode</span>
          <span className="chip-value">{data.Pincode}</span>
        </div>
        <div className="card-chip">
          <span className="chip-label">District</span>
          <span className="chip-value">{data.District}</span>
        </div>
        <div className="card-chip">
          <span className="chip-label">State</span>
          <span className="chip-value">{data.State}</span>
        </div>
        <div className="card-chip">
          <span className="chip-label">Division</span>
          <span className="chip-value">{data.Division || "—"}</span>
        </div>
      </div>
    </div>
  );
}
