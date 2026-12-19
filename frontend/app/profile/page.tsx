import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export default function StudentProfilePage() {
  return (
    <PagePlaceholder
      title="Student Profile"
      description="Create and update structured student academic, personal, and preference information."
      routePath="/profile"
      plannedCapabilities={[
        "Structured input for degree, program, semester, CGPA, field of study, university, domicile, location, financial info, and preferences.",
        "Future submission through the Profile API to ProfileAgent for normalization and missing-field identification.",
        "Clear display of missing profile fields without fabricating unknown values.",
      ]}
      relatedLinks={[
        { label: "Back to Overview", href: "/" },
        { label: "Scholarship Dashboard", href: "/scholarships" },
      ]}
    />
  );
}
