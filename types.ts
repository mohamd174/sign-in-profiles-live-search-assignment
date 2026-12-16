export interface User { id: string; _id?: string; name: string; email: string; profile?: { bio?: string; location?: string; avatarUrl?: string }; skills?: string[]; }
export interface AuthResponse { user: User; accessToken: string; }
