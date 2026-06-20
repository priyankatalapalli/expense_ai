import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Account } from './account.entity';

@Injectable()
export class AccountsService {
  constructor(
    @InjectRepository(Account)
    private accountsRepository: Repository<Account>,
  ) {}

  async create(createAccountDto: any): Promise<Account> {
    const account = this.accountsRepository.create(createAccountDto);
    return this.accountsRepository.save(account);
  }

  async findAll(): Promise<Account[]> {
    return this.accountsRepository.find();
  }

  async update(id: number, updateAccountDto: any): Promise<Account> {
    const account = await this.accountsRepository.preload({
      accountId: id,
      ...updateAccountDto,
    });
    if (!account) {
      throw new NotFoundException(`Account #${id} not found`);
    }
    return this.accountsRepository.save(account);
  }

  async remove(id: number): Promise<void> {
    const account = await this.accountsRepository.findOneBy({ accountId: id });
    if (!account) throw new NotFoundException(`Account #${id} not found`);
    await this.accountsRepository.remove(account);
  }
}