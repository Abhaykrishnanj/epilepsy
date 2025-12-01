import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { Activity, Brain, Loader2, PauseCircle, PlayCircle, ShieldCheck } from "lucide-react";
import GlassPanel from "../components/ui/GlassPanel";
import SectionHeader from "../components/ui/SectionHeader";
import { statusUpdates } from "../utils/mockData";

const stages = ["Upload", "Preprocessing", "AI Analysis", "Segmentation", "Validation"];

function ProcessingPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const fileName = location.state?.fileName || "patient_001_T1.nii.gz";
  const [stageIndex, setStageIndex] = useState(0);
  const [eta, setEta] = useState(48);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return undefined;
    const interval = setInterval(() => {
      setStageIndex((prev) => (prev < stages.length - 1 ? prev + 1 : prev));
      setEta((prev) => Math.max(prev - 6, 4));
    }, 1800);
    return () => clearInterval(interval);
  }, [paused]);

  useEffect(() => {
    if (stageIndex === stages.length - 1 && eta <= 4) {
      const timer = setTimeout(() => navigate("/results", { state: { fileName } }), 1800);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [stageIndex, eta, navigate, fileName]);

  const currentStatus = useMemo(() => statusUpdates[stageIndex % statusUpdates.length], [stageIndex]);

  return (
    <div className="page processing-page">
      <GlassPanel>
        <SectionHeader
          title="Processing MRI scan"
          subtitle="Animated brain simulation, multi-stage progress, real-time logs"
          action={
            <button className="theme-toggle" type="button" onClick={() => setPaused((prev) => !prev)}>
              {paused ? <PlayCircle size={16} /> : <PauseCircle size={16} />}
              {paused ? "Resume" : "Pause"}
            </button>
          }
        />
        <p style={{ marginTop: 0, color: "var(--color-subtle)" }}>
          File: <strong>{fileName}</strong> • ETA {eta}s • Auto redirect to report once validated.
        </p>
        <div className="hero-brain" style={{ marginTop: 24 }}>
          <motion.div
            className="brain-orb"
            animate={{ rotate: [0, 6, -4, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <Brain size={140} color="#fff" style={{ position: "absolute", inset: "calc(50% - 70px)" }} />
          </motion.div>
          <div>
            <h3 style={{ marginTop: 0 }}>Workflow overview</h3>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {stages.map((stage, index) => (
                <li key={stage} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
                  <div
                    className="pill"
                    style={{
                      background: index <= stageIndex ? "rgba(0,217,255,0.2)" : "rgba(255,255,255,0.08)",
                      color: index <= stageIndex ? "var(--color-accent)" : "var(--color-subtle)",
                    }}
                  >
                    {index <= stageIndex ? "●" : "○"}
                  </div>
                  <div>
                    <p style={{ margin: 0, fontWeight: 600 }}>{stage}</p>
                    {index === stageIndex && (
                      <p style={{ margin: 0, color: "var(--color-subtle)", fontSize: "0.85rem" }}>{currentStatus.label}</p>
                    )}
                  </div>
                  {index <= stageIndex && <Loader2 size={18} className="spin" />}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </GlassPanel>

      <div className="grid-3" style={{ marginTop: 32 }}>
        <GlassPanel>
          <SectionHeader title="Live status" subtitle="Simulated log stream" />
          <div className="status-feed">
            {statusUpdates.map((update, index) => (
              <div key={update.label} className="status-card">
                <div>
                  <p style={{ margin: 0 }}>{update.label}</p>
                  <p style={{ margin: 0, color: "var(--color-subtle)", fontSize: "0.8rem" }}>{update.duration}</p>
                </div>
                {index <= stageIndex ? <ShieldCheck size={20} color="var(--color-success)" /> : <Activity size={18} />}
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel>
          <SectionHeader title="Timeline" subtitle="Transparent audit trail" />
          <ol className="timeline">
            <li className="timeline-item">
              <p style={{ margin: 0, fontWeight: 600 }}>Secure upload initiated</p>
              <p style={{ margin: "4px 0 0", color: "var(--color-subtle)" }}>AES-256 encryption confirmed</p>
            </li>
            <li className="timeline-item">
              <p style={{ margin: 0, fontWeight: 600 }}>Voxel normalization</p>
              <p style={{ margin: "4px 0 0", color: "var(--color-subtle)" }}>Resampled to 1mm isotropic grid</p>
            </li>
            <li className="timeline-item">
              <p style={{ margin: 0, fontWeight: 600 }}>AI analysis</p>
              <p style={{ margin: "4px 0 0", color: "var(--color-subtle)" }}>CNN+Transformer ensemble</p>
            </li>
          </ol>
        </GlassPanel>

        <GlassPanel>
          <SectionHeader title="Controls" subtitle="Human-in-the-loop" />
          <div className="feature-grid">
            <button className="theme-toggle" onClick={() => navigate("/upload")}>
              Cancel analysis
            </button>
            <button className="theme-toggle" onClick={() => toast("Notified specialists", { icon: "📡" })}>
              Notify care team
            </button>
            <button className="theme-toggle" onClick={() => toast("Switching model version", { icon: "🧠" })}>
              Change model
            </button>
          </div>
        </GlassPanel>
      </div>
    </div>
  );
}

export default ProcessingPage;
