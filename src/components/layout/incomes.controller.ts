import { Controller, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { IncomesService } from './incomes.service';

@Controller('incomes')
export class IncomesController {
  constructor(private readonly incomesService: IncomesService) {}

  @Post()
  create(@Body() createIncomeDto: any) {
    return this.incomesService.create(createIncomeDto);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateIncomeDto: any) {
    return this.incomesService.update(+id, updateIncomeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.incomesService.remove(+id);
  }
}