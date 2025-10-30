import type { PageType } from '~/interfaces'

import { ProductSeriesCreate } from './create'
import { ProductSeriesEdit } from './edit'
import { ProductSeriesList } from './list'

export const ProductSeriesPage: PageType = {
  path: 'product-series',
  label: 'Product Series',
  index: ProductSeriesList,
  create: ProductSeriesCreate,
  edit: ProductSeriesEdit,
  parent: 'product',
  withLayout: true,
}
