import type { PageType } from '~/interfaces'

import { SaleEdit } from './edit'
import { SaleList } from './list'

export const SalePage: PageType = {
  path: 'sales',
  label: 'Sales',
  index: SaleList,
  edit: SaleEdit,
  parent: 'order',
  withLayout: true,
}
