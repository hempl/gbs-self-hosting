"use client"

import { LucideTrash } from "lucide-react"
import { useConfirmDialog } from "@/components/confirm-dialog"
import { Button } from "@/components/ui/button"
import { deleteLocation } from "../actions/delete-location"

type LocationDeleteButtonProps = {
  id: string
  organizationId: string
  onDeleteLocation?: (id: string) => void
}

const LocationDeleteButton = ({ id, organizationId, onDeleteLocation }: LocationDeleteButtonProps) => {
  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteLocation.bind(null, id, organizationId),
    trigger: (
      <Button variant="destructive" size="icon">
        <LucideTrash className="w-4 h-4" />
      </Button>
    ),
    onSuccess: () => onDeleteLocation?.(id),
  })
  return (
    <>
      {deleteDialog}
      {deleteButton}
    </>
  )
}

export { LocationDeleteButton }
