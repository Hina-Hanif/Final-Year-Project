import { ScholarshipDetailsBlueprint } from "@/components/scholarships/ScholarshipDetailsBlueprint";

interface ScholarshipDetailRouteProps {
  params: {
    id: string;
  };
}

export default function ScholarshipDetailByIdPage({
  params,
}: ScholarshipDetailRouteProps) {
  return <ScholarshipDetailsBlueprint scholarshipId={params.id} />;
}
