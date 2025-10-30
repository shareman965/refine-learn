import { TypeOrmCrudService } from '@dataui/crud-typeorm'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'

import { BlogPostEntity } from '~/entities'

export class CrudBlogPostService extends TypeOrmCrudService<BlogPostEntity> {
  constructor(
    @InjectRepository(BlogPostEntity)
    repo: Repository<BlogPostEntity>
  ) {
    super(repo)
  }
}
