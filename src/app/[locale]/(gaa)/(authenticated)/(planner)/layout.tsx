import { getPlannerOrRedirect } from "@/features/slot/queries/get-planner-or-redirect"

export default async function PlannerLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  await getPlannerOrRedirect()

  return <>{children}</>
}
