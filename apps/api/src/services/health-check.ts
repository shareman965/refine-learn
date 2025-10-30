import { Injectable, OnModuleInit } from '@nestjs/common'

@Injectable()
export class HealthCheckService implements OnModuleInit {
  async onModuleInit() {
    console.info('Health check')
  }
}
