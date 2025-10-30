import type { PageType } from '~/interfaces'

import { ProductSkuOriginalAccessoryCreate } from './create'
import { ProductSkuOriginalAccessoryEdit } from './edit'
import { ProductSkuOriginalAccessoryList } from './list'

export const ProductSkuOriginalAccessoryPage: PageType = {
  path: 'original-accessories',
  label: 'Original Accessories',
  index: ProductSkuOriginalAccessoryList,
  create: ProductSkuOriginalAccessoryCreate,
  edit: ProductSkuOriginalAccessoryEdit,
  parent: 'product',
  withLayout: true,
}
