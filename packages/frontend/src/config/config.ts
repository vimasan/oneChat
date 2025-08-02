const {
  VITE_URL,
  VITE_PORT
} = import.meta.env;

export const URL = `${VITE_URL}:${VITE_PORT}`;
export const API_URL = `${URL}/api`;
export const IMAGE_DEFAULT = `${URL}/uploads/avatar-default.png`;