import { useAuthStore } from '@/lib/store';
import { api } from '@/lib/api';
import { useRouter } from 'next/navigation';

export function useAuth() {
  const { user, token, isAuthenticated, login, logout: storeLogout } = useAuthStore();
  const router = useRouter();

  const loginUser = async (email: string, password: string) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const { user, token } = response.data;
      login(user, token);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.response?.data?.message || 'Login failed' };
    }
  };

  const registerUser = async (data: {
    email: string;
    password: string;
    name: string;
    role: string;
    university?: string;
    studentId?: string;
  }) => {
    try {
      const response = await api.post('/auth/register', data);
      const { user, token } = response.data;
      login(user, token);
      return { success: true };
    } catch (error: any) {
      return { success: false, error: error.response?.data?.message || 'Registration failed' };
    }
  };

  const logoutUser = () => {
    storeLogout();
    router.push('/auth/login');
  };

  return {
    user,
    token,
    isAuthenticated,
    login: loginUser,
    register: registerUser,
    logout: logoutUser,
  };
}
