import { createStore } from 'vuex';
import tokens from './tokens';
import user from './user';
import cart from './cart';

const store = createStore({
  modules: {
    tokens,
    user,
    cart
  },
});

export default store;
