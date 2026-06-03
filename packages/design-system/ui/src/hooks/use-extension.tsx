import { useContext } from "react"
import { ExtensionApi, ExtensionContext } from "./extension-context"

export const useExtension = (): ExtensionApi => {
  const context = useContext(ExtensionContext)
  if (!context) {
    throw new Error("useExtension must be used within an ExtensionProvider")
  }
  return context
}
