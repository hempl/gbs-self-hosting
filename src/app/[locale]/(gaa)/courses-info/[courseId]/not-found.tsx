import { Placeholder } from "@/components/placeholder"
import { Button } from "@/components/ui/button"
import { Link } from "@/i18n/navigation"
import { homePath } from "@/paths"

export default function NotFound() {
  return (
    <Placeholder
      label="Course not found"
      button={
        <Button asChild variant="outline">
          <Link href={homePath()}>Go Home</Link>
        </Button>
      }
    />
  )
}
