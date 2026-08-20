import { createContext, useContext, useEffect, useState } from 'react';
import { authService } from '../services/auth.service';
import { errorMessage } from '../services/api';
import type { User } from '../types';

type AuthContextValue = { user: User | null; loading: boolean; login: (email: string, password: string) => Promise<void>; register: (name: string, email: string, password: string) => Promise<void>; logout: () => Promise<void> };
const AuthContext = createContext<AuthContextValue | null>(null);
export function AuthProvider({ children }: { children: React.ReactNode }) { const [user, setUser] = useState<User | null>(null); const [loading, setLoading] = useState(true); useEffect(() => { authService.me().then(setUser).catch(() => setUser(null)).finally(() => setLoading(false)); }, []); const login = async (email: string, password: string) => { await authService.login({ email, password }); setUser(await authService.me()); }; const register = async (name: string, email: string, password: string) => { await authService.register({ name, email, password }); setUser(await authService.me()); }; const logout = async () => { try { await authService.logout(); } finally { setUser(null); } }; return <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>; }
export const useAuth = () => { const context = useContext(AuthContext); if (!context) throw new Error('useAuth must be used inside AuthProvider'); return context; };
export { errorMessage };
