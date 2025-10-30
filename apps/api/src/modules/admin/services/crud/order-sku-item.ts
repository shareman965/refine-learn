import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { OrderSkuItemEntity } from '~/entities'

export class CrudOrderSkuItemService extends TypeOrmCrudService<OrderSkuItemEntity> {
  constructor(@InjectRepository(OrderSkuItemEntity) repo: Repository<OrderSkuItemEntity>) {
    super(repo)
  }
}
