import { PagePlaceholder } from "@/components/ui/PagePlaceholder";

interface ScholarshipDetailRouteProps {
  params: {
    id: string;
  };
}

export default function ScholarshipDetailByIdPage({
  params,
}: ScholarshipDetailRouteProps) {
  return (
    <PagePlaceholder
      title="Scholarship Details"
      description={`Dynamic detail route reserved for scholarship record "${params.id}". Backend data loading will be connected in a later phase.`}
      routePath={`/scholarships/${params.id}`}
      plannedCapabilities={[
        "Fetch scholarship details, requirements, and official source evidence via the Scholarship API.",
        "Present EligibilityResult reasons, matched/failed requirements, and uncertainty notes.",
        "Provide an action to initialize a ScholarshipApplicationCase.",
      ]}
      relatedLinks={[
        { label: "Back to Scholarship Dashboard", href: "/scholarships" },
        { label: "Application Case", href: "/cases" },
      ]}
    />
  );
}
