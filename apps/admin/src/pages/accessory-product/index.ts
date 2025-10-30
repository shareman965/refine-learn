import type { PageType } from '~/interfaces'

import { AccessoryProductCreate } from './create'
import { AccessoryProductEdit } from './edit'
import { AccessoryProductList } from './list'

export const AccessoryProductPage: PageType = {
  path: 'accessory-products',
  label: 'Accessory Products',
  index: AccessoryProductList,
  create: AccessoryProductCreate,
  edit: AccessoryProductEdit,
  parent: 'product',
  withLayout: true,
}
