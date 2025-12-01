import React from "react";
import GlassPanel from "../components/ui/GlassPanel";
import SectionHeader from "../components/ui/SectionHeader";

function HelpPage() {
  return (
    <div className="page help-page">
      <GlassPanel>
        <SectionHeader title="Help & documentation" subtitle="Inline guidance + video tutorials (placeholders)" />
        <div className="feature-grid">
          <div className="quick-card">
            <div>
              <p style={{ margin: 0, fontWeight: 600 }}>Onboarding tour</p>
              <p style={{ margin: "4px 0", color: "var(--color-subtle)" }}>React Joyride guides the workflow</p>
            </div>
          </div>
          <div className="quick-card">
            <div>
              <p style={{ margin: 0, fontWeight: 600 }}>Metric glossary</p>
              <p style={{ margin: "4px 0", color: "var(--color-subtle)" }}>Explain Dice, IoU, HD95 in accessible language</p>
            </div>
          </div>
          <div className="quick-card">
            <div>
              <p style={{ margin: 0, fontWeight: 600 }}>Video tutorials</p>
              <p style={{ margin: "4px 0", color: "var(--color-subtle)" }}>Placeholder thumbnails for coming-soon content</p>
            </div>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}

export default HelpPage;

