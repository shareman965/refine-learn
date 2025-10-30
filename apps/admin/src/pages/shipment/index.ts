import type { PageType } from '~/interfaces'

import { ShipmentEdit } from './edit'
import { ShipmentList } from './list'

export const ShipmentPage: PageType = {
  path: 'shipments',
  label: 'Shipments',
  index: ShipmentList,
  edit: ShipmentEdit,
  parent: 'logistics',
  withLayout: true,
}
