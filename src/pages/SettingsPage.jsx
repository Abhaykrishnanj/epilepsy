import React from "react";
import GlassPanel from "../components/ui/GlassPanel";
import SectionHeader from "../components/ui/SectionHeader";

function SettingsPage() {
  return (
    <div className="page settings-page">
      <GlassPanel>
        <SectionHeader title="Settings" subtitle="Theme, notifications, data export" />
        <div className="feature-grid">
          <div className="quick-card" style={{ cursor: "default" }}>
            <div>
              <p style={{ margin: 0, fontWeight: 600 }}>Theme</p>
              <p style={{ margin: "4px 0", color: "var(--color-subtle)" }}>Toggle light/dark in header</p>
            </div>
          </div>
          <div className="quick-card" style={{ cursor: "default" }}>
            <div>
              <p style={{ margin: 0, fontWeight: 600 }}>Notifications</p>
              <p style={{ margin: "4px 0", color: "var(--color-subtle)" }}>Toast + email alerts (placeholder)</p>
            </div>
          </div>
          <div className="quick-card" style={{ cursor: "default" }}>
            <div>
              <p style={{ margin: 0, fontWeight: 600 }}>Data export</p>
              <p style={{ margin: "4px 0", color: "var(--color-subtle)" }}>CSV / JSON export coming soon</p>
            </div>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}

export default SettingsPage;

