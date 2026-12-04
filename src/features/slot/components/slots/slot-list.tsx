// import { getTranslations } from "next-intl/server"
import { Placeholder } from "@/components/placeholder"
import { getSlots } from "@/features/slot/queries/get-slots"
import { ParsedSearchParams } from "@/features/slot/search-params"
import { SlotPagination } from "../slot-pagination"
import { SlotDateFilter } from "./slot-date-filter"
import { SlotItem } from "./slot-item"

type SlotListProps = {
  courseId: string
  searchParams: ParsedSearchParams
  showActiveSlots?: boolean
  showSlotsFromPast?: boolean
  courseTitleFlag?: boolean
  userBookingInfoFlag?: boolean
  planerBookingInfoFlag?: boolean
}
const SlotList = async ({
  courseId,
  searchParams,
  showActiveSlots = true,
  showSlotsFromPast = false,
  courseTitleFlag = false,
  userBookingInfoFlag = false,
  planerBookingInfoFlag = false,
}: SlotListProps) => {
  // const t = await getTranslations("SlotList")
  const { list: slots, metadata: slotMetadata } = await getSlots(courseId, searchParams, {
    showActiveSlots,
    showSlotsFromPast,
  })
  return (
    <div className="w-full flex flex-col self-center gap-y-4 max-w-105">
      <div className="w-full flex-1 flex flex-col gap-y-4">
        <SlotDateFilter />

        {slots.length ? (
          slots.map(async (slot) => {
            return (
              <SlotItem
                key={slot.id}
                slot={slot}
                slotFinishOffButtonsFlag={true}
                courseTitleFlag={courseTitleFlag}
                userBookingInfoFlag={userBookingInfoFlag}
                planerBookingInfoFlag={planerBookingInfoFlag}
              />
            )
          })
        ) : (
          <Placeholder label="No slots found" />
        )}
      </div>
      <div className="w-full">
        <SlotPagination paginatedSlotMetadata={slotMetadata} />
      </div>
    </div>
  )
}

export { SlotList }
