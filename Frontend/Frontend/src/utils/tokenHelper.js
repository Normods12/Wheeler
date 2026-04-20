const TOKEN_KEY = "token";
const REFRESH_TOKEN_KEY = "refreshToken";
const USER_KEY = "user";

// save token
export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

// get token
export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY);
};

// remove token
export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(REFRESH_TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};