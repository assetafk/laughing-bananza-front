import { STORAGE_KEYS } from './constants';

/**
 * Сохраняет JWT токен в localStorage
 */
export const setToken = (token: string): void => {
  localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, token);
};

/**
 * Получает JWT токен из localStorage
 */
export const getToken = (): string | null => {
  return localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
};

/**
 * Удаляет JWT токен из localStorage
 */
export const removeToken = (): void => {
  localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
};

/**
 * Сохраняет refresh token в localStorage
 */
export const setRefreshToken = (token: string): void => {
  localStorage.setItem(STORAGE_KEYS.REFRESH_TOKEN, token);
};

/**
 * Получает refresh token из localStorage
 */
export const getRefreshToken = (): string | null => {
  return localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
};

/**
 * Проверяет, есть ли сохраненный токен
 */
export const hasToken = (): boolean => {
  return getToken() !== null;
};

