import { createContext } from "react"
import type {
  LayoutDefinition,
  SectionWidgetMap,
} from "../blocks/layout-renderer/types"

export type ExtensionApi = {
  getLayout: (layoutId: string) => LayoutDefinition | undefined
  getWidgetsForSections: (route: string, sections: string[]) => SectionWidgetMap
}

export const ExtensionContext = createContext<ExtensionApi | null>(null)
