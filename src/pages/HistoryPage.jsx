import React from "react";
import { motion } from "framer-motion";
import { Calendar, Filter, Search } from "lucide-react";
import GlassPanel from "../components/ui/GlassPanel";
import SectionHeader from "../components/ui/SectionHeader";
import { comparisonCases } from "../utils/mockData";

const historyEntries = comparisonCases.concat([
  { id: "patient_045_T2.nii.gz", confidence: 0.79, risk: "Low", duration: "15m", neurologist: "Dr. Sarah Chen" },
  { id: "scan_2024_08_09.nii", confidence: 0.83, risk: "Medium", duration: "12m", neurologist: "Dr. Michael Rodriguez" },
]);

function HistoryPage() {
  return (
    <div className="page history-page">
      <GlassPanel>
        <SectionHeader
          title="Analysis history"
          subtitle="Searchable timeline of every processed scan"
          action={
            <div style={{ display: "flex", gap: 12 }}>
              <button className="theme-toggle">
                <Calendar size={16} />
                Date range
              </button>
              <button className="theme-toggle">
                <Filter size={16} />
                Filters
              </button>
            </div>
          }
        />
        <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
          <div className="theme-toggle" style={{ flex: 1 }}>
            <Search size={16} />
            <input placeholder="Search patient or file" style={{ border: "none", background: "transparent", width: "100%" }} />
          </div>
        </div>
        <div className="timeline">
          {historyEntries.map((entry) => (
            <motion.div key={entry.id} className="timeline-item" layout>
              <p style={{ margin: 0, fontWeight: 600 }}>{entry.id}</p>
              <p style={{ margin: "4px 0", color: "var(--color-subtle)", fontSize: "0.85rem" }}>
                Confidence {(entry.confidence * 100).toFixed(0)}% • {entry.duration} • {entry.neurologist}
              </p>
            </motion.div>
          ))}
        </div>
      </GlassPanel>
    </div>
  );
}

export default HistoryPage;

