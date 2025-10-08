import { IntentCard } from "../IntentCard";

export default function IntentCardExample() {
  return (
    <div className="p-4 max-w-md">
      <IntentCard
        id="1"
        title="Anyone up for badminton in 30 min at XYZ court?"
        location="XYZ Sports Complex, Ghatkopar"
        time="in 30 min"
        category="sports"
        createdBy={{ name: "Alex", avatar: "" }}
        participants={[
          { name: "Sarah", avatar: "" },
          { name: "Mike", avatar: "" },
          { name: "Jenny", avatar: "" },
        ]}
        minutesRemaining={45}
        onJoin={(id) => console.log("Joined:", id)}
      />
    </div>
  );
}
