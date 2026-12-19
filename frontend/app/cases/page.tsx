import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export default function ApplicationCasePage() {
  return (
    <PagePlaceholder
      title="Scholarship Application Case"
      description="Manage a selected scholarship's requirements, documents, ordered application tasks, readiness, and verification status."
      routePath="/cases"
      plannedCapabilities={[
        "Display active ScholarshipApplicationCase records and their linked ScholarshipRequirement checklist.",
        "Track StudentDocument uploads, ApplicationTask progress, and deadlines once backend APIs are connected.",
        "Surface VerificationResult issues and readiness guidance before submission.",
      ]}
      relatedLinks={[
        { label: "Scholarship Dashboard", href: "/scholarships" },
        { label: "Back to Overview", href: "/" },
      ]}
    />
  );
}
