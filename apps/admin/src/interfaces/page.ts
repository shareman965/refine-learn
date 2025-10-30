import type { FC } from 'react'

export type ResourcePageType = {
  resource?: string
  path: string
  label: string
  index?: FC
  create?: FC
  edit?: FC
  show?: FC
  parent?: string
  withLayout: true
}

export type NormalPageType = {
  path: string
  index: FC
  withLayout: false
}

export type PageType = ResourcePageType | NormalPageType
