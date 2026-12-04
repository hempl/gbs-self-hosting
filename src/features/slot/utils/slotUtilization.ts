import { MIN_PARTICIPANTS, SLOT_UTILIZATION_LABELS } from "../constants"

export const slotUtilization = (totalBooked: number | undefined, totalCapacity: number | undefined) => {
  if (!totalBooked || !totalCapacity) return SLOT_UTILIZATION_LABELS["NO_BOOKING_INFO_AVAILABLE"]
  if (totalBooked === 0) return SLOT_UTILIZATION_LABELS["NO_BOOKINGS"]
  if (totalBooked <= MIN_PARTICIPANTS) return SLOT_UTILIZATION_LABELS["NOT_ENOUGH_BOOKINGS"]
  if (totalBooked > MIN_PARTICIPANTS && totalBooked <= totalCapacity - 2)
    return SLOT_UTILIZATION_LABELS["GOOD_UTILIZATION"]
  if (totalBooked >= totalCapacity - 2) return SLOT_UTILIZATION_LABELS["NEARLY_FULL"]
  if (totalBooked > MIN_PARTICIPANTS && totalBooked >= totalCapacity) return SLOT_UTILIZATION_LABELS["FULL"]
}
