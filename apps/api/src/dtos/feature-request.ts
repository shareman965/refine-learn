import { ArgsType, Field } from '@nestjs/graphql'
import { IsNotEmpty } from 'class-validator'

@ArgsType()
export class FeatureRequestIncrementInput {
  @Field()
  @IsNotEmpty()
  id: string
}
