import axios from 'axios';
import { Api } from './generated/Api';

export const mockOnly = import.meta.env.VITE_MOCK_ONLY === 'true';
const config = { baseURL: '/', withCredentials: true, timeout: 8000 };
export const accountApi = axios.create(config);
export const patternsApi = new Api(config).api;

export function apiError(error: unknown) {
  if (axios.isAxiosError(error)) {
    const detail: unknown = error.response?.data?.detail;
    if (typeof detail === 'string') return detail;
    if (error.response?.status === 422) return 'Проверьте значения полей формы.';
    if (!error.response) return 'Сервис временно недоступен.';
  }
  return error instanceof Error ? error.message : 'Запрос не выполнен.';
}

export function canUseMocks(error: unknown) {
  if (!axios.isAxiosError(error) || axios.isCancel(error)) return false;
  const status = error.response?.status;
  return status === undefined || status === 502 || status === 503 || status === 504;
}

export function mediaSource(source: string | null) {
  if (!source) return null;
  if (source.startsWith('/mock/')) return `${import.meta.env.BASE_URL}${source.slice(1)}`;
  try {
    const url = new URL(source);
    const origins = ['http://localhost:9000', 'http://127.0.0.1:9000', import.meta.env.VITE_MINIO_ORIGIN];
    if (origins.includes(url.origin) && url.pathname.startsWith('/load-patterns/')) {
      return `/s3${url.pathname}${url.search}`;
    }
  } catch {
    return source;
  }
  return source;
}
