import { useCurrentFrame } from "remotion";
import { Board, Reveal, SignalPlayer, progress } from "./shared/signal-player";
export function OnboardingScene() {
  const f = useCurrentFrame();
  return (
    <Board label="Getting started" title="Set up your studio">
      {["Name the workspace", "Choose a template", "Invite teammates"].map(
        (step, i) => {
          const start = 16 + i * 62;
          const done = f >= start + 46;
          return (
            <div
              key={step}
              className={`flex items-center gap-4 rounded-md border p-4 ${!done && f >= start ? "border-primary bg-muted" : ""}`}
            >
              <span
                className={`grid size-10 place-items-center rounded-full ${done ? "bg-success-container text-success" : "bg-container-high"}`}
              >
                {done ? "✓" : i + 1}
              </span>
              {step}
              <div className="ml-auto text-lg text-muted-foreground">
                <Reveal at={start + 18}>
                  {["North", "Launch kit", "3 invited"][i]}
                </Reveal>
              </div>
            </div>
          );
        },
      )}
      <div className="h-2 rounded-full bg-container-high">
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: progress(f, 16, 170) * 100 + "%" }}
        />
      </div>
      <Reveal at={200}>Ready to go. Open Studio North →</Reveal>
    </Board>
  );
}
export default function Onboarding() {
  return <SignalPlayer scene={OnboardingScene} />;
}
