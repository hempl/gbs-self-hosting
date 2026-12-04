"use client"

import { LucidePencil } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { slotUpdatePath } from "@/paths"

type SlotUpdateButtonProps = {
  id: string
}

const SlotUpdateButton = ({ id }: SlotUpdateButtonProps) => {
  return (
    <Button variant="outline" size="icon">
      <Link prefetch href={slotUpdatePath(id)}>
        <LucidePencil className="w-4 h-4" />
      </Link>
    </Button>
  )
}

export { SlotUpdateButton }
