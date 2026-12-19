import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

export default function ScholarshipDashboardPage() {
  return (
    <PagePlaceholder
      title="Scholarship Dashboard"
      description="View source-backed international scholarships and eligibility match summaries."
      routePath="/scholarships"
      plannedCapabilities={[
        "Retrieve international scholarships from the backend Scholarship API once connected.",
        "Display EligibilityAgent outcomes (Strong Match, Possible Match, Not Eligible) with concise reasons.",
        "Navigate into individual Scholarship Details screens and create a ScholarshipApplicationCase.",
      ]}
      relatedLinks={[
        { label: "Scholarship Details Placeholder", href: "/scholarships/details" },
        { label: "Student Profile", href: "/profile" },
      ]}
    />
  );
}
