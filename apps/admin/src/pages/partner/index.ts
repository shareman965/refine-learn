import type { PageType } from '~/interfaces'

import { PartnerCreate } from './create'
import { PartnerEdit } from './edit'
import { PartnerList } from './list'

export const PartnerPage: PageType = {
  path: 'partners',
  label: 'Partners',
  index: PartnerList,
  create: PartnerCreate,
  edit: PartnerEdit,
  parent: 'channel',
  withLayout: true,
}
