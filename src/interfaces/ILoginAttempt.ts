export interface ILoginAttempt {
    id: number;
    ip: string;
    username: string;
    attemptTime: number;
    success: number;
}
