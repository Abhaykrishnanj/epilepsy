import React, { useMemo, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ResponsiveContainer,
  RadialBarChart,
  RadialBar,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area,
} from "recharts";
import toast from "react-hot-toast";
import { ArrowRightCircle, FileDown, FileText, Share2, Shield, Sparkles, Stethoscope } from "lucide-react";
import GlassPanel from "../components/ui/GlassPanel";
import SectionHeader from "../components/ui/SectionHeader";
import { comparisonCases, metricHistory } from "../utils/mockData";

const metrics = {
  dice: 0.86,
  iou: 0.74,
  precision: 0.9,
  recall: 0.81,
  hd95: 2.4,
};

const radialData = [{ name: "Dice", value: metrics.dice * 100 }];
const iouGauge = [{ name: "IoU", value: metrics.iou * 100 }];
const precisionRecall = [
  { name: "Precision", value: metrics.precision * 100 },
  { name: "Recall", value: metrics.recall * 100 },
];

const summary = {
  confidence: 0.88,
  risk: "Medium",
  interpretation: "AI suggests focal cortical dysplasia in the right temporal lobe; correlate with EEG for surgical candidacy.",
};

const insights = [
  {
    title: "What this means",
    detail: "Lesion probability exceeds 80% in Brodmann areas 20-21 with consistent hyperintensity on T1/T2 fusion.",
  },
  {
    title: "Recommended next steps",
    detail: "Plan stereotactic EEG to validate EZ boundaries; consider 3D printing overlay for surgical planning.",
  },
  {
    title: "Similar cases",
    detail: "4 anonymized patients with matching MRI signatures achieved seizure freedom post resection.",
  },
];

