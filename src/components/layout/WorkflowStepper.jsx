import React from "react";
import clsx from "clsx";
import { BrainCircuit, FileUp, LineChart, Scan, ShieldCheck } from "lucide-react";

const steps = [
  { label: "Upload", path: "/upload", icon: FileUp },
  { label: "Processing", path: "/processing", icon: BrainCircuit },
  { label: "Results", path: "/results", icon: LineChart },
  { label: "Comparison", path: "/comparison", icon: Scan },
  { label: "Archive", path: "/history", icon: ShieldCheck },
];

const routeOrder = ["/", "/upload", "/processing", "/results", "/comparison", "/history"];

function WorkflowStepper({ currentPath }) {
  const currentIndex = Math.max(0, routeOrder.indexOf(currentPath));

  return (
    <div className="workflow-stepper" role="list" aria-label="Workflow steps">
      {steps.map((step, index) => {
        const Icon = step.icon;
        return (
          <div
            key={step.label}
            className={clsx("workflow-step", {
              active: index <= currentIndex,
            })}
            role="listitem"
          >
            <Icon size={18} />
            <span>{step.label}</span>
          </div>
        );
      })}
    </div>
  );
}

export default WorkflowStepper;

