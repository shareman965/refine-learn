import type { PageType } from '~/interfaces'

import { PaymentListList } from './list'
import { PaymentListShow } from './show'

export const PaymentListPage: PageType = {
  path: 'payment-lists',
  label: 'Payment Lists',
  index: PaymentListList,
  show: PaymentListShow,
  parent: 'finance',
  withLayout: true,
}
