import type { PageType } from '~/interfaces'

import { ProductVariantCreate } from './create'
import { ProductVariantEdit } from './edit'
import { ProductVariantList } from './list'

export const ProductVariantPage: PageType = {
  path: 'product-variants',
  label: 'Product Variants',
  index: ProductVariantList,
  create: ProductVariantCreate,
  edit: ProductVariantEdit,
  parent: 'product',
  withLayout: true,
}
