import { Entity, ObjectIdColumn, Column, BeforeInsert, BeforeUpdate } from 'typeorm';

@Entity()
export class Employee {
  @ObjectIdColumn()
  id: string;

  @Column()
  startTime: Date;

  @Column()
  endTime: Date;

  @Column()
  hourlyRate: number;

  @BeforeInsert()
  @BeforeUpdate()
  validateDates() {
    if (this.startTime >= this.endTime) {
      throw new Error('startTime must be before endTime');
    }
  }
}
