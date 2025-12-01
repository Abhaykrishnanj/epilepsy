export const statCounters = [
  { label: "Total scans analyzed", value: 1254, suffix: "+", trend: "+18% MoM", color: "var(--color-accent)" },
  { label: "Average AI accuracy", value: 92.3, suffix: "%", trend: "+2.3% QoQ", color: "var(--color-success)" },
  { label: "Turnaround time", value: 14, suffix: "m", trend: "-4m vs baseline", color: "var(--color-warning)" },
  { label: "Clinical rollouts", value: 18, suffix: " centers", trend: "New: 2 sites", color: "var(--color-primary)" },
];

export const featureHighlights = [
  {
    title: "AI-assisted segmentation",
    description: "Hybrid CNN + transformer stack trained on 6k seizure onset MRIs.",
    icon: "layers",
  },
  {
    title: "Regulatory readiness",
    description: "HIPAA, GDPR, SOC2 controls mapped to each workflow stage.",
    icon: "shield",
  },
  {
    title: "Collaboration hub",
    description: "Tag neurologists, annotate slices, and share encrypted findings instantly.",
    icon: "users",
  },
];

export const quickActions = [
  { title: "Schedule follow-up", description: "Book neurology consult", icon: "calendar" },
  { title: "Download sample case", description: "See annotated report", icon: "download" },
  { title: "Invite collaborator", description: "Add radiologist", icon: "userPlus" },
];

export const recentActivity = [
  { title: "Scan uploaded", detail: "patient_001_T1.nii.gz", timestamp: "2m ago", status: "success" },
  { title: "Analysis completed", detail: "scan_2024_11_15.nii", timestamp: "12m ago", status: "warning" },
  { title: "Report shared", detail: "Dr. Sarah Chen → Cardiology", timestamp: "30m ago", status: "success" },
  { title: "Model updated", detail: "v4.2 inference graph", timestamp: "Today 09:25", status: "info" },
];

export const compatibility = [
  { label: ".nii / .nii.gz", status: "supported" },
  { label: ".dcm (zip)", status: "beta" },
  { label: ".mha", status: "roadmap" },
];

export const statusUpdates = [
  { label: "Normalizing voxel intensities...", duration: "2s" },
  { label: "Running CNN inference...", duration: "8s" },
  { label: "Generating heatmaps...", duration: "4s" },
  { label: "Validating segmentation boundaries...", duration: "3s" },
];

export const metricHistory = [
  { scan: "Jan", dice: 0.74, iou: 0.61 },
  { scan: "Feb", dice: 0.76, iou: 0.63 },
  { scan: "Mar", dice: 0.78, iou: 0.66 },
  { scan: "Apr", dice: 0.8, iou: 0.68 },
  { scan: "May", dice: 0.82, iou: 0.7 },
];

export const comparisonCases = [
  {
    id: "patient_001_T1.nii.gz",
    confidence: 0.82,
    risk: "Medium",
    duration: "14m",
    neurologist: "Dr. Sarah Chen",
  },
  {
    id: "scan_2024_11_15.nii",
    confidence: 0.9,
    risk: "Low",
    duration: "11m",
    neurologist: "Dr. Michael Rodriguez",
  },
];

export const userProfiles = [
  { name: "Dr. Sarah Chen", role: "Lead Neurologist" },
  { name: "Dr. Michael Rodriguez", role: "Epileptologist" },
];

export const mockMRIControls = {
  slices: { axial: 42, coronal: 28, sagittal: 31 },
  overlays: ["Original", "Segmentation", "Blend"],
};

