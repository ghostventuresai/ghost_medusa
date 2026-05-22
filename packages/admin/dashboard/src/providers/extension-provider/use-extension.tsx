import { useContext } from "react"
import { ExtensionContext } from "@medusajs/ui"
import type { DashboardApp } from "../../dashboard-app"

export const useExtension = (): DashboardApp["api"] => {
  const context = useContext(ExtensionContext)
  if (!context) {
    throw new Error("useExtension must be used within a ExtensionProvider")
  }
  return context as DashboardApp["api"]
}
