import { getTranslations } from "next-intl/server"
import { SearchParams } from "nuqs"
import { Suspense } from "react"
import { Heading } from "@/components/heading"
import { Spinner } from "@/components/spinner"
import { getAuth } from "@/features/auth/actions/get-auth"
import { BookingList } from "@/features/booking/components/booking-list"
import { searchParamsCache } from "@/features/booking/search-params"

type MyBookingsPageProps = {
  searchParams: Promise<SearchParams>
}

const MyBookingsPage = async ({ searchParams }: MyBookingsPageProps) => {
  const { user } = await getAuth()
  const t = await getTranslations("MyBookingPage")

  return (
    <div className="flex flex-col gap-y-8">
      <Heading title={t("title")} description={t("description")} />

      <Suspense fallback={<Spinner />}>
        {<BookingList userId={user?.id} searchParams={await searchParamsCache.parse(searchParams)} />}
      </Suspense>
    </div>
  )
}

export default MyBookingsPage
