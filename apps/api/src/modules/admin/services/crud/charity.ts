import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { CharityEntity } from '~/entities'

export class CrudCharityService extends TypeOrmCrudService<CharityEntity> {
  constructor(@InjectRepository(CharityEntity) repo: Repository<CharityEntity>) {
    super(repo)
  }
}
