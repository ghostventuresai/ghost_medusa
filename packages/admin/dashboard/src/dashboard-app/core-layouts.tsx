import {
  CORE_LAYOUT_IDS,
  LayoutComponentProps,
  LayoutDefinition,
} from "@medusajs/ui"
import * as React from "react"
import { Trans } from "react-i18next"

const SingleColumnLayoutComponent = ({
  sections,
}: LayoutComponentProps): React.ReactElement => {
  return <div className="flex flex-col gap-y-3">{sections["main"]}</div>
}

const TwoColumnLayoutComponent = ({
  sections,
}: LayoutComponentProps): React.ReactElement => {
  return (
    <div className="flex w-full flex-col items-start gap-x-4 gap-y-3 xl:grid xl:grid-cols-[minmax(0,_1fr)_440px]">
      <div className="flex w-full min-w-0 flex-col gap-y-3">
        {sections["main"]}
      </div>
      <div className="flex w-full flex-col gap-y-3 xl:mt-0">
        {sections["sidebar"]}
      </div>
    </div>
  )
}

export const CORE_LAYOUTS: LayoutDefinition[] = [
  {
    id: CORE_LAYOUT_IDS.SINGLE_COLUMN,
    label: <Trans i18nKey="layouts.singleColumn" />,
    sections: [
      {
        id: "main",
        label: <Trans i18nKey="layouts.sections.main" />,
      },
    ],
    Component: SingleColumnLayoutComponent,
  },
  {
    id: CORE_LAYOUT_IDS.TWO_COLUMN,
    label: <Trans i18nKey="layouts.twoColumn" />,
    sections: [
      {
        id: "main",
        label: <Trans i18nKey="layouts.sections.main" />,
      },
      {
        id: "sidebar",
        label: <Trans i18nKey="layouts.sections.sidebar" />,
      },
    ],
    Component: TwoColumnLayoutComponent,
  },
]
