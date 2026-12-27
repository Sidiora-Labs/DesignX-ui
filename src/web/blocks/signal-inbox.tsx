import { SignalPlayer } from "./shared/signal-player";
import { Thread } from "./shared/signal-thread";
export function InboxScene() {
  return (
    <Thread
      layout="inbox"
      title="Field notes"
      lines={[
        "Which location made the shortlist?",
        "The old observatory.",
        "Booked for sunrise on Friday.",
      ]}
    />
  );
}
export default function Inbox() {
  return <SignalPlayer scene={InboxScene} />;
}
