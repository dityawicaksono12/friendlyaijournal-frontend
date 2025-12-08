import { redirect } from "next/navigation"

export default function HomePage() {
  // Redirect to journal page
  redirect("/journal")
}
