import api from './api';
import { API_ENDPOINTS } from '../utils/constants';
import { Notification, ApiResponse } from '../types';

export const notificationService = {
  /**
   * Получить все уведомления пользователя
   */
  getAllNotifications: async (): Promise<Notification[]> => {
    const response = await api.get<ApiResponse<Notification[]>>(API_ENDPOINTS.NOTIFICATIONS.BASE);
    return response.data.data;
  },

  /**
   * Получить уведомление по ID
   */
  getNotificationById: async (id: string): Promise<Notification> => {
    const response = await api.get<ApiResponse<Notification>>(
      API_ENDPOINTS.NOTIFICATIONS.BY_ID(id)
    );
    return response.data.data;
  },

  /**
   * Отметить уведомление как прочитанное
   */
  markAsRead: async (id: string): Promise<Notification> => {
    const response = await api.patch<ApiResponse<Notification>>(
      API_ENDPOINTS.NOTIFICATIONS.MARK_READ(id)
    );
    return response.data.data;
  },

  /**
   * Отметить все уведомления как прочитанные
   */
  markAllAsRead: async (): Promise<void> => {
    await api.patch(`${API_ENDPOINTS.NOTIFICATIONS.BASE}/read-all`);
  },

  /**
   * Удалить уведомление
   */
  deleteNotification: async (id: string): Promise<void> => {
    await api.delete(API_ENDPOINTS.NOTIFICATIONS.BY_ID(id));
  },
};

