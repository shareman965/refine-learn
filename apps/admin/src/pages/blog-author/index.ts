import type { PageType } from '~/interfaces'

import { BlogAuthorCreate } from './create'
import { BlogAuthorEdit } from './edit'
import { BlogAuthorList } from './list'

export const BlogAuthorPage: PageType = {
  path: 'blog-authors',
  label: 'Blog Authors',
  index: BlogAuthorList,
  create: BlogAuthorCreate,
  edit: BlogAuthorEdit,
  parent: 'content',
  withLayout: true,
}
