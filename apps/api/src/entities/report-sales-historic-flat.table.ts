import { Field, ID, ObjectType, registerEnumType } from '@nestjs/graphql'
import { BaseEntity, Column, Entity, PrimaryGeneratedColumn } from 'typeorm'

@ObjectType('ReportSalesHistoricFlat')
@Entity('report_sales_historic_flat')
export class ReportSalesHistoricFlatEntity extends BaseEntity {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column({ unique: true })
  order_guid: string

  @Column()
  order_id: string

  @Column({ nullable: true })
  reference_num?: string

  @Column({ nullable: true })
  created_on: Date

  @Column({ nullable: true })
  fetched_on: Date

  @Column({ nullable: true })
  external_reference?: string

  @Column({ nullable: true })
  country?: string

  @Column({ nullable: true })
  country_code?: string

  @Column({ nullable: true })
  sale_channel?: string

  @Column({ nullable: true })
  sale_channel_subsource?: string

  @Column({ nullable: true })
  currency?: string

  @Column('decimal', { nullable: true, precision: 10, scale: 4 })
  postage_cost?: number

  @Column('decimal', { nullable: true, precision: 10, scale: 4 })
  subtotal?: number

  @Column('decimal', { nullable: true, precision: 10, scale: 4 })
  postage_cost_ex_tax?: number

  @Column('decimal', { nullable: true })
  shipping_tax_percentage?: number

  @Column('decimal', { nullable: true, precision: 10, scale: 4 })
  total?: number

  @Column('decimal', { nullable: true, precision: 10, scale: 4 })
  tax_amount?: number

  @Column({ nullable: true })
  payment_method?: string

  @Column({ nullable: true })
  shipping_method?: string
}