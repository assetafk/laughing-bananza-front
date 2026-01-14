import api from './api';
import { API_ENDPOINTS } from '../utils/constants';
import { Post, CreatePostRequest, ApiResponse } from '../types';

export const postService = {
  /**
   * Получить все посты
   */
  getAllPosts: async (): Promise<Post[]> => {
    const response = await api.get<ApiResponse<Post[]>>(API_ENDPOINTS.POSTS.BASE);
    return response.data.data;
  },

  /**
   * Получить пост по ID
   */
  getPostById: async (id: string): Promise<Post> => {
    const response = await api.get<ApiResponse<Post>>(API_ENDPOINTS.POSTS.BY_ID(id));
    return response.data.data;
  },

  /**
   * Создать новый пост
   */
  createPost: async (data: CreatePostRequest): Promise<Post> => {
    const response = await api.post<ApiResponse<Post>>(API_ENDPOINTS.POSTS.BASE, data);
    return response.data.data;
  },

  /**
   * Обновить пост
   */
  updatePost: async (id: string, data: Partial<CreatePostRequest>): Promise<Post> => {
    const response = await api.put<ApiResponse<Post>>(API_ENDPOINTS.POSTS.BY_ID(id), data);
    return response.data.data;
  },

  /**
   * Удалить пост
   */
  deletePost: async (id: string): Promise<void> => {
    await api.delete(API_ENDPOINTS.POSTS.BY_ID(id));
  },

  /**
   * Получить посты пользователя
   */
  getPostsByUser: async (userId: string): Promise<Post[]> => {
    const response = await api.get<ApiResponse<Post[]>>(API_ENDPOINTS.POSTS.BY_USER(userId));
    return response.data.data;
  },
};

