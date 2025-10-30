import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { FrontpageMiscEntity } from '~/entities'

export class CrudFrontpageMiscService extends TypeOrmCrudService<FrontpageMiscEntity> {
  constructor(@InjectRepository(FrontpageMiscEntity) repo: Repository<FrontpageMiscEntity>) {
    super(repo)
  }
}
