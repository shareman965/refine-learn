import type { PageType } from '~/interfaces'

import { BlogPostCreate } from './create'
import { BlogPostEdit } from './edit'
import { BlogPostList } from './list'

export const BlogPostPage: PageType = {
  path: 'blog-posts',
  label: 'Blog Posts',
  index: BlogPostList,
  create: BlogPostCreate,
  edit: BlogPostEdit,
  parent: 'content',
  withLayout: true,
}
