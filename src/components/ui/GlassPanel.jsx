import React from "react";
import clsx from "clsx";

function GlassPanel({ as: Component = "section", className, children, ...rest }) {
  return (
    <Component className={clsx("glass-panel", className)} {...rest}>
      {children}
    </Component>
  );
}

export default GlassPanel;

