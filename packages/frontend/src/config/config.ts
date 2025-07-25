const {
  VITE_URL
} = import.meta.env;

export const URL = VITE_URL;
export const API_URL = `${URL}/api`;
export const IMAGE_DEFAULT = `${URL}/uploads/avatar-default.png`;