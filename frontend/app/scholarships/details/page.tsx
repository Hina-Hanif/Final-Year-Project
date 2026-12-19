import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export default function ScholarshipDetailsPlaceholderPage() {
  return (
    <PagePlaceholder
      title="Scholarship Details"
      description="Inspect a selected scholarship's eligibility requirements, required documents, deadline, and official source evidence."
      routePath="/scholarships/details (and /scholarships/[id])"
      plannedCapabilities={[
        "Display scholarship overview, provider, deadline, and official SourceEvidence links.",
        "List mandatory and optional ScholarshipRequirement items with matched, failed, or missing status.",
        "Allow the student to select a scholarship and open a ScholarshipApplicationCase.",
      ]}
      relatedLinks={[
        { label: "Back to Scholarship Dashboard", href: "/scholarships" },
        { label: "Application Case", href: "/cases" },
      ]}
    />
  );
}
