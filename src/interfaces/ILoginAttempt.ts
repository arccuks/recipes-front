export interface ILoginAttempt {
    id: number;
    ip: string;
    username: string;
    attemptTime: Date;
    success: number;
    method: string;
}
