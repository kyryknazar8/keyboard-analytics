import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
} from '@nestjs/websockets';
import { Server } from 'socket.io';
import { KeysService } from './keys.service';

@WebSocketGateway({
  cors: {
    origin: '*',
  },
  namespace: '/',
})
export class KeysGateway {
  @WebSocketServer()
  server: Server;

  constructor(private readonly keysService: KeysService) {}

  @SubscribeMessage('keyPressed')
  async handleKeyPress(@MessageBody() data: { key: string }) {
    console.log('📥 Received keyPressed:', data);

    if (!data?.key) return;

    await this.keysService.incrementKeyPress(data.key);
    const stats = await this.keysService.getStats();

    this.server.emit('statsUpdate', stats);
  }
}
