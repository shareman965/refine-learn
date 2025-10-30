import { Injectable } from '@nestjs/common'
import ms from 'ms'

import { envConfig } from '~/configs'
import { CustomerReviewEntity } from '~/entities'

@Injectable()
export class CustomerReviewService {
  async findOne() {
    return CustomerReviewEntity.findOne({ where: {}, cache: envConfig.isProd ? ms('1 day') : false })
  }
}
