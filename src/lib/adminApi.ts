import { createApiClient } from './createApiClient';

const client = createApiClient({ tokenKey: 'adminToken', loginPath: '/admin/login' });

export const adminApiFetch = client.fetch;
export const saveAdminToken = client.saveToken;
export const getAdminToken = client.getToken;
