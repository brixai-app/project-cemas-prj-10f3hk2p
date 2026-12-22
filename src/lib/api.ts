import type { ApiResponse, ArchiveQuery, OpStudy } from '@/types';

const API_BASE = '/api/op-studies';

const normalizeQuery = (query: ArchiveQuery = {}): string => {
  const params = new URLSearchParams();
  const category = query?.category ?? 'All';
  const channel = query?.channel ?? 'All';
  const search = query?.query?.trim() ?? '';

  if (category && category !== 'All') params.set('category', category);
  if (channel && channel !== 'All') params.set('channel', channel);
  if (search) params.set('query', search);

  const qs = params.toString();
  return qs ? `${API_BASE}?${qs}` : API_BASE;
};

const normalizeError = (error: unknown): string => {
  if (error instanceof Error) return error.message || 'Request failed';
  if (typeof error === 'string' && error.trim()) return error;
  return 'Request failed';
};

const fetchJson = async <T,>(url: string, init?: RequestInit): Promise<ApiResponse<T>> => {
  try {
    const response = await fetch(url, {
      headers: { Accept: 'application/json', ...(init?.headers ?? {}) },
      ...init,
    });

    const payload = (await response.json().catch(() => null)) as ApiResponse<T> | null;
    if (!response.ok) {
      return { ok: false, data: (payload?.data ?? null) as T, error: payload?.error ?? response.statusText ?? 'Request failed' };
    }

    return {
      ok: true,
      data: (payload?.data ?? null) as T,
      message: payload?.message ?? null,
    };
  } catch (error) {
    return { ok: false, data: null as T, error: normalizeError(error) };
  }
};

export async function fetchOpStudies(query: ArchiveQuery = {}): Promise<ApiResponse<OpStudy[]>> {
  return fetchJson<OpStudy[]>(normalizeQuery(query));
}

export async function fetchOpStudyBySlug(slug = ''): Promise<ApiResponse<OpStudy | null>> {
  const safeSlug = slug?.trim() ?? '';
  if (!safeSlug) return { ok: false, data: null, error: 'Missing study slug' };
  return fetchJson<OpStudy | null>(`${API_BASE}/${encodeURIComponent(safeSlug)}`);
}

export async function fetchFeaturedOpStudies(): Promise<ApiResponse<OpStudy[]>> {
  return fetchJson<OpStudy[]>(`${API_BASE}?featured=1`);
}

export const api = {
  fetchOpStudies,
  fetchOpStudyBySlug,
  fetchFeaturedOpStudies,
};

export default api;