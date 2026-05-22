import { createContext } from "react"
import type { ComponentType } from "react"

export type ExtensionApi = {
  getWidgets: (zone: string) => ComponentType[]
}

export const ExtensionContext = createContext<ExtensionApi | null>(null)
