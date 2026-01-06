<template>
  <v-app-bar permanent :dir="TopbarDir" app elevate-on-scroll elevation="3" color="white">
    <router-link :to="{ name: 'dashboard' }">
    <v-img
      :width="150"
      :height="150"
      class="img"
      :src="klogo"
    ></v-img>
  </router-link>
<v-spacer /><v-spacer />
    <!-- Language selector dropdown -->
    <v-menu offset-y>
      <template v-slot:activator="{ props, on }">
        <v-btn icon v-bind="props" v-on="on">
          <img :src="selectedFlag" alt="Selected Flag" class="flag-icon" />
        </v-btn>
      </template>
      <v-list>
        <!-- Flag options -->
        <v-list-item @click="changeLanguage('fr')">
          <v-list-item-avatar>
            <img src="https://upload.wikimedia.org/wikipedia/en/c/c3/Flag_of_France.svg" alt="French Flag" class="flag-icon" />
          </v-list-item-avatar>
        </v-list-item>
        <v-list-item @click="changeLanguage('en')">
          <v-list-item-avatar>
            <img src="https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg" alt="English Flag" class="flag-icon" />
          </v-list-item-avatar>
        </v-list-item>
        <v-list-item @click="changeLanguage('ar')">
          <v-list-item-avatar>
            <img src="https://th.bing.com/th/id/OIP.7uDbWwcyhIQH8OMxnwHNugHaE7?rs=1&pid=ImgDetMain" alt="Arabic Flag" class="flag-icon" />
          </v-list-item-avatar>
        </v-list-item>
      </v-list>
    </v-menu>
    <v-divider :thickness="15" class="border-opacity-0" vertical></v-divider>
    <router-link
  class="nav-link"
  :class="$route.name === 'Cart' ? 'active' : ''"
  aria-current="page"
  :to="{ name: 'cart' }"
>
  <v-icon>mdi-cart-variant</v-icon>
  <span
    v-if="cartItems.length > 0"
    class="align-items-center justify-content-center translate-middle badge rounded-pill bg-yellow"
  >
    {{ cartItems.length }}
  </span>
</router-link>

          <v-divider :thickness="15" class="border-opacity-0" vertical></v-divider>
          <router-link v-if="!isLoggedIn"
class="nav-link"
:class="$route.name === 'login' ? 'active' : ''"
aria-current="page"
:to="{ name: 'login' }"
>
<v-icon class="icon">mdi-account-circle-outline</v-icon>
</router-link>
  <!-- Profile menu -->
  <v-menu v-if="isLoggedIn" v-model="menu" :close-on-content-click="false" offset-y>
    <template v-slot:activator="{ props, on }">
      <v-btn color="black" v-bind="props" v-on="on">
        <v-chip><span>{{ userName }}</span></v-chip>
      </v-btn>
    </template>

    <v-card min-width="200">
      <v-list>
        <v-list-item value="Profil" @click="$router.push({ name: 'profil' })">
          <template v-slot:prepend>
            <v-icon class="custom-icon">mdi-badge-account-horizontal-outline</v-icon>
          </template>
          <v-list-item-title class="custom-title">{{ $t('appBar.profile') }}</v-list-item-title>
        </v-list-item>
        <!-- Logout Dialog -->
        <v-dialog max-width="500" persistent>
          <template v-slot:activator="{ props: activatorProps }">
            <v-list-item value="logout" v-bind="activatorProps">
              <template v-slot:prepend>
                <v-icon class="custom-icon">mdi-logout</v-icon>
              </template>
              <v-list-item-title class="custom-title">{{ $t('appBar.logout') }}</v-list-item-title>
            </v-list-item>
          </template>

          <template v-slot:default="{ isActive }">
            <v-card :title="$t('appBar.logoutDialogTitle')">
              <v-card-text>
                {{ $t('appBar.logoutDialogMessage') }}
              </v-card-text>

              <v-card-actions>
                <v-spacer></v-spacer>
                <v-btn :text="$t('appBar.cancel') " @click="isActive.value = false"></v-btn>
                <v-btn :text=" $t('appBar.confirmLogout')" @click="logout(isActive)"></v-btn>
              </v-card-actions>
            </v-card>
          </template>
        </v-dialog>
      </v-list>
    </v-card>
  </v-menu>
  </v-app-bar>
</template>

<script>
import axiosInstance from '../plugins/axios';
import { mapState, mapMutations } from 'vuex';
import store from '@/store';
import klogo from '@/assets/kunta_logo1.png';

export default {
  props: [ "isLoggedIn", "language"],
  data() {
    return {
      selectedFlag: "https://upload.wikimedia.org/wikipedia/en/c/c3/Flag_of_France.svg", 
      menu: false, 
      klogo
    };
  },
  computed: {
    TopbarDir() {
      return this.language === 'ar' ? 'rtl' : 'ltr'; 
    },
    userName() {
      return `${this.firstName} ${this.lastName}`.trim();
    },
    ...mapState('user', ['firstName', 'lastName', 'email']),
    cartItems() {
      const items = this.$store.getters['cart/cartItems'];
      return items;
    },
  },
  mounted() {
  this.changeLanguage(this.$store.getters['user/language']);
},
  methods: {
    ...mapMutations('tokens', ['clearTokens']),
  ...mapMutations('user', ['clearUserInfo']),
  ...mapMutations('cart', ['clearCart']),

    changeLanguage(language) {
      if (language === 'fr') {
        this.selectedFlag = "https://upload.wikimedia.org/wikipedia/en/c/c3/Flag_of_France.svg";
      } else if (language === 'en') {
        this.selectedFlag = "https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg";
      } else if (language === 'ar') {
        this.selectedFlag = "https://th.bing.com/th/id/OIP.7uDbWwcyhIQH8OMxnwHNugHaE7?rs=1&pid=ImgDetMain";
      }
      this.$emit('changeLanguage', language);
    },
    async logout(isActive) {
  try {
    const refreshToken = store.state.tokens.refreshToken;
    const accessToken = store.state.tokens.accessToken;

    if (!refreshToken || !accessToken) {
      this.clearTokens(); 
      this.clearUserInfo();
      this.clearCart();
      this.$router.push({ name: 'login' });
      console.error('Tokens are missing, cannot proceed with logout');
      return;
    }

    const payload = { refresh: refreshToken };

    const response = await axiosInstance.post(
      '/accounts/logout/',
      {
        refresh: store.state.tokens.refreshToken
      },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    );

    if (response.status === 205) {
      this.clearTokens(); 
    this.clearUserInfo();
    this.clearCart();
    this.$router.push({ name: 'dashboard' });
    }
  } catch (error) {
    console.error('Logout error:', error.response ? error.response.data : error);
  } finally {
    isActive.value = false;
  }
}

  },
};
</script>


<style scoped>
.flag-icon {
  width: 23px;
  height: 16px;
  object-fit: cover;
}

.custom-icon {
  margin-right: -10px;
  color: #4b4b4b;
  font-size: 19.5px;
}

.custom-title {
  font-family: 'Lexend', sans-serif;
  font-weight: 200 !important;
  color: #4b4b4b;
  font-size: 14.5px;
}

span {
  font-family: 'Lexend', sans-serif;
  font-weight: 200 !important;
}
.img{
  margin-left: 10vw;
}
.icon {
margin-right: 30px;
margin-left: 10px;
font-size: 24px;
transition: transform 0.3s ease, color 0.3s ease;
}

.icon:hover {
transform: scale(1.1); 
color: #f39c12;
}
</style>
