import { Compass } from "lucide-react";
import { ComingSoon, PageHeader } from "../components/ui";

export default function ExplorePage() {
  return (
    <>
      <PageHeader title="Explore" subtitle="Discover public group communities" />
      <ComingSoon
        icon={Compass}
        title="Group communities"
        stage="Stage 5"
        items={["Browse and search public groups", "Create public or private groups", "Roles and moderators", "Group rules and member lists"]}
      />
    </>
  );
}
