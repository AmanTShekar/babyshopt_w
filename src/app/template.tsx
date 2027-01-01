import type { ReactNode } from "react";
import { CloudSwapAccent } from "@/components/page-transition";

export default function Template({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <CloudSwapAccent />
    </>
  );
}
