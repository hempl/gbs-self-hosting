import { CardCompact } from "@/components/card-compact"
import { OrganizationCreateForm } from "@/features/organization/components/organization-create-form"

const OnboardingPage = () => {
  return (
    <div className="flex1 flex flex-col justify-center items-center">
      <CardCompact
        title="Create Organization"
        description="Create an organization to get started"
        className="w-full max-w-105 animate-fade-from-top"
        content={<OrganizationCreateForm />}
      />
    </div>
  )
}

export default OnboardingPage
