import React, { useState } from "react";
import { motion } from "framer-motion";
import GlassPanel from "../components/ui/GlassPanel";
import SectionHeader from "../components/ui/SectionHeader";
import { comparisonCases } from "../utils/mockData";

function ComparisonPage() {
  const [selectedCases] = useState(comparisonCases.slice(0, 2));

  return (
    <div className="page comparison-page">
      <GlassPanel>
        <SectionHeader title="Comparison mode" subtitle="Side-by-side review of two scans" />
        <div className="grid-3">
          {selectedCases.map((caseItem) => (
            <motion.div key={caseItem.id} className="quick-card" layout>
              <div>
                <p style={{ margin: 0, fontWeight: 600 }}>{caseItem.id}</p>
                <p style={{ margin: "4px 0", color: "var(--color-subtle)", fontSize: "0.85rem" }}>
                  Confidence {(caseItem.confidence * 100).toFixed(0)}%
                </p>
                <p style={{ margin: 0 }}>Risk: {caseItem.risk}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <p style={{ marginTop: 24, color: "var(--color-subtle)" }}>Full-featured comparison workspace coming soon.</p>
      </GlassPanel>
    </div>
  );
}

export default ComparisonPage;

