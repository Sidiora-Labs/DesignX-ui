import { useCurrentFrame } from "remotion";
import { Board, Reveal, progress } from "./signal-player";
export function Thread({
  layout,
  title,
  lines,
}: {
  layout: "channel" | "direct" | "inbox";
  title: string;
  lines: [string, string, string];
}) {
  const f = useCurrentFrame();
  const channel = layout === "channel";
  const direct = layout === "direct";
  return (
    <Board label={layout} title={title}>
      <div className="flex h-[245px] flex-col gap-4">
        {lines.map((text, i) => {
          const own = i === 1;
          const at = [12, 96, 164][i];
          return (
            <Reveal key={i} at={at}>
              <div
                className={`flex items-center gap-3 ${own && !channel ? "justify-end" : ""}`}
              >
                {channel && (
                  <span
                    className={`grid size-11 place-items-center rounded-md text-lg font-bold ${own ? "bg-primary text-primary-foreground" : "bg-info-container text-info"}`}
                  >
                    {["ML", "JD", "ES"][i]}
                  </span>
                )}
                <div
                  className={
                    channel
                      ? "flex-1 border-l-2 pl-4"
                      : `rounded-xl px-5 py-3 ${own ? "rounded-br-xs bg-primary text-primary-foreground" : "rounded-bl-xs bg-container-high"}`
                  }
                >
                  {channel && (
                    <div className="text-base font-semibold text-muted-foreground">
                      {["Mira", "You", "Eli"][i]} · 09:4{i}
                    </div>
                  )}
                  {text}
                </div>
                {own && direct && f > 120 && (
                  <span className="text-primary">✓✓</span>
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
      <div className="flex items-center gap-3 border-t pt-4 text-muted-foreground">
        {f < 96 ? (
          <>
            {lines[1].slice(
              0,
              Math.floor(lines[1].length * progress(f, 35, 52)),
            )}
            <span className="h-6 w-0.5 bg-primary" />
          </>
        ) : f < 164 ? (
          <>
            {channel ? "Eli" : title} is typing
            {".".repeat(1 + (Math.floor(f / 7) % 3))}
          </>
        ) : (
          <Reveal at={188}>
            {direct
              ? "♥  Liked by Mira"
              : channel
                ? "✓  3 approvals · Thread resolved"
                : "★  Saved to launch notes"}
          </Reveal>
        )}
      </div>
    </Board>
  );
}
