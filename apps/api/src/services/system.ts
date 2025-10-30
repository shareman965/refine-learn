import { Injectable, OnApplicationBootstrap } from '@nestjs/common'

@Injectable()
export class SystemService implements OnApplicationBootstrap {
  constructor() {}

  async onApplicationBootstrap() {}
}
