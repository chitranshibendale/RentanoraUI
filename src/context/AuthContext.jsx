import {
    createContext,
    useContext,
    useEffect,
    useState,
} from 'react';

import {
    getCurrentUser,
    signIn,
    signOut
} from '../services/authService.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        let active = true;

        async function restoreSession() {
            try {
                const currentUser = await getCurrentUser();

                if (active) {
                    setUser(existingUser => existingUser ?? currentUser);
                }
            } catch {
                // No authenticated user could be loaded.
                // Leave any subsequently established login unchanged.
            } finally {
                if (active) {
                    setIsLoading(false);
                }
            }
        }

        restoreSession();

        return () => {
            active = false;
        };
    }, []);

    async function login(email, password) {
        const currentUser = await signIn(email, password);
        setUser(currentUser);
        return currentUser;
    }

    async function refreshUser() {
        const currentUser = await getCurrentUser();
        setUser(currentUser);
        return currentUser;
    }

    async function logout() {
        await signOut();
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, isLoading, login, logout, refreshUser }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (context === null) {
        throw new Error('useAuth must be used inside AuthProvider.');
    }

    return context;
}