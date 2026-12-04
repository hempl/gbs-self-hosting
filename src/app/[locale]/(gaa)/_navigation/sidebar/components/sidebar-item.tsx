import { buttonVariants } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Link } from "@/i18n/navigation"
import { cn } from "@/lib/utils"
import { NavItem } from "../types"

type SidebarItemProps = {
  isOpen: boolean
  isActive: boolean
  navItem: NavItem
}

const closedClassName =
  "text-background opacity-0 transition-all duration-300 group-hover:z-40 group-hover:ml-4 group-hover:rounded group-hover:bg-foreground group-hover:p-2 group-hover:opacity-100"

const SidebarItem = ({ isOpen, isActive, navItem }: SidebarItemProps) => {
  return (
    <>
      {navItem.separator && <Separator />}
      <Link
        href={navItem.href}
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "group relative flex h-12 justify-start",
          isActive && "bg-secondary text-neutral-400 font-bold hover:bg-muted",
        )}
      >
        {navItem.icon}
        <span
          className={cn(
            "absolute left-12 text-base duration-200",
            isOpen ? "md:block hidden" : "w-19.5",
            !isOpen && closedClassName,
          )}
        >
          {navItem.title}
        </span>
      </Link>
    </>
  )
}

export { SidebarItem }
