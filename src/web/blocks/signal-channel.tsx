import { SignalPlayer } from "./shared/signal-player";
import { Thread } from "./shared/signal-thread";
export function ChannelScene() {
  return (
    <Thread
      layout="channel"
      title="# design-ops"
      lines={[
        "Are the launch assets ready?",
        "Uploaded the final set to Studio.",
        "Approved. Let\u2019s ship it.",
      ]}
    />
  );
}
export default function Channel() {
  return <SignalPlayer scene={ChannelScene} />;
}
