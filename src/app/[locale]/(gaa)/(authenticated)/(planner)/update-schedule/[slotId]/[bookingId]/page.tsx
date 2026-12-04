import { notFound } from "next/navigation"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { Separator } from "@/components/ui/separator"
import { BookingItem } from "@/features/booking/components/booking-item"
import { getBooking } from "@/features/booking/queries/get-booking"
import { bookingDetailPath } from "@/paths"

type BookingPageProps = {
  params: Promise<{
    bookingId: string
  }>
}

const BookingPage = async ({ params }: BookingPageProps) => {
  const { bookingId } = await params

  const booking = await getBooking(bookingId)

  if (!booking) {
    return notFound()
  }
  return (
    <div className="flex-1 flex flex-col gap-y-8">
      <Breadcrumbs breadcrumbs={[{ title: "Bookings", href: bookingDetailPath(booking.id) }, { title: booking.id }]} />

      <Separator />

      <div className="flex justify-center animate-fade-from-top">
        <BookingItem booking={booking} />
      </div>
    </div>
  )
}

export default BookingPage
