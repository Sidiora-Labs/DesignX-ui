import { useCurrentFrame } from "remotion";
import { Board, Reveal, SignalPlayer, progress } from "./shared/signal-player";
export function PromptScene() {
  const f = useCurrentFrame();
  const prompt = "Compare weekly signups across regions";
  return (
    <Board label="Analyst" title="Ask Atlas">
      <div className="rounded-md border bg-muted p-4">
        {prompt.slice(0, Math.floor(prompt.length * progress(f, 15, 62)))}
        <span className="text-primary">{f < 80 ? "▏" : " ↗"}</span>
      </div>
      <div className="h-48">
        {f < 106 ? (
          <Reveal at={82}>Reading signup data…</Reveal>
        ) : (
          <>
            {["North", "West", "East"].map((region, i) => {
              const value = Math.round(
                [840, 535, 320][i] * progress(f, 106 + i * 12, 43),
              );
              return (
                <div key={region} className="mb-3 flex items-center gap-4">
                  <span className="w-20">{region}</span>
                  <div className="flex-1">
                    <div
                      className="h-5 rounded-sm bg-primary"
                      style={{ width: value / 9 + "%" }}
                    />
                  </div>
                  <span className="w-16 text-right font-mono">{value}</span>
                </div>
              );
            })}
            <Reveal at={187}>
              <p className="text-success">
                North leads with nearly half of signups.
              </p>
            </Reveal>
          </>
        )}
      </div>
    </Board>
  );
}
export default function Prompt() {
  return <SignalPlayer scene={PromptScene} />;
}
