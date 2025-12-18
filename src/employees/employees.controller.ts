import { Controller, Post, Get, Put, Delete, Param, Body, NotFoundException } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { Employee } from './employee.entity';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly service: EmployeesService) {}

  @Post()
  create(@Body() body: Partial<Employee>) {
    return this.service.create(body);
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    const emp = await this.service.findById(id);
    if (!emp) {
      throw new NotFoundException(`Employee with id ${id} not found`);
    }
    return emp;
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() body: Partial<Employee>) {
    const emp = await this.service.findById(id);
    if (!emp) {
      throw new NotFoundException(`Employee with id ${id} not found`);
    }
    return this.service.update(id, body);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    const emp = await this.service.findById(id);
    if (!emp) {
      throw new NotFoundException(`Employee with id ${id} not found`);
    }
    return this.service.remove(id);
  }

  @Get(':id/calc')
  async calculations(@Param('id') id: string) {
    const emp = await this.service.findById(id);
    if (!emp) {
      throw new NotFoundException(`Employee with id ${id} not found`);
    }

    return {
      workedHours: this.service.calculateWorkedHours(emp),
      salary: this.service.calculateSalary(emp),
      tax: this.service.calculateTax(emp),
    };
  }
}
