// import { getTranslations } from "next-intl/server"
import { getAuth } from "@/features/auth/actions/get-auth"
import { prisma } from "@/lib/prisma"
import { hasPlannerRole } from "./has-planer-role"

export const getBooking = async (id: string) => {
  const { user } = await getAuth()
  // const t = await getTranslations("getBooking")

  // user not logged in
  if (!user) {
    return null
  }

  const booking = await prisma.booking.findUnique({
    where: {
      id,
    },
    include: {
      user: {
        select: {
          username: true,
        },
      },
      slot: {
        include: {
          user: {
            select: { username: true },
          },
          course: {
            select: { id: true, title: true, organizationId: true },
          },
          instructor: {
            select: { nickName: true },
          },
          location: {
            select: { shortName: true },
          },
        },
      },
    },
  })

  if (!booking) {
    return null
  }

  if (booking.userId === user.id) {
    return {
      ...booking,
    }
  }

  if ((await hasPlannerRole(user.id)) === true) {
    return {
      ...booking,
    }
  }
}
