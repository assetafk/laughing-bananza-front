import api from './api';
import { API_ENDPOINTS } from '../utils/constants';
import { LoginRequest, RegisterRequest, AuthResponse, User, ApiResponse } from '../types';
import { setToken, setRefreshToken } from '../utils/token';

export const authService = {
  /**
   * Вход в систему
   */
  login: async (credentials: LoginRequest): Promise<AuthResponse> => {
    const response = await api.post<ApiResponse<AuthResponse>>(
      API_ENDPOINTS.AUTH.LOGIN,
      credentials
    );
    const { accessToken, refreshToken, user } = response.data.data;
    
    // Сохраняем токены
    setToken(accessToken);
    if (refreshToken) {
      setRefreshToken(refreshToken);
    }
    
    return response.data.data;
  },

  /**
   * Регистрация нового пользователя
   */
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await api.post<ApiResponse<AuthResponse>>(
      API_ENDPOINTS.AUTH.REGISTER,
      data
    );
    const { accessToken, refreshToken, user } = response.data.data;
    
    // Сохраняем токены
    setToken(accessToken);
    if (refreshToken) {
      setRefreshToken(refreshToken);
    }
    
    return response.data.data;
  },

  /**
   * Выход из системы
   */
  logout: async (): Promise<void> => {
    await api.post(API_ENDPOINTS.AUTH.LOGOUT);
  },

  /**
   * Получение текущего пользователя
   */
  getCurrentUser: async (): Promise<User> => {
    const response = await api.get<ApiResponse<User>>(API_ENDPOINTS.AUTH.ME);
    return response.data.data;
  },

  /**
   * Обновление токена
   */
  refreshToken: async (): Promise<AuthResponse> => {
    const response = await api.post<ApiResponse<AuthResponse>>(
      API_ENDPOINTS.AUTH.REFRESH
    );
    const { accessToken, refreshToken, user } = response.data.data;
    
    // Сохраняем новые токены
    setToken(accessToken);
    if (refreshToken) {
      setRefreshToken(refreshToken);
    }
    
    return response.data.data;
  },
};

