import type { PageType } from '~/interfaces'

import { FaqCreate } from './create'
import { FaqEdit } from './edit'
import { FaqList } from './list'

export const FaqPage: PageType = {
  path: 'faqs',
  label: 'FAQs',
  index: FaqList,
  create: FaqCreate,
  edit: FaqEdit,
  parent: 'content',
  withLayout: true,
}
