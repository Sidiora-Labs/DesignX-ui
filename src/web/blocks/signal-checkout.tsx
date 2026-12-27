import { useCurrentFrame } from "remotion";
import { Board, Reveal, SignalPlayer } from "./shared/signal-player";
export function CheckoutScene() {
  const f = useCurrentFrame();
  const annual = f >= 58;
  return (
    <Board
      label="Billing"
      title={
        f < 110 ? "Studio plan" : f < 198 ? "Review order" : "Payment received"
      }
    >
      <div className="relative grid h-64 place-content-center gap-6 text-center">
        <div className="flex rounded-lg bg-muted p-1">
          {["Monthly", "Annual"].map((item, i) => (
            <span
              key={item}
              className={`rounded-md px-6 py-2 ${Boolean(i) === annual ? "bg-primary text-primary-foreground" : ""}`}
            >
              {item}
            </span>
          ))}
        </div>
        <p>
          <strong className="text-5xl tracking-tight">
            ${annual ? 16 : 20}
          </strong>{" "}
          / month
        </p>
        <p className="text-success">
          {annual ? "Save $48 per year" : "Switch to annual for 20% off"}
        </p>
        {f >= 110 && (
          <div className="absolute inset-0 grid place-content-center bg-card">
            <Reveal at={110}>
              <div className="w-[500px] space-y-5 rounded-lg border bg-popover p-6 text-left shadow-float">
                <div className="flex justify-between">
                  Studio · 12 months<strong>$192.00</strong>
                </div>
                <div className="font-mono text-muted-foreground">
                  Card ending in 2708
                </div>
                <div
                  className={`rounded-md p-3 text-center ${f >= 198 ? "bg-success-container text-success" : "bg-primary text-primary-foreground"}`}
                >
                  {f < 157
                    ? "Confirm $192.00"
                    : f < 198
                      ? "Processing…"
                      : "✓ Paid · View receipt"}
                </div>
              </div>
            </Reveal>
          </div>
        )}
      </div>
    </Board>
  );
}
export default function Checkout() {
  return <SignalPlayer scene={CheckoutScene} />;
}
