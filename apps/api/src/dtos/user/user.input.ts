import { ArgsType, Field } from '@nestjs/graphql'
import { IsNotEmpty, IsUUID } from 'class-validator'

@ArgsType()
export class UserInput {
  @IsNotEmpty()
  @IsUUID('4')
  @Field({ description: 'User ID' })
  userId: string
}
