import type { PageType } from '~/interfaces'

import { MarketingTagCreate } from './create'
import { MarketingTagEdit } from './edit'
import { MarketingTagList } from './list'

export const MarketingTagPage: PageType = {
  path: 'marketing-tags',
  label: 'Marketing Tags',
  index: MarketingTagList,
  create: MarketingTagCreate,
  edit: MarketingTagEdit,
  parent: 'marketing',
  withLayout: true,
}
