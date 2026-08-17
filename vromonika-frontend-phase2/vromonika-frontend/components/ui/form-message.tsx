import { CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function FormMessage({
  type,
  children,
}: {
  type: "success" | "error";
  children: React.ReactNode;
}) {
  const Icon = type === "success" ? CheckCircle2 : AlertCircle;
  return (
    <div
      role={type === "error" ? "alert" : "status"}
      className={cn(
        "flex items-start gap-2 rounded-xl px-4 py-3 text-sm",
        type === "success" && "bg-forest-50 text-forest-700",
        type === "error" && "bg-red-50 text-red-700"
      )}
    >
      <Icon className="mt-0.5 h-4 w-4 shrink-0" />
      <span>{children}</span>
    </div>
  );
}
