import { Sparkles } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-pearl dark:bg-[#17100e]">
      <div className="text-center">
        <div className="mx-auto grid size-16 animate-pulse place-items-center rounded-full bg-blush-100 text-gold dark:bg-white/10">
          <Sparkles className="size-8" />
        </div>
        <p className="mt-5 font-display text-3xl font-bold">Glow & Grace</p>
      </div>
    </div>
  );
}
