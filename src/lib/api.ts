import { createApiClient } from './createApiClient';

const client = createApiClient({ tokenKey: 'token', loginPath: '/login' });

export const apiFetch = client.fetch;
export const saveToken = client.saveToken;
export const getToken = client.getToken;
