import { CircleDot } from "lucide-react";
import { ComingSoon, PageHeader } from "../components/ui";

export default function StatusPage() {
  return (
    <>
      <PageHeader title="Status" subtitle="Updates that disappear after 24 hours" />
      <ComingSoon
        icon={CircleDot}
        title="Social updates"
        stage="Stage 6"
        items={["Text and photo statuses", "Reactions and replies", "Viewer list", "Audience and hidden-from controls"]}
      />
    </>
  );
}
