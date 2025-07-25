import axios from 'axios';
import { API_URL } from '../config/config';

axios.defaults.baseURL = API_URL;
axios.defaults.withCredentials = true;

export const register = async (data: FormData) => {
  if(!data.get('alias')) throw new Error('Alias is required');
  if(!data.get('email')) throw new Error('Email is required');
  if(!data.get('password')) throw new Error('Password is required');
  try {
    const response = await axios.post('/auth/register',
      data,
      {
        headers: { 'Content-Type': 'multipart/form-data' }
      }
    );
    return response.data;

  } catch (error) {
    console.log('Registration failed:', error);
    throw new Error('Registration failed');
  }
};

export const currentUser = async () => {
  try{
    const response = await axios.get('/auth/current-user');
    return response.data;
  } catch (error) {
    console.log('Current user failed: ' , error);
    throw new Error('Current user failed');
  }
};

export const login = async (email: string, password: string) => {
  if (!email) throw new Error('Email is required');
  if (!password) throw new Error('Password is required');
  try {
    const response = await axios.post('/auth/login',{ email, password });
    if(!response.data) throw new Error('Login failed with status code: ' + response.status);
    return response.data;
  } catch (error) {
    console.log('Login failed:', error);
    throw new Error('Login failed');
  }
};

export const logout = async () => {
  try {
    await axios.post('/auth/logout');
  } catch (error) {
    console.log('Logout failed:', error);
    throw new Error('Logout failed');
  }
};