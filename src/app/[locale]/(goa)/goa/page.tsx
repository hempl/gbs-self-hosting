import { getTranslations } from "next-intl/server"
import { SearchParams } from "nuqs"
import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"
import { Placeholder } from "@/components/placeholder"
import { Spinner } from "@/components/spinner"
import { getAuth } from "@/features/auth/actions/get-auth"
import { SlotListForGoa } from "@/features/slot/components/slots/slot-list-for-goa"
// import { SlotTable } from "@/features/slot/components/slots/slot-table"
import { searchParamsCache } from "@/features/slot/search-params"

type GoaPageProps = {
  searchParams: Promise<SearchParams>
}

const GoaPage = async ({ searchParams }: GoaPageProps) => {
  await getAuth()
  const t = await getTranslations("GoaPage")

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <ErrorBoundary fallback={<Placeholder label={t("something-went-wrong")} />}>
        <Suspense fallback={<Spinner />}>
          {<SlotListForGoa byOrganization={true} searchParams={await searchParamsCache.parse(searchParams)} />}
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default GoaPage
