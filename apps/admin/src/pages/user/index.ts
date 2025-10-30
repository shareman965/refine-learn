import type { PageType } from '~/interfaces'

import { UserEdit } from './edit'
import { UserList } from './list'

export const UserPage: PageType = {
  path: 'users',
  label: 'Users',
  index: UserList,
  edit: UserEdit,
  parent: 'customer',
  withLayout: true,
}
