"use client"

import { LucideCheckCircle } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { slotBookPath } from "@/paths"

type SlotBookButtonProps = {
  id: string
}

const SlotBookButton = ({ id }: SlotBookButtonProps) => {
  return (
    <Button variant="secondary" size="icon">
      <Link prefetch href={slotBookPath(id)} target="_blank">
        <LucideCheckCircle className="w-4 h-4" />
      </Link>
    </Button>
  )
}

export { SlotBookButton }
