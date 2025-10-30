import { Query, Resolver } from '@nestjs/graphql'

import { CustomerReviewEntity } from '~/entities'
import { CustomerReviewService } from '~/services'

@Resolver()
export class CustomerReviewResolver {
  constructor(private readonly service: CustomerReviewService) {}

  @Query(() => CustomerReviewEntity)
  async getCustomerReview() {
    return this.service.findOne()
  }
}
