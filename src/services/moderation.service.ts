import api from './api';
import { API_ENDPOINTS } from '../utils/constants';
import { Report, ApiResponse } from '../types';

export const moderationService = {
  /**
   * Получить все отчеты
   */
  getAllReports: async (): Promise<Report[]> => {
    const response = await api.get<ApiResponse<Report[]>>(API_ENDPOINTS.MODERATION.REPORTS);
    return response.data.data;
  },

  /**
   * Получить отчет по ID
   */
  getReportById: async (id: string): Promise<Report> => {
    const response = await api.get<ApiResponse<Report>>(API_ENDPOINTS.MODERATION.BY_ID(id));
    return response.data.data;
  },

  /**
   * Создать отчет
   */
  createReport: async (data: {
    reportedContentId: string;
    contentType: 'post' | 'comment' | 'user';
    reason: string;
  }): Promise<Report> => {
    const response = await api.post<ApiResponse<Report>>(API_ENDPOINTS.MODERATION.REPORTS, data);
    return response.data.data;
  },

  /**
   * Обновить статус отчета
   */
  updateReportStatus: async (
    id: string,
    status: 'pending' | 'reviewed' | 'resolved' | 'dismissed'
  ): Promise<Report> => {
    const response = await api.patch<ApiResponse<Report>>(
      API_ENDPOINTS.MODERATION.BY_ID(id),
      { status }
    );
    return response.data.data;
  },
};

