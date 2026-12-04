import { LucideCheckCircle, LucideCircleOff, LucideCircleX } from "lucide-react"

export const BOOKING_ICONS = {
  BOOKED: <LucideCheckCircle />,
  CANCELLED: <LucideCircleOff color="#ff2600" />,
  CANCELLED_BY_STUDIO: <LucideCircleX color="#ff2600" />,
}

export const BOOKING_STATUS_LABELS = {
  BOOKED: "booked",
  CANCELLED: "cancelled",
  CANCELLED_BY_STUDIO: "cancelled-by-studio",
}
