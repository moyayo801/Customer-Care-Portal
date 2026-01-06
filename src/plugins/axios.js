import axios from 'axios';
import store from '@/store';
import router from '@/router/index'

const axiosInstance = axios.create({
  baseURL: 'https://api.kuntacloud.dz/', 
  //baseURL:'http://127.0.0.1:8000/'
});

const baseURL = 'https://api.kuntacloud.dz';
//const baseURL = 'http://127.0.0.1:8000';

axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = store.state.tokens.accessToken; 
    if (accessToken) {
      return config; 
    }
    return config; 
  },
  (error) => {
    return Promise.reject(error);
  }
);

let isRefreshing = false;//A flag to track if a token refresh is currently in progress to prevent multiple refresh attempts.
let refreshSubscribers = [];//An array to hold functions that will be called once the token refresh completes. 

axiosInstance.interceptors.response.use(
  (res) => res, 

  async (err) => {

    const originalConfig = err.config;

    // If there is no error response (e.g., network error) or the failed request is for login, the error is rejected without further processing.

    if (!err.response || originalConfig.url === `${baseURL}/accounts/login/`) {
      return Promise.reject(err);
    }

    if (err.response.status === 401) {

      // If the failed request was for refreshing the token, handleLogout is called to clear tokens and log the user out

      if (originalConfig.url === `${baseURL}/accounts/token/refresh/`) {
        handleLogout();
        return Promise.reject(err);
      }

      const refreshToken = store.state.tokens.refreshToken;

      //If the refresh token is missing or expired, handleLogout is called, and the error is rejected.

      if (!refreshToken || isTokenExpired(refreshToken)) {
        console.error('Refresh token missing or expired. Logging out.');
        handleLogout();
        return Promise.reject(err);
      }

      //If a refresh is already in progress, new requests wait for it to complete by subscribing with a callback function
      // that retries the original request when the new token is available.

      if (isRefreshing) {
        return new Promise((resolve) => {
          subscribeTokenRefresh((token) => {
            originalConfig.headers.Authorization = `Bearer ${token}`;
            resolve(axiosInstance(originalConfig));
          });
        });
      }

      isRefreshing = true;

      // Updates the store with the new tokens and retries the failed request with the new access token.

      try {

        const response = await axios.post(`${baseURL}/accounts/token/refresh/`, { refresh: refreshToken });
        const { access: newAccessToken, refresh: newRefreshToken } = response.data;

        store.commit('tokens/setTokens', { accessToken: newAccessToken, refreshToken: newRefreshToken });
        originalConfig.headers.Authorization = `Bearer ${newAccessToken}`;
        onRefreshed(newAccessToken);
        return axiosInstance(originalConfig); // Retry the original request
      } catch (refreshError) {
        console.error('Token refresh failed:', refreshError);
        handleLogout(); // Log out and redirect to login
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(err); // Reject other errors
  }
);

function subscribeTokenRefresh(cb) {
  refreshSubscribers.push(cb);
}

function onRefreshed(newAccessToken) {
  refreshSubscribers.forEach((cb) => cb(newAccessToken));
  refreshSubscribers = [];
}

//Decodes the token payload and checks if the current time is past the token's expiration.
function isTokenExpired(token) {
  const payload = JSON.parse(atob(token.split('.')[1]));
  return Date.now() >= payload.exp * 1000;
}

function handleLogout() {
  store.commit('tokens/clearTokens');
  store.commit('user/clearUserInfo');
  store.commit('cart/clearCart');
  router.replace({ name: 'login' });
  //alert('Your session has expired. Please log in again.');
}


export default axiosInstance;
