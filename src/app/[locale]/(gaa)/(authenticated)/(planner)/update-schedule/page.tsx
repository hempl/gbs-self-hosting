import { getTranslations } from "next-intl/server"
import { SearchParams } from "nuqs"
import { Suspense } from "react"
import { ErrorBoundary } from "react-error-boundary"
import { Heading } from "@/components/heading"
import { Placeholder } from "@/components/placeholder"
import { Spinner } from "@/components/spinner"
import { getAuth } from "@/features/auth/actions/get-auth"
import { SlotListWithFilter } from "@/features/slot/components/slots/slot-list-with-filter"
import { searchParamsCache } from "@/features/slot/search-params"

type UpdateProgramPageProps = {
  searchParams: Promise<SearchParams>
}

const UpdateProgramPage = async ({ searchParams }: UpdateProgramPageProps) => {
  await getAuth()
  const t = await getTranslations("UpdateProgramPage")

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading title={t("title")} description={t("description")} />

      <ErrorBoundary fallback={<Placeholder label={t("something-went-wrong")} />}>
        <Suspense fallback={<Spinner />}>
          {
            <SlotListWithFilter
              byOrganization={true}
              searchParams={await searchParamsCache.parse(searchParams)}
              showSlotsFromPast={false}
              courseTitleFlag={true}
              planerBookingInfoFlag={true}
              slotUpdateButtonsFlag={true}
            />
          }
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default UpdateProgramPage
