import { OnGatewayConnection } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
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
export declare class RealtimeGateway implements OnGatewayConnection {
    server: Server;
    private readonly logger;
    handleConnection(client: Socket): void;
    subscribeToElder(client: Socket, payload: {
        elderId?: string;
    }): void;
    emitVoiceInteraction(payload: VoiceInteractionCreatedPayload): void;
    private elderRoom;
}
