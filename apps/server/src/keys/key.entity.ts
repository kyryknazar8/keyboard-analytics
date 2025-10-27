import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('keys')
export class KeyEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  key: string;

  @Column({ default: 0 })
  count: number;
}
