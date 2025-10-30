import type { PageType } from '~/interfaces'

import { WarrantyCreate } from './create'
import { WarrantyEdit } from './edit'
import { WarrantyList } from './list'

export const WarrantyPage: PageType = {
  path: 'warranties',
  label: 'Warranties',
  index: WarrantyList,
  create: WarrantyCreate,
  edit: WarrantyEdit,
  parent: 'product',
  withLayout: true,
}
