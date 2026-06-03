import type { ComponentType, ReactNode } from "react"
import type { CORE_LAYOUT_IDS } from "./constants"

export type WidgetRenderEntry = {
  order: number
  Component: ComponentType
}

export type SectionWidgetMap = Record<string, WidgetRenderEntry[]>

export type LayoutSection = {
  id: string
  label: string | ReactNode
}

export type LayoutComponentProps = {
  sections: Record<string, ReactNode>
  data?: unknown
}

export type LayoutDefinition = {
  id: string
  label: string | ReactNode
  sections: LayoutSection[]
  Component: ComponentType<LayoutComponentProps>
}

/**
 * Registry mapping each known layout id to the union of valid section names
 * for that layout. Plugins can augment this interface to add type-safe section
 * names for their custom layouts.
 *
 * @example
 * ```ts
 * declare module "@medusajs/ui" {
 *   interface LayoutSectionRegistry {
 *     "my-plugin:three-column": "main" | "left" | "right"
 *   }
 * }
 * ```
 */
export interface LayoutSectionRegistry {
  [CORE_LAYOUT_IDS.SINGLE_COLUMN]: "main"
  [CORE_LAYOUT_IDS.TWO_COLUMN]: "main" | "sidebar"
}
