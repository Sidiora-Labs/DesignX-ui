import { SignalPlayer } from "./shared/signal-player";
import { Thread } from "./shared/signal-thread";
export function DirectScene() {
  return (
    <Thread
      layout="direct"
      title="Mira"
      lines={[
        "Coffee after the review?",
        "Meet you by the river at four.",
        "I\u2019ll bring the prints.",
      ]}
    />
  );
}
export default function Direct() {
  return <SignalPlayer scene={DirectScene} />;
}
