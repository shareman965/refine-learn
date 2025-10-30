import type { PageType } from '~/interfaces'

import { CharityCreate } from './create'
import { CharityEdit } from './edit'
import { CharityList } from './list'

export const CharityPage: PageType = {
  path: 'charities',
  label: 'Charities',
  index: CharityList,
  create: CharityCreate,
  edit: CharityEdit,
  parent: 'channel',
  withLayout: true,
}
