import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Toaster } from "react-hot-toast";
import Joyride from "react-joyride";
import "./App.css";
import AppHeader from "./components/layout/AppHeader";
import Breadcrumbs from "./components/layout/Breadcrumbs";
import WorkflowStepper from "./components/layout/WorkflowStepper";

const HomePage = lazy(() => import("./pages/HomePage"));
const UploadPage = lazy(() => import("./pages/UploadPage"));
const ProcessingPage = lazy(() => import("./pages/ProcessingPage"));
const ResultsPage = lazy(() => import("./pages/ResultsPage"));
const HistoryPage = lazy(() => import("./pages/HistoryPage"));
const SettingsPage = lazy(() => import("./pages/SettingsPage"));
const HelpPage = lazy(() => import("./pages/HelpPage"));
const ComparisonPage = lazy(() => import("./pages/ComparisonPage"));

const joyrideSteps = [
  {
    target: ".app-header",
    content: "Navigate the EZ detection workflow, toggle dark mode, and access settings here.",
  },
  {
    target: ".workflow-stepper",
    content: "Use the workflow tracker to understand where each case is in the pipeline.",
  },
  {
    target: ".hero-brain",
    content: "Immersive 3D-inspired visualization keeps the focus on neural insights.",
  },
];

const PageTransition = ({ children }) => (
  <motion.main
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.35, ease: "easeOut" }}
  >
    {children}
  </motion.main>
);

function Shell() {
  const location = useLocation();

  return (
    <>
      <div className="app-gradient-bg" aria-hidden="true" />
      <Joyride steps={joyrideSteps} continuous showSkipButton disableScrolling locale={{ next: "Next", back: "Back", skip: "Skip tour", last: "Finish" }} />
      <Toaster position="top-right" toastOptions={{ style: { background: "var(--color-surface)", color: "var(--color-text)" } }} />
      <div className="app-shell">
        <AppHeader />
        <Breadcrumbs />
        <WorkflowStepper currentPath={location.pathname} />
        <Suspense fallback={<div className="glass-panel skeleton" style={{ minHeight: 320 }} aria-busy="true" />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route
                path="/"
                element={
                  <PageTransition>
                    <HomePage />
                  </PageTransition>
                }
              />
              <Route
                path="/upload"
                element={
                  <PageTransition>
                    <UploadPage />
                  </PageTransition>
                }
              />
              <Route
                path="/processing"
                element={
                  <PageTransition>
                    <ProcessingPage />
                  </PageTransition>
                }
              />
              <Route
                path="/results"
                element={
                  <PageTransition>
                    <ResultsPage />
                  </PageTransition>
                }
              />
              <Route
                path="/history"
                element={
                  <PageTransition>
                    <HistoryPage />
                  </PageTransition>
                }
              />
              <Route
                path="/comparison"
                element={
                  <PageTransition>
                    <ComparisonPage />
                  </PageTransition>
                }
              />
              <Route
                path="/settings"
                element={
                  <PageTransition>
                    <SettingsPage />
                  </PageTransition>
                }
              />
              <Route
                path="/help"
                element={
                  <PageTransition>
                    <HelpPage />
                  </PageTransition>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <Shell />
    </Router>
  );
}

export default App;
