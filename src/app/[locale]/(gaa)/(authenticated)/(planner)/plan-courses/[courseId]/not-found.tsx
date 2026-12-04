import { Placeholder } from "@/components/placeholder"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { planCoursesPath } from "@/paths"

export default function NotFound() {
  return (
    <Placeholder
      label="Course not found"
      button={
        <Button asChild variant="outline">
          <Link href={planCoursesPath()}>Go to Courses</Link>
        </Button>
      }
    />
  )
}
