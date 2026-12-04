import { notFound } from "next/navigation"
import { getTranslations } from "next-intl/server"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { CardCompact } from "@/components/card-compact"
import { toActionState } from "@/components/form/utils/to-action-state"
import { Placeholder } from "@/components/placeholder"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { BookingItem } from "@/features/booking/components/booking-item"
import { getBookingsOfSlot } from "@/features/booking/queries/get-bookings-of-slot"
import { getInstructors, InstructorDTO } from "@/features/instructor/queries/get-instructors"
import { getLocations, LocationDTO } from "@/features/location/queries/get-locations"
import { getActiveOrganization } from "@/features/organization/queries/get-active-organization"
import { SlotUpsertForm } from "@/features/slot/components/slot-upsert-form"
import { getPlannerOrRedirect } from "@/features/slot/queries/get-planner-or-redirect"
import { getSlot } from "@/features/slot/queries/get-slot"
import { Link } from "@/i18n/navigation"
import { coursePlanPath, planCoursesPath, updateSchedulePath } from "@/paths"

type SlotEditPageProps = {
  params: Promise<{
    slotId: string
  }>
}

const SlotEditPage = async ({ params }: SlotEditPageProps) => {
  const t = await getTranslations("SlotEditPage")
  const { slotId } = await params

  const slot = await getSlot(slotId)
  await getPlannerOrRedirect()

  const isSlotFound = !!slot

  if (!isSlotFound) {
    notFound()
  }

  const courseId = slot.courseId
  const courseTitle = slot.course.title

  const activeOrganization = await getActiveOrganization()
  if (!activeOrganization) {
    toActionState("ERROR", t("ERROR-organization-not-found"))
    return <></>
  }
  const instructors: InstructorDTO[] = await getInstructors(activeOrganization.id)
  const locations: LocationDTO[] = await getLocations(activeOrganization.id)

  const { actualBookings: actualBookings } = await getBookingsOfSlot(slot.id, null)

  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Breadcrumbs
        breadcrumbs={[
          { title: t("breadcrump-courses"), href: planCoursesPath() },
          { title: courseTitle, href: coursePlanPath(courseId) },
          { title: t("breadcrump-slot-edit"), href: coursePlanPath(courseId) },
        ]}
      />

      <Separator />
      <div className="flex-1 flex flex-col items-center">
        {actualBookings.length > 0 ? (
          <Placeholder
            label={t("sorry-no-slot-editing-possible-because-of-actual-bookings")}
            button={
              <Button asChild variant="default">
                <Link href={updateSchedulePath()}>{t("go-to-update-schedule-page")}</Link>
              </Button>
            }
          />
        ) : (
          <CardCompact
            title={t("title")}
            description={t("description")}
            className="w-full max-w-105 animate-fade-from-top"
            content={<SlotUpsertForm courseId={courseId} instructors={instructors} locations={locations} slot={slot} />}
          />
        )}
        <div className="w-full max-w-105">
          {actualBookings.length === 0
            ? null
            : actualBookings.map((booking) => {
                // const paginatedSlots = await getSlots(course.id)

                return (
                  <div className="mt-4" key={booking.id}>
                    {<BookingItem booking={booking} />}
                  </div>
                )
              })}
        </div>
      </div>
    </div>
  )
}

export default SlotEditPage
