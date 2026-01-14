// User types
export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

// Auth types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken?: string;
  user: User;
}

// Post types
export interface Post {
  id: string;
  title: string;
  content: string;
  authorId: string;
  author?: User;
  mediaIds?: string[];
  media?: Media[];
  createdAt: string;
  updatedAt: string;
}

export interface CreatePostRequest {
  title: string;
  content: string;
  mediaIds?: string[];
}

// Media types
export interface Media {
  id: string;
  url: string;
  type: 'image' | 'video' | 'audio';
  filename: string;
  size: number;
  uploadedBy: string;
  createdAt: string;
}

// Notification types
export interface Notification {
  id: string;
  userId: string;
  type: string;
  message: string;
  read: boolean;
  createdAt: string;
}

// Moderation types
export interface Report {
  id: string;
  reportedContentId: string;
  contentType: 'post' | 'comment' | 'user';
  reason: string;
  reportedBy: string;
  status: 'pending' | 'reviewed' | 'resolved' | 'dismissed';
  createdAt: string;
}

// API Response types
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface ApiError {
  message: string;
  statusCode: number;
  errors?: Record<string, string[]>;
}

