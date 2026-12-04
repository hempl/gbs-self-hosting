import { format } from "date-fns"
import { notFound } from "next/navigation"
import { getLocale, getTranslations } from "next-intl/server"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { CardCompact } from "@/components/card-compact"
import { CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { getAuth } from "@/features/auth/actions/get-auth"
import { BOOKING_ICONS } from "@/features/booking/components/constants"
import { MyBookingCancelForm } from "@/features/booking/components/my-booking-cancel-form"
import { getBooking } from "@/features/booking/queries/get-booking"
import { SlotItem } from "@/features/slot/components/slots/slot-item"
import { getSlot } from "@/features/slot/queries/get-slot"
import { getLocaleObjByLocaleStr } from "@/lib/date-fns"
import { mybookingsPath } from "@/paths"

type MyBookingCancelPageProps = {
  params: Promise<{
    bookingId: string
  }>
}

const MyBookingCancelPage = async ({ params }: MyBookingCancelPageProps) => {
  const { user } = await getAuth()
  const t = await getTranslations("MyBookingCancelPage")

  const localeStr = await getLocale()
  const locale = getLocaleObjByLocaleStr(localeStr)

  const { bookingId } = await params

  const booking = await getBooking(bookingId)

  const isBookingFound = !!booking

  if (!isBookingFound || !(booking.userId === user?.id) || !booking.slotId) {
    notFound()
  }

  const slot = await getSlot(booking.slotId)

  if (!slot) {
    notFound()
  }
  const occurDate = slot.occurDate ? slot.occurDate : ""

  const cardContent = (
    <div className="flex flex-1 flex-col gap-2">
      <CardTitle className="flex gap-x-2">
        <span>{BOOKING_ICONS[booking.status]}</span>
        <span>{booking.slot?.course.title}</span>
      </CardTitle>
      <SlotItem className="bg-background01" slot={slot} />
      <MyBookingCancelForm booking={booking} />
    </div>
  )

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Breadcrumbs
        breadcrumbs={[
          { title: t("my-bookings"), href: mybookingsPath() },
          { title: `${slot.course.title} - ${format(occurDate, "PPp", { locale })}`, href: mybookingsPath() },
          { title: t("cancel") },
        ]}
      />

      <Separator />

      <div className="flex-1 flex flex-col justify-center items-center">
        <CardCompact
          title={t("title")}
          description={t("description")}
          className="w-full max-w-105 animate-fade-from-top"
          content={cardContent}
        />
      </div>
    </div>
  )
}

export default MyBookingCancelPage
