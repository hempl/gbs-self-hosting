import { getTranslations } from "next-intl/server"
import { ErrorBoundary } from "react-error-boundary"
import { CardCompact } from "@/components/card-compact"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Heading } from "@/components/heading"
import { Placeholder } from "@/components/placeholder"
import { getAuthOrRedirect } from "@/features/auth/queries/get-auth-or-redirect"
import { BookingCreateForm } from "@/features/booking/components/booking-create-form"
import { SlotItem } from "@/features/slot/components/slots/slot-item"
import { getSlot } from "@/features/slot/queries/get-slot"

type BookSlotPageProps = {
  params: Promise<{
    slotId: string
  }>
}

const BookSlotPage = async ({ params }: BookSlotPageProps) => {
  const t = await getTranslations("BookSlotPage")
  const { slotId } = await params
  const slot = await getSlot(slotId)
  await getAuthOrRedirect({ slotId })

  // if (!user) {
  //   toActionState("ERROR", t("ERROR-Not-authorized"))
  //   return <></>
  // }

  if (!slot) {
    toActionState("ERROR", t("ERROR-Slot-not-found"))
    return <></>
  }

  const cardContent = (
    <div className="flex flex-1 flex-col gap-2 ">
      <SlotItem className="bg-background01" slot={slot} courseTitleFlag={true} userBookingInfoFlag={true} />
      <BookingCreateForm className="bg-background01" slot={slot} />
    </div>
  )

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Heading title={t("title")} description={t("description")} />

      <ErrorBoundary fallback={<Placeholder label={t("something-went-wrong")} />}>
        <CardCompact
          className="w-full max-w-105 self-center"
          title="" //{slot.course.title}
          description="" //{t("card-book-slot-description")}
          content={<div>{cardContent}</div>}
        />
      </ErrorBoundary>
    </div>
  )
}

export default BookSlotPage
