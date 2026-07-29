import { useState } from "react";

const EXPERIMENTS = [
  {
    id: "EXP1",
    name: "Ultrasonic Interferometer",
    instruments: ["Ultrasonic Interferometer", "Signal Generator", "CRO", "Measuring Screw"]
  },
  {
    id: "EXP2",
    name: "Diffraction Grating",
    instruments: ["Diffraction Grating", "Spectrometer", "Mercury Lamp", "Reading Lens"]
  },
  {
    id: "EXP3",
    name: "Law of Malus",
    instruments: ["Polarizer", "Analyzer", "Light Source", "Photocell", "Galvanometer"]
  },
  {
    id: "EXP4",
    name: "LASER Beam FWHM",
    instruments: ["LASER Source", "Optical Bench", "Screen", "Measuring Scale", "Knife Edge"]
  },
  {
    id: "EXP5",
    name: "Band Gap Energy",
    instruments: ["Semiconductor Kit", "Thermometer", "Voltmeter", "Power Supply", "Graph Paper"]
  },
  {
    id: "EXP6",
    name: "Hall Coefficient",
    instruments: ["Hall Effect Setup", "Gaussmeter", "Power Supply", "Voltmeter", "Ammeter"]
  },
  {
    id: "EXP7",
    name: "Solar Cell",
    instruments: ["Solar Cell Panel", "Lux Meter", "Ammeter", "Voltmeter", "Resistance Box"]
  },
  {
    id: "EXP8",
    name: "Basic Sound Notes",
    instruments: ["Tuning Forks", "Resonance Box", "Rubber Mallet", "Frequency Meter"]
  },
  {
    id: "EXP9",
    name: "Study of Resonance",
    instruments: ["Resonance Tube", "Tuning Fork", "Water Tank", "Meter Scale"]
  },
  {
    id: "EXP10",
    name: "Sound Level Meter",
    instruments: ["Sound Level Meter", "Speaker", "Signal Generator", "Amplifier"]
  },
  {
    id: "EXP11",
    name: "Ultrasonic Distance Meter",
    instruments: ["Ultrasonic Sensor", "Arduino Board", "Display Unit", "Power Supply"]
  },
];

export default function PhysicsMap({ issues = [], onSelect, selectedId, selectedInstrument, onInstrumentSelect }) {
  const [hoveredId, setHoveredId] = useState(null);
  const [expandedId, setExpandedId] = useState(null);

  const hasIssue = (id) => issues.some(i => 
    (i.labItem === id || i.component === id || 
     EXPERIMENTS.find(e => e.id === id)?.instruments.includes(i.component))
    && i.status === "open"
  );

  const handleCardClick = (exp) => {
    setExpandedId(expandedId === exp.id ? null : exp.id);
    if (onSelect) onSelect(exp.id, exp.name);
  };

  return (
    <div style={{ fontFamily: "var(--font, sans-serif)", userSelect: "none" }}>

      {/* Instructor Area */}
      <div style={{ textAlign: "center", background: "#f4f4f5", border: "1px solid #e4e4e7", borderRadius: 8, padding: "8px", marginBottom: 20, fontSize: 12, color: "#71717a", fontWeight: 600, letterSpacing: ".05em" }}>
        INSTRUCTOR DESK
      </div>

      {/* Experiments Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
        {EXPERIMENTS.map(exp => {
          const issue = hasIssue(exp.id);
          const selected = selectedId === exp.id;
          const hovered = hoveredId === exp.id;
          const isExpanded = expandedId === exp.id;

          return (
            <div key={exp.id}>
              <div
                onClick={() => handleCardClick(exp)}
                onMouseEnter={() => setHoveredId(exp.id)}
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
                {/* Issue dot */}
                {issue && (
                  <span style={{ position: "absolute", top: 8, right: 8, width: 8, height: 8, background: "#dc2626", borderRadius: "50%", border: "1.5px solid white" }} />
                )}

                {/* Experiment name */}
                <div style={{ fontSize: 12, fontWeight: 600, color: issue ? "#dc2626" : selected ? "#7c3aed" : "#09090b", lineHeight: 1.4, marginBottom: 6 }}>
                  {exp.name}
                </div>

                <div style={{ fontSize: 10, color: "#71717a" }}>
                  {exp.instruments.length} instruments · click to select
                </div>
              </div>

              {/* Instrument dropdown — shows when expanded */}
              {isExpanded && (
                <div style={{ marginTop: 6, border: "1.5px solid #7c3aed", borderRadius: 8, padding: "10px 12px", background: "#f5f3ff" }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#7c3aed", marginBottom: 8, textTransform: "uppercase", letterSpacing: ".06em" }}>Select Instrument</div>
                  <select
                    value={selectedInstrument || ""}
                    onChange={e => onInstrumentSelect && onInstrumentSelect(e.target.value)}
                    style={{ width: "100%", padding: "7px 10px", border: "1.5px solid #c4b5fd", borderRadius: 6, fontSize: 12, color: "#4c1d95", background: "#fff", outline: "none", cursor: "pointer" }}
                  >
                    <option value="">Select instrument...</option>
                    {exp.instruments.map(inst => (
                      <option key={inst} value={inst}>{inst}</option>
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
