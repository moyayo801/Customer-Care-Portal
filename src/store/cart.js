const state = {

  cart: [],

  cartTotal: 0,

};

 

const mutations = {

  // Initialize the cart and total from local storage

  initialiseStore(state) {

    const storedCart = localStorage.getItem('cart');

    const storedCartTotal = localStorage.getItem('cartTotal');

 

    if (storedCart) {

      state.cart = JSON.parse(storedCart);

    }

 

    if (storedCartTotal) {

      state.cartTotal = parseFloat(storedCartTotal);

    }

  },

 

  // Add or remove an item from the cart

  addRemoveCart(state, payload) {

    const existingItem = state.cart.find(item => item.id === payload.product.id);

    if (payload.toAdd) {

      if (payload.orderid) {

        state.cart= [];
        
        if (payload.product.service_set[0].is_yearly==true) {

          const newItem = { ...payload.product, qty: payload.qty, orderid:payload.orderid };
          state.cart.push(newItem);

        } else {

          const newItem = { ...payload.product, qty: payload.qty,orderid:payload.orderid };
          state.cart.push(newItem);

        }

      } 
      else if (payload.domain) {

        state.cart= [];
        const newItem = { ...payload.product, qty: 1,domain:payload.domain };
        state.cart.push(newItem);
      }
      else {

        state.cart= [];

        if (payload.product.service_set[0].is_yearly==true) {

          const newItem = { ...payload.product, qty: 1 };

          state.cart.push(newItem);

        } else {

          const newItem = { ...payload.product, qty: 12 };

          state.cart.push(newItem);

        }

         // Add new item with qty 1

      }

    } else {

      if (existingItem) {

        if (existingItem.qty > 1) {

          existingItem.qty -= 1; // Decrement quantity if more than 1

        } else {

          state.cart = state.cart.filter(item => item.id !== payload.product.id); // Remove item if qty is 1

        }

      }

    }

 

    // Calculate the cart total

    state.cartTotal = state.cart.reduce((accumulator, object) => {

      return accumulator + (object.service_set[0].price * object.qty); // Make sure to access price correctly

    }, 0);

   

    // Save cart state to localStorage

    localStorage.setItem('cartTotal', JSON.stringify(state.cartTotal));

    localStorage.setItem('cart', JSON.stringify(state.cart));

  },

 

  // Update the quantity of a product in the cart

  updateCart(state, payload) {

    const cartProduct = state.cart.find(item => item.id === payload.product.id);

    if (cartProduct) {

      if (payload.product.service_set[0].is_yearly==true) {

        cartProduct.qty = payload.product.qty/12;

      }else{

        cartProduct.qty = payload.product.qty; // Update quantity

      }

     

    }

 

    // Update cart total and local storage

    state.cartTotal = state.cart.reduce((accumulator, { service_set, qty }) => {

      return accumulator + parseFloat(service_set[0].price) * qty; // Calculate total price

    }, 0);

   

    localStorage.setItem('cartTotal', JSON.stringify(state.cartTotal));

    localStorage.setItem('cart', JSON.stringify(state.cart));

  },

 

  removeCart(state, payload) {

    const cartProduct = state.cart.find(item => item.id === payload.product.id);

          state.cart.pop(cartProduct);

 

    // Update cart total and local storage

    state.cartTotal = state.cart.reduce((accumulator, { service_set, qty }) => {

      return accumulator + parseFloat(service_set[0].price) * qty; // Calculate total price

    }, 0);

   

    localStorage.setItem('cartTotal', JSON.stringify(state.cartTotal));

    localStorage.setItem('cart', JSON.stringify(state.cart));

  },

 

  // Clear the cart

  clearCart(state) {

    state.cart = [];

    state.cartTotal = 0;

    localStorage.removeItem('cart'); // Remove from localStorage

    localStorage.removeItem('cartTotal'); // Remove from localStorage

  },

};

 

const actions = {

  // Initialize the store by loading cart data from local storage

  initialiseStore({ commit }) {

    commit('initialiseStore'); // Call the mutation to load data

  },

};

 

const getters = {

  cartItems: state => state.cart,

  cartTotal: state => state.cartTotal,

};

 

export default {

  namespaced: true, // Important to enable namespacing

  state,

  mutations,

  actions,

  getters,

};

 