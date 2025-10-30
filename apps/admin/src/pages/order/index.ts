import type { PageType } from '~/interfaces'

import { OrderEdit } from './edit'
import { OrderList } from './list'

export const OrderPage: PageType = {
  path: 'orders',
  label: 'Orders',
  index: OrderList,
  edit: OrderEdit,
  parent: 'order',
  withLayout: true,
}
