import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Home, ChevronRight } from "lucide-react";

const labelMap = {
  "/": "Home",
  "/upload": "Upload",
  "/processing": "Processing",
  "/results": "Results",
  "/history": "History",
  "/comparison": "Comparison",
  "/settings": "Settings",
  "/help": "Help",
};

function Breadcrumbs() {
  const location = useLocation();
  const segments = location.pathname.split("/").filter(Boolean);
  const crumbs = segments.map((segment, index) => {
    const path = `/${segments.slice(0, index + 1).join("/")}`;
    return { label: labelMap[path] || segment, path };
  });

  return (
    <div className="breadcrumbs" role="navigation" aria-label="Breadcrumb">
      <Link to="/" aria-label="Home">
        <Home size={16} />
      </Link>
      {crumbs.map((crumb) => (
        <span key={crumb.path}>
          <ChevronRight size={14} aria-hidden="true" />
          {crumb.label}
        </span>
      ))}
    </div>
  );
}

export default Breadcrumbs;

