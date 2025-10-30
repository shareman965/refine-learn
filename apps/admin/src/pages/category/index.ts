import type { PageType } from '~/interfaces'

import { CategoryCreate } from './create'
import { CategoryEdit } from './edit'
import { CategoryList } from './list'

export const CategoryPage: PageType = {
  path: 'categories',
  label: 'Categories',
  index: CategoryList,
  create: CategoryCreate,
  edit: CategoryEdit,
  parent: 'product',
  withLayout: true,
}
