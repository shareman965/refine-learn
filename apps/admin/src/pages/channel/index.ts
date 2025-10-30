import type { PageType } from '~/interfaces'

import { ChannelCreate } from './create'
import { ChannelEdit } from './edit'
import { ChannelList } from './list'

export const ChannelPage: PageType = {
  path: 'channels',
  label: 'Channels',
  index: ChannelList,
  // create: ChannelCreate,
  edit: ChannelEdit,
  parent: 'channel',
  withLayout: true,
}
