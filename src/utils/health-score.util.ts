export type HealthLabel = "GOOD" | "WARN" | "CRITICAL";

export type HealthBadgeVariant = "good" | "warn" | "critical";

export interface HealthScoreMeta {
  label: HealthLabel;
  variant: HealthBadgeVariant;
  colorClass: string;
}

interface HealthThresholds {
  goodMin: number;
  warnMin: number;
}

const defaultThresholds: HealthThresholds = {
  goodMin: 80,
  warnMin: 50,
};

export function getHealthScoreMeta(
  score: number,
  thresholds: HealthThresholds = defaultThresholds
): HealthScoreMeta {
  if (score >= thresholds.goodMin) {
    return {
      label: "GOOD",
      variant: "good",
      colorClass: "text-emerald-400",
    };
  }

  if (score >= thresholds.warnMin) {
    return {
      label: "WARN",
      variant: "warn",
      colorClass: "text-amber-400",
    };
  }

  return {
    label: "CRITICAL",
    variant: "critical",
    colorClass: "text-red-400",
  };
}