function ResultsPage() {
  const location = useLocation();
  const fileName = location.state?.fileName || "patient_001_T1.nii.gz";
  const [viewerState, setViewerState] = useState({
    axial: 48,
    coronal: 32,
    sagittal: 28,
    overlay: "blend",
    zoom: 1,
  });

  const f1Score = useMemo(() => (2 * metrics.precision * metrics.recall) / (metrics.precision + metrics.recall), []);

  return (
    <div className="page results-page">
      <GlassPanel>
        <SectionHeader
          title="Executive summary"
          subtitle="Medical-grade report with risk articulation and plain-language context"
          action={
            <div style={{ display: "flex", gap: 12 }}>
              <button className="btn-primary" onClick={() => toast.success("Report exported (mock)")}>
                <FileText size={16} />
                Download PDF
              </button>
              <button className="theme-toggle" onClick={() => toast("Shared with care team", { icon: "🔗" })}>
                <Share2 size={16} />
                Share
              </button>
            </div>
          }
        />
        <div className="grid-3">
          <div className="quick-card" style={{ flexDirection: "column", alignItems: "flex-start" }}>
            <p style={{ margin: 0, color: "var(--color-subtle)" }}>Confidence score</p>
            <h2 style={{ margin: "8px 0", fontSize: "3rem", color: "var(--color-accent)" }}>{(summary.confidence * 100).toFixed(1)}%</h2>
            <span className={`pill ${summary.risk === "High" ? "danger" : summary.risk === "Medium" ? "warning" : "success"}`}>{summary.risk} risk</span>
          </div>
          <div className="quick-card" style={{ flexDirection: "column", alignItems: "flex-start" }}>
            <p style={{ margin: 0, color: "var(--color-subtle)", fontSize: "0.9rem" }}>AI interpretation</p>
            <p style={{ margin: "6px 0 0" }}>{summary.interpretation}</p>
          </div>
          <div className="quick-card" style={{ flexDirection: "column", alignItems: "flex-start" }}>
            <p style={{ margin: 0, color: "var(--color-subtle)" }}>File analyzed</p>
            <p style={{ margin: "6px 0", fontFamily: "var(--font-mono)" }}>{fileName}</p>
            <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--color-subtle)" }}>Turnaround: 13m 42s • Model v4.2</p>
          </div>
        </div>
      </GlassPanel>

      <div className="grid-3" style={{ marginTop: 32 }}>
        <GlassPanel>
          <SectionHeader title="Dice score" subtitle="Radial progress with baseline comparison" />
          <div className="radial-chart-wrapper">
            <ResponsiveContainer>
              <RadialBarChart data={radialData} startAngle={90} endAngle={-270} innerRadius="60%" outerRadius="100%">
                <RadialBar dataKey="value" cornerRadius={24} fill="#00d9ff" />
                <Tooltip contentStyle={{ background: "var(--color-surface)", border: "none" }} />
              </RadialBarChart>
            </ResponsiveContainer>
            <p style={{ textAlign: "center", marginTop: 12 }}>Benchmark: 78%</p>
          </div>
        </GlassPanel>

        <GlassPanel>
          <SectionHeader title="IoU gauge" subtitle="Semi-circular indicator" />
          <div className="radial-chart-wrapper">
            <ResponsiveContainer>
              <RadialBarChart data={iouGauge} startAngle={180} endAngle={0} innerRadius="70%" outerRadius="90%">
                <RadialBar dataKey="value" fill="#10b981" cornerRadius={20} />
                <Tooltip />
              </RadialBarChart>
            </ResponsiveContainer>
            <p style={{ textAlign: "center" }}>IoU {(metrics.iou * 100).toFixed(1)}%</p>
          </div>
        </GlassPanel>

        <GlassPanel>
          <SectionHeader title="Precision vs recall" subtitle={`F1 score ${f1Score.toFixed(2)}`} />
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={precisionRecall}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <XAxis dataKey="name" stroke="var(--color-subtle)" />
              <YAxis domain={[0, 100]} stroke="var(--color-subtle)" />
              <Tooltip />
              <Bar dataKey="value" fill="#0a4d68" radius={[12, 12, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </GlassPanel>
      </div>

      <GlassPanel style={{ marginTop: 32 }}>
        <SectionHeader title="3D MRI viewer" subtitle="Axial, coronal, sagittal with overlay toggles" />
        <div className="grid-3">
          {["axial", "coronal", "sagittal"].map((plane) => (
            <div key={plane} className="mri-panel">
              <div className="placeholder" style={{ position: "relative", zIndex: 1 }}>
                <p style={{ margin: 0, fontWeight: 600, textTransform: "capitalize" }}>{plane} view</p>
                <p style={{ margin: "4px 0", color: "var(--color-subtle)", fontSize: "0.85rem" }}>Slice {viewerState[plane]}</p>
                <input
                  type="range"
                  min="0"
                  max="90"
                  value={viewerState[plane]}
                  onChange={(event) => setViewerState((prev) => ({ ...prev, [plane]: Number(event.target.value) }))}
                  style={{ width: "100%", marginTop: 16 }}
                  aria-label={`${plane} slice navigator`}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mri-controls">
          {["original", "segmentation", "blend"].map((mode) => (
            <button
              key={mode}
              className={`theme-toggle${viewerState.overlay === mode ? " active" : ""}`}
              onClick={() => setViewerState((prev) => ({ ...prev, overlay: mode }))}
            >
              {mode}
            </button>
          ))}
          <button className="theme-toggle" onClick={() => setViewerState((prev) => ({ ...prev, zoom: Math.min(prev.zoom + 0.2, 2) }))}>
            Zoom +
          </button>
          <button className="theme-toggle" onClick={() => setViewerState((prev) => ({ ...prev, zoom: Math.max(prev.zoom - 0.2, 1) }))}>
            Zoom -
          </button>
        </div>
      </GlassPanel>

      <div className="grid-3" style={{ marginTop: 32 }}>
        <GlassPanel>
          <SectionHeader title="Probability heatmap" subtitle="Lesion likelihood" />
          <div className="heatmap" />
          <div className="heatmap-legend">
            <span>0%</span>
            <div className="legend-swatch" />
            <span>100%</span>
          </div>
        </GlassPanel>

        <GlassPanel className="table-card">
          <SectionHeader title="Detailed metrics" subtitle="Historical context" />
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th>Value</th>
                <th>Baseline</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Dice</td>
                <td>0.86</td>
                <td>0.78</td>
              </tr>
              <tr>
                <td>IoU</td>
                <td>0.74</td>
                <td>0.65</td>
              </tr>
              <tr>
                <td>HD95 (mm)</td>
                <td>{metrics.hd95}</td>
                <td>4.1</td>
              </tr>
            </tbody>
          </table>
          <ResponsiveContainer width="100%" height={150}>
            <AreaChart data={metricHistory}>
              <defs>
                <linearGradient id="colorDice" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00d9ff" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#00d9ff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="scan" stroke="var(--color-subtle)" />
              <YAxis domain={[0.6, 0.9]} stroke="var(--color-subtle)" />
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.08)" />
              <Tooltip />
              <Area type="monotone" dataKey="dice" stroke="#00d9ff" fillOpacity={1} fill="url(#colorDice)" />
            </AreaChart>
          </ResponsiveContainer>
        </GlassPanel>

        <GlassPanel>
          <SectionHeader title="AI insights" subtitle="Plain-English interpretation" />
          <div className="accordion">
            {insights.map((item) => (
              <div key={item.title} className="accordion-item">
                <div className="accordion-header">
                  <span>{item.title}</span>
                  <Sparkles size={16} />
                </div>
                <div className="accordion-content">{item.detail}</div>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>

      <GlassPanel style={{ marginTop: 32 }}>
        <SectionHeader title="Action center" subtitle="Close the loop fast" />
        <div className="feature-grid">
          <button className="btn-primary" onClick={() => toast.success("PDF queued")}>
            <FileDown size={16} />
            Download comprehensive PDF
          </button>
          <button className="btn-primary" onClick={() => toast("Secure link generated", { icon: "🔗" })}>
            <Share2 size={16} />
            Share with physician
          </button>
          <button className="btn-primary" onClick={() => toast("Follow-up scheduled", { icon: "🗓️" })}>
            <Stethoscope size={16} />
            Schedule follow-up
          </button>
          <button className="btn-primary" onClick={() => toast("Launching new analysis", { icon: "🧠" })}>
            <ArrowRightCircle size={16} />
            Run new analysis
          </button>
          <button className="btn-primary" onClick={() => toast("Saved to patient record", { icon: "💾" })}>
            <Shield size={16} />
            Save to patient record
          </button>
        </div>
      </GlassPanel>

      <GlassPanel style={{ marginTop: 32 }}>
        <SectionHeader title="Comparison mode" subtitle="Contextualize cohort trends" />
        <div className="feature-grid">
          {comparisonCases.map((caseItem) => (
            <div key={caseItem.id} className="quick-card" style={{ cursor: "default" }}>
              <div>
                <p style={{ margin: 0, fontWeight: 600 }}>{caseItem.id}</p>
                <p style={{ margin: "4px 0", color: "var(--color-subtle)", fontSize: "0.85rem" }}>
                  Confidence {(caseItem.confidence * 100).toFixed(0)}% • {caseItem.duration}
                </p>
                <p style={{ margin: 0, fontSize: "0.8rem" }}>{caseItem.neurologist}</p>
              </div>
              <span className={`pill ${caseItem.risk === "High" ? "danger" : caseItem.risk === "Medium" ? "warning" : "success"}`}>{caseItem.risk}</span>
            </div>
          ))}
        </div>
      </GlassPanel>

      <p style={{ marginTop: 24 }}>
        <Link to="/comparison">Open full comparison workspace →</Link>
      </p>
    </div>
  );
}

export default ResultsPage;

