import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { KeyEntity } from './key.entity';

@Injectable()
export class KeysService implements OnModuleInit, OnModuleDestroy {
  constructor(
    @InjectRepository(KeyEntity)
    private readonly keyRepo: Repository<KeyEntity>,
  ) {}

  private keyBuffer: Map<string, number> = new Map();
  private flushInterval: NodeJS.Timeout;

  async onModuleInit() {
    this.flushInterval = setInterval(() => this.flushBuffer(), 1000);
  }

  async onModuleDestroy() {
    clearInterval(this.flushInterval);
    await this.flushBuffer();
  }

  async incrementKeyPress(key: string) {
    const current = this.keyBuffer.get(key) || 0;
    this.keyBuffer.set(key, current + 1);
  }

private async flushBuffer() {
  if (this.keyBuffer.size === 0) return;

  const updates = Array.from(this.keyBuffer.entries());
  this.keyBuffer.clear();

  for (const [key, count] of updates) {
    await this.keyRepo
      .createQueryBuilder()
      .insert()
      .into(KeyEntity)
      .values({ key, count })
      .onConflict(`("key") DO UPDATE SET count = "keys"."count" + EXCLUDED.count`)
      .setParameters({ key, count })
      .execute();
  }
}

  async getStats() {
    return await this.keyRepo.find({
      order: { count: 'DESC' },
    });
  }

  async getKeyCount(key: string) {
    const record = await this.keyRepo.findOne({ where: { key } });
    return record ?? { key, count: 0 };
  }

  async clearAll() {
    await this.keyRepo.clear();
  }
}
