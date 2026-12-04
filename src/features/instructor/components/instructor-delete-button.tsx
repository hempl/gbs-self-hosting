"use client"

import { LucideTrash } from "lucide-react"
import { useConfirmDialog } from "@/components/confirm-dialog"
import { Button } from "@/components/ui/button"
import { deleteInstructor } from "../actions/delete-instructor"

type InstructorDeleteButtonProps = {
  id: string
  organizationId: string
  onDeleteInstructor?: (id: string) => void
}

const InstructorDeleteButton = ({ id, organizationId, onDeleteInstructor }: InstructorDeleteButtonProps) => {
  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteInstructor.bind(null, id, organizationId),
    trigger: (
      <Button variant="destructive" size="icon">
        <LucideTrash className="w-4 h-4" />
      </Button>
    ),
    onSuccess: () => onDeleteInstructor?.(id),
  })
  return (
    <>
      {deleteDialog}
      {deleteButton}
    </>
  )
}

export { InstructorDeleteButton }
