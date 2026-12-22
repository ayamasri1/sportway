export type AppRole = 'admin' | 'customer';

export interface UserRole {
    id: string;
    user_id: string;
    role: AppRole;
    created_at: string;
}
