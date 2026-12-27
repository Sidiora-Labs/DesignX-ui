import { useCurrentFrame } from "remotion";
import { Board, Reveal, SignalPlayer, progress } from "./shared/signal-player";
export function SettingsScene() {
  const f = useCurrentFrame();
  const volume = Math.round(26 + 46 * progress(f, 138, 50));
  return (
    <Board label="Preferences" title="Focus sessions">
      <div className="flex items-center justify-between">
        Session reminders
        <div
          className={`w-16 rounded-full p-1 ${f > 40 ? "bg-primary" : "bg-container-higher"}`}
        >
          <div
            className="size-7 rounded-full bg-white shadow"
            style={{ transform: `translateX(${28 * progress(f, 35, 9)}px)` }}
          />
        </div>
      </div>
      <div className="relative flex items-center justify-between">
        Notify me{" "}
        <span className="rounded-md border px-4 py-2">
          {f < 100 ? "At start" : "5 min before"} ⌄
        </span>
        {f >= 65 && f < 117 && (
          <div className="absolute top-full right-0 z-10 rounded-md border bg-popover p-3 shadow-float">
            <div>At start</div>
            <div className="rounded-sm bg-info-container p-2 text-info">
              5 min before ✓
            </div>
          </div>
        )}
      </div>
      <div className="flex justify-between">
        Chime volume <span className="font-mono">{volume}%</span>
      </div>
      <div className="h-3 rounded-full bg-container-high">
        <div
          className="relative h-full rounded-full bg-primary"
          style={{ width: volume + "%" }}
        >
          <div className="absolute -top-2 right-0 size-7 rounded-full border-4 border-primary bg-card" />
        </div>
      </div>
      <Reveal at={197}>
        <p className="text-success">✓ Preferences saved</p>
      </Reveal>
    </Board>
  );
}
export default function Settings() {
  return <SignalPlayer scene={SettingsScene} />;
}
