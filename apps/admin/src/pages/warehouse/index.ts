import type { PageType } from '~/interfaces'

import { WarehouseCreate } from './create'
import { WarehouseEdit } from './edit'
import { WarehouseList } from './list'

export const WarehousePage: PageType = {
  path: 'warehouses',
  label: 'Warehouses',
  index: WarehouseList,
  create: WarehouseCreate,
  edit: WarehouseEdit,
  parent: 'logistics',
  withLayout: true,
}
