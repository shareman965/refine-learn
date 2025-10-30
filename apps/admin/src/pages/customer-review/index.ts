import type { PageType } from '~/interfaces'

import { CustomerReviewEdit } from './edit'

export const CustomerReviewPage: PageType = {
  path: 'customer-review',
  label: 'Customer Reviews',
  index: CustomerReviewEdit,
  parent: 'content',
  withLayout: true,
}
