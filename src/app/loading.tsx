import { CribMobileLoader } from "@/components/motion/baby-loaders";

export default function Loading() {
  return (
    <div className="flex min-h-[50svh] flex-1 items-center justify-center py-16">
      <CribMobileLoader label="Loading..." />
    </div>
  );
}
