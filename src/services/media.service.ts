import api from './api';
import { API_ENDPOINTS } from '../utils/constants';
import { Media, ApiResponse } from '../types';

export const mediaService = {
  /**
   * Загрузить медиа файл
   */
  uploadMedia: async (file: File): Promise<Media> => {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post<ApiResponse<Media>>(
      API_ENDPOINTS.MEDIA.UPLOAD,
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );
    return response.data.data;
  },

  /**
   * Получить медиа по ID
   */
  getMediaById: async (id: string): Promise<Media> => {
    const response = await api.get<ApiResponse<Media>>(API_ENDPOINTS.MEDIA.BY_ID(id));
    return response.data.data;
  },

  /**
   * Получить все медиа
   */
  getAllMedia: async (): Promise<Media[]> => {
    const response = await api.get<ApiResponse<Media[]>>(API_ENDPOINTS.MEDIA.BASE);
    return response.data.data;
  },

  /**
   * Удалить медиа
   */
  deleteMedia: async (id: string): Promise<void> => {
    await api.delete(API_ENDPOINTS.MEDIA.BY_ID(id));
  },
};

