import { MigrationInterface, QueryRunner } from 'typeorm'

export class UpdateSaleCurrencyId1712892856536 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    if (await queryRunner.hasTable('sale')) {
      await queryRunner.query(`UPDATE sale SET currency_id='EUR';`)
    }
  }

  public async down(queryRunner: QueryRunner): Promise<void> {}
}
