import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { PartnerEntity } from '~/entities'

export class CrudPartnerService extends TypeOrmCrudService<PartnerEntity> {
  constructor(@InjectRepository(PartnerEntity) repo: Repository<PartnerEntity>) {
    super(repo)
  }
}
