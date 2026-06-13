export declare class CreateWellnessCheckinDto {
    userId: string;
    prompt: string;
    response?: string;
    period: 'morning' | 'afternoon' | 'evening' | 'custom';
}
