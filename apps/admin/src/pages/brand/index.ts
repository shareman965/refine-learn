import type { PageType } from '~/interfaces'

import { BrandCreate } from './create'
import { BrandEdit } from './edit'
import { BrandList } from './list'

export const BrandPage: PageType = {
  path: 'brands',
  label: 'Brands',
  index: BrandList,
  create: BrandCreate,
  edit: BrandEdit,
  parent: 'product',
  withLayout: true,
}
