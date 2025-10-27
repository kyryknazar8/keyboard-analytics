import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { KeyEntity } from '../keys/key.entity';
import * as dotenv from 'dotenv';

dotenv.config(); 

export const typeOrmConfig = (): TypeOrmModuleOptions => ({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD, 
  database: process.env.DB_NAME,
  entities: [KeyEntity],
  synchronize: true,
});
