import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { Expense } from './expense.entity';
import { Account } from './account.entity';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense)
    private expensesRepository: Repository<Expense>,
    private dataSource: DataSource,
  ) {}

  async create(createExpenseDto: any): Promise<Expense> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const expense = queryRunner.manager.create(Expense, createExpenseDto);
      await queryRunner.manager.save(expense);

      // DB-Level Calculation: Decrease Account Balance
      await queryRunner.manager.decrement(Account, { accountId: expense.accountId }, 'balance', expense.amount);

      await queryRunner.commitTransaction();
      return expense;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async update(id: number, updateExpenseDto: any): Promise<Expense> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const existingExpense = await queryRunner.manager.findOneBy(Expense, { expenseId: id });
      if (!existingExpense) throw new NotFoundException(`Expense #${id} not found`);

      // Calculate difference to adjust DB balance accurately
      const amountDifference = updateExpenseDto.amount - existingExpense.amount;

      const updatedExpense = queryRunner.manager.merge(Expense, existingExpense, updateExpenseDto);
      await queryRunner.manager.save(updatedExpense);

      if (amountDifference !== 0) {
        // If the new expense amount is higher, we decrement the balance further.
        await queryRunner.manager.decrement(Account, { accountId: updatedExpense.accountId }, 'balance', amountDifference);
      }

      await queryRunner.commitTransaction();
      return updatedExpense;
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async remove(id: number): Promise<void> {
    // When an expense is deleted, we must refund the account balance
    await this.dataSource.transaction(async (manager) => {
      const expense = await manager.findOneBy(Expense, { expenseId: id });
      if (!expense) throw new NotFoundException(`Expense #${id} not found`);

      await manager.remove(expense);
      // DB-Level Calculation: Restore Account Balance
      await manager.increment(Account, { accountId: expense.accountId }, 'balance', expense.amount);
    });
  }
}