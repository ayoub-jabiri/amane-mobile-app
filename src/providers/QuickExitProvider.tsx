import { useQueryClient } from "@tanstack/react-query";
import { createContext, use, useState, type ReactNode } from "react";
import { triggerHaptic } from "@/components/motion";

interface QuickExitValue {
  exited: boolean;
  exit: () => void;
  resume: () => void;
}

const QuickExitContext = createContext<QuickExitValue | null>(null);

/**
 * One tap hides Amane behind a neutral screen. The root layout renders that screen *instead of* the
 * navigator, so every route, draft and in-memory answer unmounts with it; the query cache is cleared
 * too. Coming back starts from a fresh home screen.
 */
export function QuickExitProvider({ children }: { children: ReactNode }) {
  const queryClient = useQueryClient();
  const [exited, setExited] = useState(false);

  const value: QuickExitValue = {
    exited,
    exit: () => {
      triggerHaptic("light");
      queryClient.cancelQueries().catch(() => undefined);
      queryClient.clear();
      setExited(true);
    },
    resume: () => setExited(false),
  };

  return <QuickExitContext value={value}>{children}</QuickExitContext>;
}

export function useQuickExit() {
  const value = use(QuickExitContext);
  if (!value) throw new Error("useQuickExit must be used inside QuickExitProvider");
  return value;
}
