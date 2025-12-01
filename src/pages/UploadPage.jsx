import React, { useCallback, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import { ArrowRight, CheckCircle, Download, FileScan, Info, ShieldCheck, Trash2 } from "lucide-react";
import GlassPanel from "../components/ui/GlassPanel";
import SectionHeader from "../components/ui/SectionHeader";
import { compatibility } from "../utils/mockData";

function UploadPage() {
  const navigate = useNavigate();
  const [fileQueue, setFileQueue] = useState([]);
  const [activeFileId, setActiveFileId] = useState(null);
  const [progress, setProgress] = useState(0);
  const analyzing = activeFileId !== null;

  const onDrop = useCallback((accepted) => {
    if (!accepted.length) return;
    const enriched = accepted.map((file) => ({
      id: `${file.name}-${Date.now()}`,
      name: file.name,
      sizeMb: (file.size / (1024 * 1024)).toFixed(2),
      type: file.type || "application/octet-stream",
      uploadedAt: new Date().toLocaleTimeString(),
      status: "queued",
    }));
    setFileQueue((prev) => [...prev, ...enriched]);
    toast.success(`${accepted.length} file${accepted.length > 1 ? "s" : ""} ready for analysis`, { className: "toast-success" });
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    multiple: true,
    accept: {
      "application/nii": [".nii", ".nii.gz"],
      "application/dicom": [".dcm", ".zip"],
    },
  });

  useEffect(() => {
    let timer;
    if (analyzing && progress < 100) {
      timer = setTimeout(() => setProgress((prev) => Math.min(prev + Math.random() * 15, 100)), 450);
    }
    if (progress >= 100 && activeFileId) {
      const file = fileQueue.find((item) => item.id === activeFileId);
      toast.success(`Analysis ready for ${file?.name}`, { className: "toast-success" });
      navigate("/processing", { state: { fileName: file?.name } });
    }
    return () => clearTimeout(timer);
  }, [analyzing, progress, activeFileId, fileQueue, navigate]);

  const startAnalysis = (id) => {
    setActiveFileId(id);
    setProgress(0);
    setFileQueue((prev) => prev.map((file) => (file.id === id ? { ...file, status: "processing" } : file)));
  };

  const removeFile = (id) => {
    setFileQueue((prev) => prev.filter((file) => file.id !== id));
    if (id === activeFileId) {
      setActiveFileId(null);
      setProgress(0);
    }
  };

  return (
    <div className="page upload-page">
      <GlassPanel>
        <SectionHeader
          title="Upload MRI data"
          subtitle="Glassmorphic drag-and-drop zone with ripple feedback, inline validation, and mock metadata"
          action={
            <Link className="btn-primary" to="/help">
              Need help?
              <Info size={16} />
            </Link>
          }
        />

        <div {...getRootProps()} className={`dropzone ${isDragActive ? "active" : ""}`} role="button" aria-label="Upload MRI files">
          <input {...getInputProps()} />
          <FileScan size={48} />
          <p style={{ marginTop: 12, fontSize: "1.1rem" }}>Drop `.nii`, `.nii.gz`, or zipped DICOM studies</p>
          <p style={{ margin: 0, color: "var(--color-subtle)" }}>Max 1.5GB per scan • Encrypted at rest + in transit</p>
        </div>

        <div style={{ marginTop: 24, display: "flex", gap: 16, flexWrap: "wrap" }}>
          <button className="theme-toggle" onClick={() => toast("Downloading sample case...", { icon: "📥" })} type="button">
            <Download size={16} />
            Sample file
          </button>
          <button className="theme-toggle" onClick={() => toast("Format checker coming soon", { icon: "🧪" })} type="button">
            <ShieldCheck size={16} />
            Validate format
          </button>
        </div>
      </GlassPanel>

      <div className="grid-3" style={{ marginTop: 32 }}>
        <GlassPanel>
          <SectionHeader title="Queue" subtitle="Batch-ready uploader" />
          {fileQueue.length === 0 ? (
            <div className="skeleton" style={{ height: 120 }} />
          ) : (
            fileQueue.map((file) => (
              <motion.div key={file.id} className="file-card" layout>
                <div>
                  <p style={{ margin: 0, fontWeight: 600 }}>{file.name}</p>
                  <p style={{ margin: "4px 0 0", color: "var(--color-subtle)", fontSize: "0.85rem" }}>
                    {file.sizeMb} MB • {file.type.includes("nii") ? "NIfTI" : "DICOM"} • {file.uploadedAt}
                  </p>
                  {activeFileId === file.id && (
                    <div className="progress-track" aria-label="Analysis progress" style={{ marginTop: 8 }}>
                      <motion.div className="progress-thumb" style={{ width: `${progress}%` }} />
                    </div>
                  )}
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {file.status === "queued" && (
                    <button className="btn-primary" style={{ padding: "10px 16px" }} onClick={() => startAnalysis(file.id)}>
                      Analyze
                      <ArrowRight size={14} />
                    </button>
                  )}
                  <button className="theme-toggle" onClick={() => removeFile(file.id)}>
                    <Trash2 size={16} />
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </GlassPanel>

        <GlassPanel>
          <SectionHeader title="Progress" subtitle="Micro-interactions + ETA" />
          {activeFileId ? (
            <>
              <p style={{ marginTop: 0 }}>
                Processing <strong>{fileQueue.find((f) => f.id === activeFileId)?.name}</strong>
              </p>
              <p style={{ color: "var(--color-subtle)" }}>Estimated time remaining: {Math.max(2, Math.round((100 - progress) / 8))}s</p>
              <div className="status-feed">
                {["Upload", "Preprocessing", "AI Analysis", "Segmentation", "Validation"].map((stage, index) => {
                  const stageProgress = progress >= (index + 1) * 20;
                  return (
                    <div key={stage} className="status-card">
                      <span>{stage}</span>
                      {stageProgress ? <CheckCircle size={18} color="var(--color-success)" /> : <span className="pill">In progress</span>}
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <p style={{ color: "var(--color-subtle)" }}>Queue a file to view stage-level progress.</p>
          )}
        </GlassPanel>

        <GlassPanel>
          <SectionHeader title="Compatibility" subtitle="At-a-glance format checker" />
          {compatibility.map((item) => (
            <div key={item.label} className="quick-card" style={{ cursor: "default" }}>
              <Info size={18} />
              <div>
                <p style={{ margin: 0, fontWeight: 600 }}>{item.label}</p>
                <p style={{ margin: "4px 0 0", color: "var(--color-subtle)", textTransform: "capitalize" }}>{item.status}</p>
              </div>
            </div>
          ))}
          <p style={{ marginTop: 16, fontSize: "0.85rem", color: "var(--color-subtle)" }}>
            Tip: Drag multiple MRIs to batch schedule processing. Touch targets are 48px for gloves-on workflows.
          </p>
        </GlassPanel>
      </div>

      <p style={{ marginTop: 24 }}>
        <Link to="/history">View upload history →</Link>
      </p>
    </div>
  );
}

export default UploadPage;
