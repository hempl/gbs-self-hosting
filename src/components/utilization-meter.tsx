import { useTranslations } from "next-intl"
import { MIN_PARTICIPANTS } from "@/features/slot/constants"
import { Badge } from "./ui/badge"

type UtilizationMeterProps = {
  totalBooked: number | null
  totalCapacity: number | null
  planerInfoFlag?: boolean
}

const UtilizationMeter = ({ totalBooked, totalCapacity, planerInfoFlag = false }: UtilizationMeterProps) => {
  const t = useTranslations("UtilizationMeter")
  const SLOT_UTILIZATION_LABELS = {
    NO_BOOKINGS: t("no-bookings"),
    NOT_ENOUGH_BOOKINGS: t("not-enough-bookings"),
    GOOD_UTILIZATION: t("good-utilization"),
    NEARLY_FULL: t("nearly-full"),
    FULL: t("full"),
    NO_BOOKING_INFO_AVAILABLE: t("no-booking-info-available"),
  }

  const slotUtilization = (totalBooked: number | undefined | null, totalCapacity: number | undefined | null) => {
    if (!totalCapacity)
      return <Badge variant="destructive">{SLOT_UTILIZATION_LABELS["NO_BOOKING_INFO_AVAILABLE"]}</Badge>
    if (!totalBooked || totalBooked === 0)
      return <Badge variant="outline">{SLOT_UTILIZATION_LABELS["NO_BOOKINGS"]}</Badge>
    if (totalBooked >= totalCapacity) return <Badge variant="destructive">{SLOT_UTILIZATION_LABELS["FULL"]}</Badge>
    if (totalBooked >= totalCapacity - 2 && totalBooked < totalCapacity)
      return <Badge variant="secondary"> {SLOT_UTILIZATION_LABELS["NEARLY_FULL"]} </Badge>

    if (totalBooked <= MIN_PARTICIPANTS)
      return <Badge variant="outline">{SLOT_UTILIZATION_LABELS["NOT_ENOUGH_BOOKINGS"]}</Badge>
    if (totalBooked >= MIN_PARTICIPANTS && totalBooked <= totalCapacity - 2)
      return <Badge variant="default">{SLOT_UTILIZATION_LABELS["GOOD_UTILIZATION"]}</Badge>

    return <Badge variant="destructive">{SLOT_UTILIZATION_LABELS["NO_BOOKING_INFO_AVAILABLE"]} </Badge>
  }
  return (
    <div className="text-muted-foreground">
      <div>
        {slotUtilization(totalBooked, totalCapacity)}{" "}
        {planerInfoFlag ? `${totalBooked ? totalBooked : 0} / ${totalCapacity ? totalCapacity : 0}` : null}
      </div>
    </div>
  )
}

export { UtilizationMeter }
