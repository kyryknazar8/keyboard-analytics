import { Controller, Get, Post, Delete } from '@nestjs/common';
import { KeysService } from './keys.service';

@Controller('keys')
export class KeysController {
  constructor(private readonly keysService: KeysService) {}

  @Get('stats')
  async getStats() {
    return this.keysService.getStats();
  }

  @Get(':key/count')
  async getKeyCount(key: string) {
    return this.keysService.getKeyCount(key);
  }

  @Delete('clear')
  async clearStats() {
    await this.keysService.clearAll();
    return { message: 'Statistics cleared' };
  }
}
