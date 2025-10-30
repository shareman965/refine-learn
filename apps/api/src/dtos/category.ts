import { ObjectType, PickType } from '@nestjs/graphql'

import { CategoryEntity } from '~/entities'

@ObjectType('GetCategories')
export class GetCategoriesOutput extends PickType(CategoryEntity, [
  'id',
  'name__en',
  'name__nl',
  'name__de',
  'name__pl',
  'slug__en',
  'slug__nl',
  'slug__de',
  'slug__pl',
  'icon',
  'image',
] as const) {}
