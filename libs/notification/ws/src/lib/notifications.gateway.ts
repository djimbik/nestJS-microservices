import {
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets'
import {Server} from 'socket.io'
import * as console from "node:console";

@WebSocketGateway({
  cors: {
    origin: '*',
  },
})
export class NotificationsGateway {
  @WebSocketServer()
  server!: Server

  // от сервера на клиент
  sendToUser(userId: string, message: string) {
    this.server.to(userId).emit('notification', {message})
    const rooms = this.server.sockets.adapter.rooms;
    const isUserConnected = rooms.has(userId);

    console.log(`📤 WS-сообщение для userId=${userId}: "${message}"`);
    if (!isUserConnected) {
      console.warn(`⚠️ Внимание: комната с userId=${userId} отсутствует. Клиент, возможно, не подключён`);
    }

  }

  // Привязка клиента к его userId (в будущем — через handshake)
  handleConnection(client: any) {
    const userId = client.handshake.query.userId as string
    if (userId) {
      client.join(userId) // создаём room с userId
      console.log(`🟢 Клиент подключён, userId = ${userId}`)
    } else {
      console.log('⚠️ Подключение без userId')
    }
  }

  handleDisconnect(client: any) {
    console.log(`🔌 Клиент отключён`)
  }
}
