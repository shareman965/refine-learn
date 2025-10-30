import type { PageType } from '~/interfaces'

import { ShippingConfigList } from './list'

export const ShippingConfigPage: PageType = {
  path: 'shipping-configs',
  label: 'Shipping Configs',
  index: ShippingConfigList,
  parent: 'logistics',
  withLayout: true,
}
