import {Logger} from '@nestjs/common';
import {
  ConnectedSocket,
  MessageBody,
  OnGatewayConnection,
  SubscribeMessage,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import {Server, Socket} from 'socket.io';

export type VoiceInteractionCreatedPayload = {
  elderId: string;
  transcript: string;
  response: string;
  audioUrl: string | null;
  timestamp: string;
  wellnessSummary: {
    mood: string;
    energy: string;
    activityConcern: boolean;
    summary: string;
  };
};

@WebSocketGateway({
  cors: {origin: '*'},
})
export class RealtimeGateway implements OnGatewayConnection {
  @WebSocketServer()
  server!: Server;

  private readonly logger = new Logger(RealtimeGateway.name);

  handleConnection(client: Socket) {
    this.logger.log(`Socket connected: ${client.id}`);
  }

  @SubscribeMessage('subscribeToElder')
  subscribeToElder(
    @ConnectedSocket() client: Socket,
    @MessageBody() payload: {elderId?: string},
  ) {
    if (!payload?.elderId) return;
    client.join(this.elderRoom(payload.elderId));
  }

  emitVoiceInteraction(payload: VoiceInteractionCreatedPayload) {
    this.server
      .to(this.elderRoom(payload.elderId))
      .emit('voiceInteractionCreated', payload);
    this.server.emit('voiceInteractionCreated', payload);
  }

  private elderRoom(elderId: string) {
    return `elder:${elderId}`;
  }
}
