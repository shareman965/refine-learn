import { BaseEntity, Column, CreateDateColumn, Entity, Index, PrimaryGeneratedColumn } from 'typeorm'

@Entity('api_log')
export class ApiLogEntity extends BaseEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({ type: 'jsonb' })
  data: Record<string, any>

  @CreateDateColumn()
  @Index()
  createdAt: Date
}
