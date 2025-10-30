import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { BlogTagEntity } from '~/entities'

export class CrudBlogTagService extends TypeOrmCrudService<BlogTagEntity> {
  constructor(
    @InjectRepository(BlogTagEntity)
    repo: Repository<BlogTagEntity>
  ) {
    super(repo)
  }
}
