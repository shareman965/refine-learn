import { ArgsType, Field } from '@nestjs/graphql'

import { FaqCollectionType } from '~/constants'

@ArgsType()
export class FaqsInput {
  @Field(() => FaqCollectionType, { description: 'FAQ collection type' })
  collection: FaqCollectionType
}
