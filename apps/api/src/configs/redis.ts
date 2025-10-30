import { envConfig } from './env'

export const redisConfig = {
  host: envConfig.REDIS_HOST,
  port: envConfig.REDIS_PORT,
}
