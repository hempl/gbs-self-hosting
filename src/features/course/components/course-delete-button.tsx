"use client"

import { LucideLoaderCircle, LucideTrash } from "lucide-react"
import { useRouter } from "next/navigation"
import { useConfirmDialog } from "@/components/confirm-dialog"
import { Button } from "@/components/ui/button"
import { deleteCourse } from "../actions/delete-course"

type CourseDeleteButtonProps = {
  courseId: string
}

const CourseDeleteButton = ({ courseId }: CourseDeleteButtonProps) => {
  const router = useRouter()

  const [deleteButton, deleteDialog] = useConfirmDialog({
    action: deleteCourse.bind(null, courseId),
    trigger: (isPending) => (
      <Button variant="destructive" size="icon">
        {isPending ? <LucideLoaderCircle className="h-4 w-4 animate-spin" /> : <LucideTrash className="w-4 h-4" />}
      </Button>
    ),
    onSuccess: () => {
      router.refresh()
    },
  })

  return (
    <>
      {deleteDialog}
      {deleteButton}
    </>
  )
}

export { CourseDeleteButton }
