import api from './api';

const STORAGE_KEY = 'restaurant_user';

export const login = async ({ email, role }) => {
  const response = await api.post('/auth/login', { email, role });
  const user = response.data;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  return user;
};

export const logout = () => {
  localStorage.removeItem(STORAGE_KEY);
};

export const getStoredUser = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
};
