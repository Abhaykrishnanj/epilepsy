import React from "react";
import { Info } from "lucide-react";

function SectionHeader({ title, subtitle, action }) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {subtitle && (
          <p style={{ margin: "4px 0 0", color: "var(--color-subtle)", fontSize: "0.95rem" }}>
            <Info size={14} style={{ marginRight: 6 }} aria-hidden="true" />
            {subtitle}
          </p>
        )}
      </div>
      {action}
    </div>
  );
}

export default SectionHeader;

