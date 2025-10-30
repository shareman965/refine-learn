import type { PageType } from '~/interfaces'

import { TestedItemCreate } from './create'
import { TestedItemEdit } from './edit'
import { TestedItemList } from './list'

export const TestedItemPage: PageType = {
  path: 'tested-items',
  label: 'Tested Items',
  index: TestedItemList,
  create: TestedItemCreate,
  edit: TestedItemEdit,
  parent: 'product',
  withLayout: true,
}
