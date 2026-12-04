import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { CardCompact } from "@/components/card-compact"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Placeholder } from "@/components/placeholder"
import { Separator } from "@/components/ui/separator"
import { BookingItem } from "@/features/booking/components/booking-item"
import { getBookingsOfSlot } from "@/features/booking/queries/get-bookings-of-slot"
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization"
import { SlotDeleteAndCancelForm } from "@/features/slot/components/slot-delete-and-cancel-form"
import { getSlot } from "@/features/slot/queries/get-slot"
import { updateSchedulePath } from "@/paths"

type SlotDeleteAndCancelPageProps = {
  params: Promise<{
    slotId: string
  }>
}

const SlotDeleteAndCancelPage = async ({ params }: SlotDeleteAndCancelPageProps) => {
  const t = await getTranslations("SlotDeleteAndCancelPage")
  const { slotId } = await params

  const slot = await getSlot(slotId)
  const isSlotFound = !!slot

  if (!isSlotFound) {
    notFound()
  }

  const activeOrganization = await getActiveOrganization()
  if (!activeOrganization) {
    toActionState("ERROR", t("ERROR-organization-not-found"))
    return <></>
  }

  const { allBookings: bookings } = await getBookingsOfSlot(slotId, null)

  // As long you. want to see the cancelled bookings as well
  // const activeBookings = bookings.filter((booking) => {
  //   if (booking.slot?.occurDate) {
  //     return booking.status === "BOOKED" && booking.slot?.occurDate >= new Date()
  //   } else return false
  // })

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Breadcrumbs
        breadcrumbs={[
          { title: t("breadcrump-update-schedule"), href: updateSchedulePath() },
          { title: t("breadcrump-slot-delete-and-cancel") },
        ]}
      />

      <Separator />
      <div className="flex-1 flex flex-col justify-center items-center">
        <CardCompact
          title={t("title")}
          description={t("description")}
          className="w-full max-w-105 animate-fade-from-top"
          content={<SlotDeleteAndCancelForm slot={slot} />}
        />
        <div className="w-full max-w-105">
          {bookings.length === 0 ? (
            <div className="mt-4">
              <Placeholder label={t("no-bookings-found")} />
            </div>
          ) : (
            bookings.map((booking) => {
              return (
                <div className="mt-4" key={booking.id}>
                  {<BookingItem booking={booking} />}
                </div>
              )
            })
          )}
        </div>
      </div>
    </div>
  )
}

export default SlotDeleteAndCancelPage
