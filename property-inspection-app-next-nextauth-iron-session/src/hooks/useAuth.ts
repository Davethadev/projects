import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { setCookie, deleteCookie } from 'cookies-next';

export function useAuth() {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        checkAuthStatus();
    }, []);

    const checkAuthStatus = async () => {
        try {
            const response = await axios.get('/api/user');
            setUser(response.data.user);
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const login = async (email: string, password: string) => {
        try {
            const response = await axios.post('/api/login', { email, password });
            setUser(response.data.user);
            setCookie('logged-in', 'true', { maxAge: 60 * 60 * 24 * 30 }); // 30 days
            router.push(getRedirectPath(response.data.user.role));
        } catch (error) {
            throw new Error('Invalid credentials');
        }
    };

    const logout = async () => {
        await axios.get('/api/logout');
        setUser(null);
        deleteCookie('logged-in');
        router.push('/login');
    };

    const getRedirectPath = (role: number) => {
        switch (role) {
            case 4:
                return '/admin/dashboard';
            case 3:
                return '/dashboard';
            default:
                return '/home';
        }
    };

    return { user, loading, login, logout };
}