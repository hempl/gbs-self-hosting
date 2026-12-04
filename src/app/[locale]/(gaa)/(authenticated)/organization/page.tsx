import { LucidePlus } from "lucide-react"
import { getTranslations } from "next-intl/server"
import { Suspense } from "react"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"
import { Button } from "@/components/ui/button"
import { isSingleOrganizationMode } from "@/features/configuration/queries/is-single-organization-mode"
import { OrganizationList } from "@/features/organization/components/organization-list"
import { countOrganizations } from "@/features/organization/queries/count-organizations"
import { Link } from "@/i18n/navigation"
import { organizationCreatePath } from "@/paths"

const OrganizationPage = async () => {
  const t = await getTranslations("OrganizationPage")
  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading
        title={t("title")}
        description={t("description")}
        actions={
          isSingleOrganizationMode() && (await countOrganizations()) ? null : (
            <Button asChild>
              <Link href={organizationCreatePath()}>
                <LucidePlus className="w-4 h-4" />
                {t("create-organization")}
              </Link>
            </Button>
          )
        }
      />

      <Suspense fallback={<Spinner />}>
        <OrganizationList />
      </Suspense>
    </div>
  )
}

export default OrganizationPage
