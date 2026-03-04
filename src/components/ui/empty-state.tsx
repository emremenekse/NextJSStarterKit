import { FileSearch } from "lucide-react";
import { cn } from "@/lib/utils/cn";

interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

function EmptyState({
  title = "No data yet",
  description = "No records are available for this section.",
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted p-10 text-center",
        className
      )}
    >
      <FileSearch className="mb-3 h-8 w-8 text-muted-foreground" />
      <h3 className="text-base font-semibold text-surface-foreground">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}

export { EmptyState };
