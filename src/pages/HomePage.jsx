import React from "react";
import { Link } from "react-router-dom";
import CountUp from "react-countup";
import { motion } from "framer-motion";
import { Activity, ArrowRight, Brain, Calendar, Download, Lock, Shield, UserPlus } from "lucide-react";
import GlassPanel from "../components/ui/GlassPanel";
import SectionHeader from "../components/ui/SectionHeader";
import { featureHighlights, quickActions, recentActivity, statCounters } from "../utils/mockData";

const iconMap = {
  calendar: Calendar,
  download: Download,
  userPlus: UserPlus,
};

function HomePage() {
  return (
    <div className="page home-page">
      <GlassPanel className="hero-brain">
        <div>
          <p className="pill" style={{ width: "fit-content", marginBottom: 12 }}>
            <Shield size={14} /> HIPAA-compliant AI workspace
          </p>
          <h2 style={{ fontSize: "2.5rem", margin: "0 0 12px", fontFamily: "var(--font-heading)" }}>
            Precision mapping for epileptogenic zones in minutes.
          </h2>
          <p style={{ color: "var(--color-subtle)", maxWidth: 460 }}>
            Deliver neural insights clinicians trust with glassmorphic clarity, micro-interactions, and cinematic MRI storytelling—built for conference-worthy demos.
          </p>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginTop: 24 }}>
            <Link className="btn-primary" to="/upload">
              Begin workflow
              <ArrowRight size={16} />
            </Link>
            <button className="theme-toggle" style={{ padding: "12px 18px" }}>
              <Lock size={16} />
              Audit trail enabled
            </button>
          </div>
          <div style={{ marginTop: 32 }}>
            <p style={{ color: "var(--color-subtle)", marginBottom: 4 }}>Trusted by</p>
            <div style={{ display: "flex", gap: 16, fontWeight: 600 }}>
              <span>Neurology AI Summit</span>
              <span>Mayo Neuro Lab</span>
              <span>Stanford MedX</span>
            </div>
          </div>
        </div>
        <motion.div
          className="brain-orb"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
        >
          <Brain size={120} color="#fff" style={{ position: "absolute", inset: "calc(50% - 60px)" }} />
        </motion.div>
      </GlassPanel>

      <GlassPanel style={{ marginTop: 32 }}>
        <SectionHeader title="Impact metrics" subtitle="Live telemetry from anonymized cohorts" />
        <div className="stat-grid">
          {statCounters.map((stat) => (
            <motion.div key={stat.label} className="quick-card" whileHover={{ y: -4 }}>
              <div style={{ flex: 1 }}>
                <p style={{ margin: 0, color: "var(--color-subtle)", fontSize: "0.9rem" }}>{stat.label}</p>
                <p style={{ margin: "8px 0 0", fontSize: "2.1rem", fontFamily: "var(--font-heading)", color: stat.color }}>
                  <CountUp end={stat.value} duration={1.4} decimals={stat.suffix.includes("%") ? 1 : 0} />
                  {stat.suffix}
                </p>
              </div>
              <span className="pill success">{stat.trend}</span>
            </motion.div>
          ))}
        </div>
      </GlassPanel>

      <div className="grid-3" style={{ marginTop: 32 }}>
        <GlassPanel>
          <SectionHeader title="Experience pillars" subtitle="Designed for neuro AI showcases" />
          <div className="feature-grid">
            {featureHighlights.map((feature) => (
              <motion.div
                key={feature.title}
                className="quick-card"
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
              >
                <Activity size={24} color="var(--color-accent)" />
                <div>
                  <p style={{ margin: 0, fontWeight: 600 }}>{feature.title}</p>
                  <p style={{ margin: "6px 0 0", color: "var(--color-subtle)" }}>{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel>
          <SectionHeader title="Quick actions" subtitle="Micro-interactions with premium feedback" />
          <div className="feature-grid">
            {quickActions.map((action) => {
              const Icon = iconMap[action.icon];
              return (
                <motion.div
                  key={action.title}
                  className="quick-card"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Icon size={22} />
                  <div>
                    <p style={{ margin: 0, fontWeight: 600 }}>{action.title}</p>
                    <p style={{ margin: "6px 0 0", color: "var(--color-subtle)" }}>{action.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </GlassPanel>

        <GlassPanel>
          <SectionHeader title="Recent activity" subtitle="Trust-building audit trail" />
          <ul className="timeline">
            {recentActivity.map((item) => (
              <li key={item.title + item.timestamp} className="timeline-item">
                <p style={{ margin: 0, fontWeight: 600 }}>{item.title}</p>
                <p style={{ margin: "2px 0 0", color: "var(--color-subtle)" }}>{item.detail}</p>
                <p style={{ margin: "4px 0 0", fontSize: "0.85rem", color: "var(--color-subtle)" }}>{item.timestamp}</p>
              </li>
            ))}
          </ul>
        </GlassPanel>
      </div>

      <GlassPanel style={{ marginTop: 32 }}>
        <SectionHeader title="Compliance & trust" subtitle="Designed for WCAG 2.1 AA accessibility" />
        <div className="feature-grid">
          <div className="quick-card">
            <Shield size={28} />
            <div>
              <p style={{ margin: 0, fontWeight: 600 }}>HIPAA / GDPR ready</p>
              <p style={{ margin: "4px 0 0", color: "var(--color-subtle)" }}>Encryption in transit + at rest</p>
            </div>
          </div>
          <div className="quick-card">
            <Lock size={28} />
            <div>
              <p style={{ margin: 0, fontWeight: 600 }}>Audit-ready logs</p>
              <p style={{ margin: "4px 0 0", color: "var(--color-subtle)" }}>Every action captured with context</p>
            </div>
          </div>
          <div className="quick-card">
            <Activity size={28} />
            <div>
              <p style={{ margin: 0, fontWeight: 600 }}>Explainable AI</p>
              <p style={{ margin: "4px 0 0", color: "var(--color-subtle)" }}>Plain-language AI interpretations</p>
            </div>
          </div>
        </div>
      </GlassPanel>
    </div>
  );
}

export default HomePage;
