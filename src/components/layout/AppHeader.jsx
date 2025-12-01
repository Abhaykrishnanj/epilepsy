import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Bell, Moon, ShieldCheck, Sun, UploadCloud, Settings as SettingsIcon } from "lucide-react";
import { motion } from "framer-motion";
import { useTheme } from "../../context/ThemeContext";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Upload", path: "/upload" },
  { label: "Processing", path: "/processing" },
  { label: "Results", path: "/results" },
  { label: "History", path: "/history" },
];

function AppHeader() {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <header className="app-header" role="banner">
      <div className="app-brand">
        <div className="logo-mark" aria-hidden="true">
          EZ
        </div>
        <div>
          <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--color-subtle)", letterSpacing: "0.08em" }}>NeuroSight Labs</p>
          <h1 style={{ margin: "2px 0 0", fontFamily: "var(--font-heading)", fontSize: "1.45rem" }}>Epileptogenic Zone Studio</h1>
        </div>
      </div>

      <nav className="app-nav" aria-label="Primary navigation">
        {navItems.map((item) => (
          <NavLink key={item.path} to={item.path} className={({ isActive }) => (isActive ? "active" : undefined)}>
            {item.label}
          </NavLink>
        ))}
        <motion.button
          className="btn-primary"
          type="button"
          onClick={() => navigate("/upload")}
          whileTap={{ scale: 0.97 }}
          aria-label="Start new analysis"
        >
          <UploadCloud size={16} />
          New Analysis
        </motion.button>
      </nav>

      <div className="header-actions">
        <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          <span>{theme === "dark" ? "Light" : "Dark"} mode</span>
        </button>
        <button className="theme-toggle" onClick={() => navigate("/settings")} aria-label="Open settings">
          <SettingsIcon size={16} />
          Preferences
        </button>
        <ShieldCheck size={32} color="#00d9ff" aria-label="HIPAA compliant" />
        <button className="theme-toggle" aria-label="Notifications" style={{ padding: "8px 12px" }}>
          <Bell size={18} />
        </button>
        <div className="user-avatar" aria-label="User profile menu">
          SC
        </div>
      </div>
    </header>
  );
}

export default AppHeader;

