import {
  LucideCircleUser,
  LucideCombine,
  LucideDoorOpen,
  LucideNotebookPen,
  LucidePenTool,
  LucideUsers,
} from "lucide-react"
import { getTranslations } from "next-intl/server"
import { Yoga } from "@/myicons/yoga"
import {
  accountProfilePath,
  homePath,
  mybookingsPath,
  organizationsPath,
  planCoursesPath,
  slotsPath,
  updateSchedulePath,
} from "@/paths"
import { NavItem } from "./sidebar/types"

export const MenuNavItemsServer = async (): Promise<NavItem[]> => {
  const t = await getTranslations("Sidebar")
  return [
    {
      rolesNeeded: [],
      title: t("home"),
      icon: <LucideDoorOpen />,
      href: homePath(),
    },
    {
      rolesNeeded: ["MEMBER"],
      title: t("book-courses"),
      icon: <LucideNotebookPen />,
      href: slotsPath(),
    },
    {
      rolesNeeded: ["MEMBER"],
      title: t("my-bookings"),
      icon: <Yoga />,
      href: mybookingsPath(),
    },
    {
      rolesNeeded: ["PLANNER"],
      separator: true,
      title: t("plan-courses"),
      icon: <LucidePenTool />,
      href: planCoursesPath(),
    },
    {
      rolesNeeded: ["PLANNER"],
      title: t("update-schedule"),
      icon: <LucideCombine />,
      href: updateSchedulePath(),
    },
    {
      rolesNeeded: ["MEMBER"],
      separator: true,
      title: t("account"),
      icon: <LucideCircleUser />,
      href: accountProfilePath(),
    },
    {
      rolesNeeded: ["ADMIN"],
      title: t("organization"),
      icon: <LucideUsers />,
      href: organizationsPath(),
    },
  ]
}
