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

  create(data: Partial<Employee>) {
    const employee = this.employeeRepo.create(data);
    return this.employeeRepo.save(employee);
  }

  findById(id: string) {
    return this.employeeRepo.findOneBy({ id });
  }

  findAll() {
    return this.employeeRepo.find();
  }

  async update(id: string, data: Partial<Employee>) {
    await this.employeeRepo.update({ id }, data);
    return this.findById(id);
  }

  remove(id: string) {
    return this.employeeRepo.delete({ id });
  }

  calculateWorkedHours(employee: Employee): number {
    const diff = employee.endTime.getTime() - employee.startTime.getTime();
    return diff / (1000 * 60 * 60); // heures
  }

  calculateSalary(employee: Employee): number {
    const hours = this.calculateWorkedHours(employee);
    return hours * employee.hourlyRate;
  }

  calculateTax(employee: Employee): number {
    const salary = this.calculateSalary(employee);
    return salary * 0.09;
  }
}
