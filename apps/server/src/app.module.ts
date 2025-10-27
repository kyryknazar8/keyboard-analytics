import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { KeysModule } from './keys/keys.module';
import { typeOrmConfig } from './common/config';

@Module({
  imports: [
    TypeOrmModule.forRoot(typeOrmConfig()),
    KeysModule,
  ],
})
export class AppModule {}
