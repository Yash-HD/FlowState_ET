import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react';
import { type AppUser, type UserRole, DEMO_USERS } from '../types/user';

const AUTH_STORAGE_KEY = 'ads-ey-auth-user';

interface AuthContextType {
    user: AppUser | null;
    isAuthenticated: boolean;
    isLoading: boolean;
    login: (role: UserRole) => void;
    logout: () => void;
    switchRole: (role: UserRole) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function loadStoredUser(): AppUser | null {
    try {
        const stored = sessionStorage.getItem(AUTH_STORAGE_KEY);
        if (stored) return JSON.parse(stored);
    } catch { /* ignore */ }
    return null;
}

export function AuthProvider({ children }: { children: ReactNode }) {
    const [appUser, setAppUser] = useState<AppUser | null>(loadStoredUser);
    const [isLoading, setIsLoading] = useState(false);

    // Persist auth state so it survives re-mounts (e.g. ErrorBoundary resets)
    useEffect(() => {
        if (appUser) {
            sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(appUser));
        } else {
            sessionStorage.removeItem(AUTH_STORAGE_KEY);
        }
    }, [appUser]);

    const login = useCallback((role: UserRole) => {
        setIsLoading(true);
        setTimeout(() => {
            setAppUser(DEMO_USERS[role]);
            setIsLoading(false);
        }, 400);
    }, []);

    const logout = useCallback(() => {
        setAppUser(null);
    }, []);

    const switchRole = useCallback((role: UserRole) => {
        setIsLoading(true);
        setTimeout(() => {
            const demoDefaults = DEMO_USERS[role].metadata;
            setAppUser((prev) =>
                prev
                    ? { ...prev, role, metadata: { ...demoDefaults } }
                    : DEMO_USERS[role]
            );
            setIsLoading(false);
        }, 400);
    }, []);

    return (
        <AuthContext.Provider
            value={{
                user: appUser,
                isAuthenticated: !!appUser,
                isLoading,
                login,
                logout,
                switchRole,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
