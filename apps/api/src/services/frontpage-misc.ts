import { Injectable } from '@nestjs/common'
import ms from 'ms'

import { envConfig } from '~/configs'
import { FrontpageMiscEntity } from '~/entities'

@Injectable()
export class FrontpageMiscService {
  async findOne() {
    return FrontpageMiscEntity.findOne({
      where: {},
      cache: envConfig.isProd ? ms('30 minutes') : false,
    })
  }
}
