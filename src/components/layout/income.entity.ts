import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('incomes')
export class Income {
  @PrimaryGeneratedColumn()
  incomeId: number;

  @Column()
  accountId: number;

  @Column()
  incomeTypeId: number;

  @Column('decimal', { precision: 18, scale: 2 })
  amount: number;

  @Column({ type: 'varchar', length: 500, nullable: true })
  notes: string;

  @Column({ type: 'timestamp' })
  transactionDate: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}