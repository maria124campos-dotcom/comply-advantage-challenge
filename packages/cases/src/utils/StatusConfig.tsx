export const STATUS_CONFIG: Record<
  string,
  { label: string; color: string; background: string }
> = {
  CASE_ON_HOLD: {
    label: "On Hold",
    color: "#92400E",
    background: "#FEF3C7",
  },
  CASE_RESOLVED_RISK_DETECTED: {
    label: "Resolved - Risk Detected",
    color: "#991B1B",
    background: "#FEE2E2",
  },
  CASE_RESOLVED_NO_RISK_DETECTED: {
    label: "Resolved - No Risk",
    color: "#065F46",
    background: "#D1FAE5",
  },
  CASE_NOT_STARTED: {
    label: "Not Started",
    color: "#1E40AF",
    background: "#DBEAFE",
  },
  CASE_IN_PROGRESS: {
    label: "In Progress",
    color: "#1E40AF",
    background: "#DBEAFE",
  },
};
