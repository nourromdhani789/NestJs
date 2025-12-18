// src/employees/employees.controller.ts
import { Controller, Post, Get, Put, Delete, Param, Body, NotFoundException } from '@nestjs/common';
import { EmployeesService } from './employees.service';
import { Employee } from './employee.entity';

@Controller('employees')
export class EmployeesController {
  constructor(private readonly service: EmployeesService) {}

  // 1️⃣ Insert Employee
  @Post()
  create(@Body() body: Partial<Employee>) {
    return this.service.create(body);
  }

  // 3️⃣ Get Employee By Id
  @Get(':id')
  async findById(@Param('id') id: string) {
    const emp = await this.service.findById(id);
    if (!emp) {
      throw new NotFoundException(`Employee with id ${id} not found`);
    }
    return emp;
  }

  // 4️⃣ Get All Employees
  @Get()
  findAll() {
    return this.service.findAll();
  }

  // 5️⃣ Update Employee
  @Put(':id')
  async update(@Param('id') id: string, @Body() body: Partial<Employee>) {
    const emp = await this.service.findById(id);
    if (!emp) {
      throw new NotFoundException(`Employee with id ${id} not found`);
    }
    return this.service.update(id, body);
  }

  // 6️⃣ Remove Employee
  @Delete(':id')
  async remove(@Param('id') id: string) {
    const emp = await this.service.findById(id);
    if (!emp) {
      throw new NotFoundException(`Employee with id ${id} not found`);
    }
    return this.service.remove(id);
  }

  // 🔹 7️⃣, 8️⃣, 9️⃣: Calculations (Worked Hours, Salary, Tax)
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
