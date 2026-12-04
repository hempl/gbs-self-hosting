"use client"

import { LucideTrash } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { slotDeleteAndCancelPath } from "@/paths"

type SlotDeleteAndCancelButtonProps = {
  id: string
}

const SlotDeleteAndCancelButton = ({ id }: SlotDeleteAndCancelButtonProps) => {
  return (
    <Button variant="outline" size="icon">
      <Link prefetch href={slotDeleteAndCancelPath(id)}>
        <LucideTrash className="w-4 h-4" color="#ff2600" />
      </Link>
    </Button>
  )
}

export { SlotDeleteAndCancelButton }
