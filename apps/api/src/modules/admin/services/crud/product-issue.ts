import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { ProductIssueEntity } from '~/entities'

export class CrudProductIssueService extends TypeOrmCrudService<ProductIssueEntity> {
  constructor(@InjectRepository(ProductIssueEntity) repo: Repository<ProductIssueEntity>) {
    super(repo)
  }
}
