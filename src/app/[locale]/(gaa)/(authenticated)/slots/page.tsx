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

type BookCoursesPageProps = {
  searchParams: Promise<SearchParams>
}

const BookCoursesPage = async ({ searchParams }: BookCoursesPageProps) => {
  await getAuth()
  const t = await getTranslations("BookCoursesPage")

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading title={t("title")} description={t("description")} />

      <ErrorBoundary fallback={<Placeholder label={t("something-went-wrong")} />}>
        <Suspense fallback={<Spinner />}>
          {
            <SlotListWithFilter
              byOrganization={true}
              searchParams={await searchParamsCache.parse(searchParams)}
              courseTitleFlag={true}
              showSlotsFromPast={false}
              userBookingInfoFlag={true}
              cardAsLinkFlag={true}
            />
          }
        </Suspense>
      </ErrorBoundary>
    </div>
  )
}

export default BookCoursesPage
