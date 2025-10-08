import { ProfileHeader } from "../ProfileHeader";

export default function ProfileHeaderExample() {
  return (
    <div className="p-4 max-w-md">
      <ProfileHeader
        name="Alex Johnson"
        avatar=""
        interests={["Sports", "Music", "Coffee"]}
        stats={{
          created: 24,
          joined: 18,
          successRate: 92,
        }}
      />
    </div>
  );
}
