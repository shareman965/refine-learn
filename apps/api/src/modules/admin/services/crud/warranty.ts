import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { WarrantyEntity } from '~/entities'

export class CrudWarrantyService extends TypeOrmCrudService<WarrantyEntity> {
  constructor(@InjectRepository(WarrantyEntity) repo: Repository<WarrantyEntity>) {
    super(repo)
  }
}
