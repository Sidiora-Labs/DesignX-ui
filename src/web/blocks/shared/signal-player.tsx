import {
  useSyncExternalStore,
  type ComponentType,
  type ReactNode,
} from "react";
import { Player } from "@remotion/player";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export const video = {
  compositionWidth: 960,
  compositionHeight: 660,
  fps: 30,
  durationInFrames: 270,
};
const query = "(prefers-reduced-motion: reduce)";
function subscribe(fn: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", fn);
  return () => media.removeEventListener("change", fn);
}
export function SignalPlayer({ scene }: { scene: ComponentType }) {
  const still = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  );
  return (
    <div className="grid min-h-svh place-items-center bg-background">
      <Player
        key={String(still)}
        component={scene}
        {...video}
        controls
        loop
        autoPlay={!still}
        initialFrame={still ? 218 : 0}
        style={{ width: "100%", maxWidth: 960 }}
      />
    </div>
  );
}
export function progress(frame: number, start: number, length = 14) {
  return interpolate(frame, [start, start + length], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}
export function Reveal({ at, children }: { at: number; children: ReactNode }) {
  const t = 1 - (1 - progress(useCurrentFrame(), at)) ** 3;
  return (
    <div style={{ opacity: t, transform: `translateY(${(1 - t) * 22}px)` }}>
      {children}
    </div>
  );
}
export function Board({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill
      className="items-center justify-center bg-background font-sans text-foreground"
      style={{
        backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
    >
      <div className="absolute top-11 flex w-[740px] items-center gap-4 font-mono text-base uppercase tracking-widest text-muted-foreground">
        <span className="size-3 rounded-full bg-primary" />
        Sidiora / {label}
        <div className="ml-auto flex gap-1">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="h-1.5 w-12 overflow-hidden rounded-full bg-container-higher"
            >
              <span
                className="block h-full bg-primary"
                style={{ width: progress(frame, i * 67.5, 67.5) * 100 + "%" }}
              />
            </span>
          ))}
        </div>
      </div>
      <Reveal at={0}>
        <Card className="w-[660px] gap-5 rounded-lg p-8 text-[22px] leading-snug shadow-float">
          <div className="flex items-center justify-between border-b pb-5">
            <h1 className="text-[32px] font-semibold tracking-tight">
              {title}
            </h1>
            <Badge
              className="text-base"
              variant={frame >= 210 ? "success" : "tonal"}
            >
              {frame >= 210 ? "Complete" : "In progress"}
            </Badge>
          </div>
          {children}
        </Card>
      </Reveal>
    </AbsoluteFill>
  );
}
