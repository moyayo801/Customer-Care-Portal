const state = {
  id: localStorage.getItem('id') || null,
  firstName: localStorage.getItem('firstName') || null,
  lastName: localStorage.getItem('lastName') || null,
  email: localStorage.getItem('email') || null,
  phone_number:localStorage.getItem('phone_number') || null,
  createdAt: localStorage.getItem('createdAt') || null,  // New created_at field
  isLoggedIn: JSON.parse(localStorage.getItem('isLoggedIn')) || false,
  language: localStorage.getItem('language') || 'fr',
};

const mutations = {
  setUserInfo(state, { id, firstName, lastName, email,phone_number, createdAt }) {
    state.id = id;
    state.firstName = firstName;
    state.lastName = lastName;
    state.email = email;
    state.phone_number=phone_number;
    state.createdAt = createdAt;  // Set created_at value
    state.isLoggedIn = true;

    localStorage.setItem('id', id);
    localStorage.setItem('firstName', firstName);
    localStorage.setItem('lastName', lastName);
    localStorage.setItem('phone_number', phone_number);
    localStorage.setItem('email', email);
    localStorage.setItem('createdAt', createdAt);  // Store created_at in localStorage
    localStorage.setItem('isLoggedIn', true);
  },
  clearUserInfo(state) {
    state.id = null;
    state.firstName = null;
    state.lastName = null;
    state.email = null;
    state.createdAt = null;  // Clear created_at
    state.isLoggedIn = false;
    state.phone_number=null;

    localStorage.removeItem('id');
    localStorage.removeItem('firstName');
    localStorage.removeItem('lastName');
    localStorage.removeItem('phone_number');
    localStorage.removeItem('email');
    localStorage.removeItem('createdAt');  // Remove created_at from localStorage
    localStorage.setItem('isLoggedIn', false);
  },
  setLanguage(state, language) {
    state.language = language;
    localStorage.setItem('language', language); // Store language in localStorage
  }
};

const actions = {
  async fetchUserInfo({ commit }) {
    try {
      const response = await axios.get('https://api.kuntacloud.dz/user/profile');
      const { id, firstName, lastName, email, created_at,phone_number } = response.data; // Include created_at from API response
      commit('setUserInfo', { id, firstName, lastName, email, phone_number,createdAt: created_at });
    } catch (error) {
      console.error('Error fetching user info:', error);
    }
  },
  updateLanguage({ commit }, language) {
    commit('setLanguage', language);
  }
};

const getters = {
  getUserInfo: (state) => ({
    id: state.id,
    firstName: state.firstName,
    lastName: state.lastName,
    email: state.email,
    phone_number:state.phone_number,
    createdAt: state.createdAt,  // Include created_at in the getter
  }),
  isLoggedIn: (state) => state.isLoggedIn,
  id: (state) => state.id,
  language: (state) => state.language,
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters,
};
