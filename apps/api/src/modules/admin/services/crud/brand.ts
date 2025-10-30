import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { BrandEntity } from '~/entities'

export class CrudBrandService extends TypeOrmCrudService<BrandEntity> {
  constructor(@InjectRepository(BrandEntity) repo: Repository<BrandEntity>) {
    super(repo)
  }
}
