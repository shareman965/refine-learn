import { Job } from 'bullmq'

export type NamedJob<T, N extends string> = Job<T> & { name: N }
