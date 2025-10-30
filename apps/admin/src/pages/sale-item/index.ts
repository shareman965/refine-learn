import type { PageType } from '~/interfaces'

import { SaleItemEdit } from './edit'
import { SaleItemList } from './list'

export const SaleItemPage: PageType = {
  resource: 'admin/sale-items',
  path: 'sale-items',
  label: 'Sale items',
  index: SaleItemList,
  edit: SaleItemEdit,
  parent: 'order',
  withLayout: true,
}
