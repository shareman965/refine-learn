import type { PageType } from '~/interfaces'

import { TestedItemListCreate } from './create'
import { TestedItemListEdit } from './edit'
import { TestedItemListList } from './list'

export const TestedItemListPage: PageType = {
  path: 'tested-item-lists',
  label: 'Tested Item Lists',
  index: TestedItemListList,
  create: TestedItemListCreate,
  edit: TestedItemListEdit,
  parent: 'product',
  withLayout: true,
}
