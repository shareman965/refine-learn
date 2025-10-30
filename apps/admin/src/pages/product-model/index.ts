import type { PageType } from '~/interfaces'

import { ProductModelCreate } from './create'
import { ProductModelEdit } from './edit'
import { ProductModelList } from './list'

export const ProductModelPage: PageType = {
  path: 'product-models',
  label: 'Product Models',
  index: ProductModelList,
  create: ProductModelCreate,
  edit: ProductModelEdit,
  parent: 'product',
  withLayout: true,
}
