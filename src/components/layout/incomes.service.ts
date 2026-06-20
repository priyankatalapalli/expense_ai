import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Income } from './entities/income.entity';
import { Account } from '../accounts/entities/account.entity';

@Injectable()
export class IncomesService {
  constructor(
    @InjectRepository(Income)
    private incomesRepository: Repository<Income>,
    private dataSource: DataSource,
  ) {}

  async create(createIncomeDto: any): Promise<Income> {
    return this.dataSource.transaction(async (manager) => {
      const income = manager.create(Income, createIncomeDto);
      await manager.save(income);
      
      // DB-Level Calculation: Increase Account Balance
      await manager.increment(Account, { accountId: income.accountId }, 'balance', income.amount);
      return income;
    });
  }

  async update(id: number, updateIncomeDto: any): Promise<Income> {
    return this.dataSource.transaction(async (manager) => {
      const existingIncome = await manager.findOneBy(Income, { incomeId: id });
      if (!existingIncome) throw new NotFoundException(`Income #${id} not found`);

      const amountDifference = updateIncomeDto.amount - existingIncome.amount;
      const updatedIncome = manager.merge(Income, existingIncome, updateIncomeDto);
      await manager.save(updatedIncome);

      if (amountDifference !== 0) {
        await manager.increment(Account, { accountId: updatedIncome.accountId }, 'balance', amountDifference);
      }

      return updatedIncome;
    });
  }

  async remove(id: number): Promise<void> {
    await this.dataSource.transaction(async (manager) => {
      const income = await manager.findOneBy(Income, { incomeId: id });
      if (!income) throw new NotFoundException(`Income #${id} not found`);

      await manager.remove(income);
      await manager.decrement(Account, { accountId: income.accountId }, 'balance', income.amount);
    });
  }
}