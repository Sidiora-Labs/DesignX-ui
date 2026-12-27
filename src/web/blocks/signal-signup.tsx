import { useCurrentFrame } from "remotion";
import { Board, Reveal, SignalPlayer, progress } from "./shared/signal-player";
export function SignupScene() {
  const f = useCurrentFrame();
  const address = "mira@example.com";
  return (
    <Board label="Membership" title="Join Studio North">
      <p className="text-muted-foreground">Work email</p>
      <div className="rounded-md border-2 border-primary px-4 py-3 font-mono">
        {address.slice(0, Math.floor(address.length * progress(f, 20, 68)))}
        {f < 95 ? "▏" : " ✓"}
      </div>
      <div className="flex items-center gap-3">
        <span
          className={`grid size-7 place-items-center rounded-sm border ${f > 110 ? "bg-primary text-primary-foreground" : ""}`}
        >
          {f > 110 ? "✓" : ""}
        </span>
        I agree to the workspace terms
      </div>
      <div
        className="rounded-md bg-primary p-3 text-center font-medium text-primary-foreground"
        style={{
          transform: `scale(${1 - 0.04 * Math.sin(Math.PI * progress(f, 140, 12))})`,
        }}
      >
        {f < 145
          ? "Create account"
          : f < 185
            ? "Creating account…"
            : "Open workspace →"}
      </div>
      {f >= 185 && (
        <Reveal at={185}>
          <p className="text-success">
            ✓ Welcome, Mira. Your workspace is ready.
          </p>
        </Reveal>
      )}
    </Board>
  );
}
export default function Signup() {
  return <SignalPlayer scene={SignupScene} />;
}
