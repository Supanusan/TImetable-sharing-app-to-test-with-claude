import { Loader2 } from "lucide-react";

interface LoadingStateProps {
  message?: string;
}

export function LoadingState({ message = "Loading content..." }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 md:p-12 min-h-[200px]">
      <Loader2 className="w-8 h-8 text-primary animate-spin mb-3" />
      <p className="text-sm text-muted-foreground font-medium">{message}</p>
    </div>
  );
}
