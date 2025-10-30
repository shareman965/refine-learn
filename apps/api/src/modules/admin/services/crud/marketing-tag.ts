import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { MarketingTagEntity } from '~/entities'

export class CrudMarketingTagService extends TypeOrmCrudService<MarketingTagEntity> {
  constructor(@InjectRepository(MarketingTagEntity) repo: Repository<MarketingTagEntity>) {
    super(repo)
  }
}
