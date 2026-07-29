import { useState } from "react";

const CHEMICALS = [
  { id: "chem-hcl", name: "HCl (Hydrochloric Acid)" },
  { id: "chem-h2so4", name: "H₂SO₄ (Sulphuric Acid)" },
  { id: "chem-naoh", name: "NaOH (Sodium Hydroxide)" },
  { id: "chem-hno3", name: "HNO₃ (Nitric Acid)" },
  { id: "chem-ethanol", name: "Ethanol" },
  { id: "chem-water", name: "Distilled Water" },
  { id: "chem-kmno4", name: "KMnO₄ (Potassium Permanganate)" },
  { id: "chem-cuso4", name: "CuSO₄ (Copper Sulphate)" },
  { id: "chem-edta", name: "EDTA Solution" },
  { id: "chem-buffer", name: "pH Buffer Solution" },
];

const BENCHES = [
  {
    id: "bench-1", label: "Bench 1",
    equipment: ["Bunsen Burner", "Beaker", "Test Tubes", "Conical Flask", "Measuring Cylinder", "Tripod Stand"]
  },
  {
    id: "bench-2", label: "Bench 2",
    equipment: ["Bunsen Burner", "Beaker", "Test Tubes", "Conical Flask", "Pipette", "Funnel"]
  },
  {
    id: "bench-3", label: "Bench 3",
    equipment: ["pH Meter", "Conductometer", "Beaker", "Stirrer", "Electrode"]
  },
  {
    id: "bench-4", label: "Bench 4",
    equipment: ["Spectrophotometer", "Cuvette", "Beaker", "Measuring Cylinder", "Pipette"]
  },
  {
    id: "bench-5", label: "Bench 5",
    equipment: ["Electroplating Setup", "DC Power Supply", "Ammeter", "Beaker", "Electrodes"]
  },
  {
    id: "bench-6", label: "Bench 6",
    equipment: ["Breath Analyzer", "Humidity Sensor", "Arduino", "Display Unit", "Beaker"]
  },
];

export default function ChemistryMap({ issues = [], onSelect, selectedId, selectedItem, onItemSelect }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [expandedBench, setExpandedBench] = useState(null);

  const hasIssue = (id) => issues.some(i => 
    (i.labItem === id || i.component === id ||
     BENCHES.find(b => b.id === id)?.equipment.includes(i.component) ||
     CHEMICALS.find(c => c.id === id)?.name === i.component)
    && i.status === "open"
  );

  return (
    <div style={{ fontFamily: "var(--font, sans-serif)", userSelect: "none" }}>

      {/* Chemical Rack */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 11, fontWeight: 600, color: "#888", textTransform: "uppercase", letterSpacing: ".08em", marginBottom: 10, textAlign: "center" }}>
          — Chemical Rack —
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, justifyContent: "center", background: "#f8f4ff", border: "1.5px solid #e0d7f7", borderRadius: 10, padding: "14px 16px" }}>
          {CHEMICALS.map(chem => {
            const issue = hasIssue(chem.id);
            const selected = selectedId === chem.id;
            const hovered = hoveredId === chem.id;
            return (
              <div
                key={chem.id}
                onClick={() => onSelect && onSelect(chem.id, chem.name)}
                onMouseEnter={() => setHoveredId(chem.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  padding: "6px 14px",
                  borderRadius: 99,
                  fontSize: 12,
                  fontWeight: 500,
                  cursor: "pointer",
                  border: `1.5px solid ${issue ? "#dc2626" : selected ? "#7c3aed" : hovered ? "#7c3aed" : "#c4b5fd"}`,
                  background: issue ? "#fef2f2" : selected ? "#f5f3ff" : hovered ? "#f5f3ff" : "#fff",
                  color: issue ? "#dc2626" : selected ? "#7c3aed" : "#4c1d95",
                  transition: "all .15s",
                  position: "relative"
                }}
              >
                {chem.name}
                {issue && (
                  <span style={{ position: "absolute", top: -4, right: -4, width: 8, height: 8, background: "#dc2626", borderRadius: "50%", border: "1.5px solid white" }} />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Instructor Desk */}
      <div style={{ textAlign: "center", background: "#f4f4f5", border: "1px solid #e4e4e7", borderRadius: 8, padding: "8px", marginBottom: 20, fontSize: 12, color: "#71717a", fontWeight: 600, letterSpacing: ".05em" }}>
        INSTRUCTOR DESK
      </div>

      {/* Benches */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
        {BENCHES.map(bench => {
          const issue = hasIssue(bench.id);
          const selected = selectedId === bench.id;
          const hovered = hoveredId === bench.id;
          const isExpanded = expandedBench === bench.id;

          return (
            <div key={bench.id}>
              <div
                onClick={() => {
                  setExpandedBench(isExpanded ? null : bench.id);
                  onSelect && onSelect(bench.id, bench.label);
                }}
                onMouseEnter={() => setHoveredId(bench.id)}
                onMouseLeave={() => setHoveredId(null)}
                style={{
                  border: `1.5px solid ${issue ? "#dc2626" : selected ? "#7c3aed" : hovered ? "#7c3aed" : "#e4e4e7"}`,
                  borderRadius: 10,
                  padding: "12px 14px",
                  background: issue ? "#fef2f2" : selected ? "#f5f3ff" : hovered ? "#f9f9ff" : "#fff",
                  cursor: "pointer",
                  transition: "all .15s",
                  position: "relative"
                }}
              >
                <div style={{ fontSize: 12, fontWeight: 700, color: issue ? "#dc2626" : selected ? "#7c3aed" : "#09090b", marginBottom: 8 }}>
                  {bench.label}
                  {issue && (
                    <span style={{ marginLeft: 6, fontSize: 10, background: "#fef2f2", color: "#dc2626", border: "1px solid #dc2626", borderRadius: 99, padding: "1px 6px" }}>Issue</span>
                  )}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {bench.equipment.map(eq => (
                    <span key={eq} style={{ fontSize: 10, background: "#f4f4f5", color: "#71717a", padding: "2px 7px", borderRadius: 99 }}>{eq}</span>
                  ))}
                </div>
              </div>

              {/* Equipment selector */}
              {isExpanded && (
                <div style={{ marginTop: 6, border: "1.5px solid #7c3aed", borderRadius: 8, padding: "10px 12px", background: "#f5f3ff" }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#7c3aed", marginBottom: 8, textTransform: "uppercase", letterSpacing: ".06em" }}>Select Equipment</div>
                  <select
                    value={selectedItem || ""}
                    onChange={e => onItemSelect && onItemSelect(e.target.value)}
                    style={{ width: "100%", padding: "7px 10px", border: "1.5px solid #c4b5fd", borderRadius: 6, fontSize: 12, color: "#4c1d95", background: "#fff", outline: "none", cursor: "pointer" }}
                  >
                    <option value="">Select equipment...</option>
                    {bench.equipment.map(eq => (
                      <option key={eq} value={eq}>{eq}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div style={{ display: "flex", gap: 16, marginTop: 16, fontSize: 11, color: "#71717a", justifyContent: "flex-end" }}>
        <span>⬜ Available</span>
        <span style={{ color: "#7c3aed" }}>🟪 Selected</span>
        <span style={{ color: "#dc2626" }}>🟥 Has Issue</span>
      </div>
    </div>
  );
}
