import { CardCompact } from "@/components/card-compact"
import { OrganizationCreateForm } from "@/features/organization/components/organization-create-form"

const OrganizationCreatePage = () => {
  return (
    <div className="flex1 flex flex-col justify-center items-center">
      <CardCompact
        title="Create Organization"
        description="Create a new organization (only admin)"
        className="w-full max-w-105 animate-fade-from-top"
        content={<OrganizationCreateForm />}
      />
    </div>
  )
}

export default OrganizationCreatePage
