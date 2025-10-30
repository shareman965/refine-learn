import { Field, ObjectType } from '@nestjs/graphql'

@ObjectType()
export class AuthTokenOutput {
  @Field({ description: 'Token' })
  accessToken: string
}
