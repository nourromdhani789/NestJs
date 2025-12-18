// src/employees/employees.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MongoRepository } from 'typeorm';
import { Employee } from './employee.entity';

@Injectable()
export class EmployeesService {
  constructor(
    @InjectRepository(Employee)
    private readonly employeeRepo: MongoRepository<Employee>,
  ) {}

  // 1️⃣ Insert Employee
  create(data: Partial<Employee>) {
    const employee = this.employeeRepo.create(data);
    return this.employeeRepo.save(employee);
  }

  // 3️⃣ Get Employee By Id
  findById(id: string) {
    return this.employeeRepo.findOneBy({ id });
  }

  // 4️⃣ Get All Employees
  findAll() {
    return this.employeeRepo.find();
  }

  // 5️⃣ Update Employee
  async update(id: string, data: Partial<Employee>) {
    await this.employeeRepo.update({ id }, data);
    return this.findById(id);
  }

  // 6️⃣ Remove Employee
  remove(id: string) {
    return this.employeeRepo.delete({ id });
  }

  // 7️⃣ Calculate Worked Hours
  calculateWorkedHours(employee: Employee): number {
    const diff = employee.endTime.getTime() - employee.startTime.getTime();
    return diff / (1000 * 60 * 60); // heures
  }

  // 8️⃣ Calculate Salary
  calculateSalary(employee: Employee): number {
    const hours = this.calculateWorkedHours(employee);
    return hours * employee.hourlyRate;
  }

  // 9️⃣ Calculate Tax (9%)
  calculateTax(employee: Employee): number {
    const salary = this.calculateSalary(employee);
    return salary * 0.09;
  }
}
