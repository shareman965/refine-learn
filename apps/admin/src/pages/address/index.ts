import type { PageType } from '~/interfaces'

import { AddressEdit } from './edit'
import { AddressList } from './list'

export const AddressPage: PageType = {
  path: 'addresses',
  label: 'Addresses',
  index: AddressList,
  edit: AddressEdit,
  parent: 'customer',
  withLayout: true,
}
