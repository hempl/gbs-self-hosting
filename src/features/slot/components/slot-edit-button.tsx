"use client"

import { LucidePencil } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { slotEditPath } from "@/paths"

type SlotEditButtonProps = {
  id: string
  courseId: string
}

const SlotEditButton = ({ id, courseId }: SlotEditButtonProps) => {
  return (
    <Button variant="outline" size="icon">
      <Link prefetch href={slotEditPath(courseId, id)}>
        <LucidePencil className="w-4 h-4" />
      </Link>
    </Button>
  )
}

export { SlotEditButton }
