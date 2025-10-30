import type { PageType } from '~/interfaces'

import { ProductSkuCreate } from './create'
import { ProductSkuEdit } from './edit'
import { ProductSkuList } from './list'

export const ProductSkuPage: PageType = {
  path: 'product-skus',
  label: 'Product SKUs',
  index: ProductSkuList,
  create: ProductSkuCreate,
  edit: ProductSkuEdit,
  parent: 'product',
  withLayout: true,
}
