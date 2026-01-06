<template>
  <TopbarCart  @changeLanguage="updateLanguage" :language="currentLanguage" :isLoggedin="isLoggedIn"/>

  <div class="container d-flex justify-content-center align-items-center min-vh-100" :class="{ rtl: isRtl }">
    <div class="row border rounded-5 p-3 bg-white shadow box-area">
      

      <div class="col-md-6 rounded-4 d-flex justify-content-center align-items-center flex-column left-box">
        <div class="featured-image mb-3">
          <img src="@/assets/kunta_logo1.png" class="img-fluid" style="width: 300px;" alt="featured" />
        </div>
      </div>

      <div class="col-md-6 right-box d-flex flex-column justify-content-center">
        <div class="header-text mb-4 text-center">
          <h2>{{ $t('login.helloAgain') }}</h2>
          <p>{{ $t('login.welcomeBack') }}</p>
        </div>
        <form @submit.prevent="login">
          <div class="input-group mb-3">
            <label for="email" class="visually-hidden">{{ $t('login.emailPlaceholder') }}</label>
            <input
              type="text"
              v-model="email"
              class="form-control form-control-lg bg-light fs-6 email-input"
              :placeholder="$t('login.emailPlaceholder')"
              id="email"
              aria-label="Email address"
            />
          </div>
          <div class="input-group mb-1">
            <label for="password" class="visually-hidden">{{ $t('login.passwordPlaceholder') }}</label>
            <input
              type="password"
              v-model="password"
              class="form-control form-control-lg bg-light fs-6 password-input"
              :placeholder="$t('login.passwordPlaceholder')"
              id="password"
              aria-label="Password"
            />
          </div>
          <div class="input-group mb-5 d-flex justify-content-between">
            <div class="form-check">
            </div>
            <div class="forgot">
              <small><router-link to="/reset_password">{{ $t('login.forgotPassword') }}</router-link></small>
            </div>
          </div>
          <div v-if="errorMessage" class="alert alert-danger text-center mb-3">{{ $t('login.errorMessage') }}</div>
          <div class="input-group mb-3">
            <button type="submit" :disabled="loading || !email || !password" class="btn btn-lg btn-warning w-100 fs-6">
              <span v-if="loading">Loading...</span>
              <span v-else>{{ $t('login.login') }}</span>
            </button>
          </div>
          <div class="input-group mb-3">
            <button @click.prevent="signInWithGoogle" class="btn btn-lg btn-light w-100 fs-6">
              <img src="@/assets/google.png" style="width:20px" class="me-2" alt="Google logo" />
              <small>{{ $t('login.signInWithGoogle') }}</small>
            </button>
          </div>
          <div class="row text-center">
            <small>{{ $t('login.noAccount') }}</small>
            <router-link to="/register" class="text-decoration-none">{{ $t('login.signUp') }}</router-link>
          </div>
        </form>
      </div>
    </div>
    <div class="icon-container d-flex justify-content-start align-items-center mb-3">
        <button @click="goBack" class="btn btn-link p-3 me-3">
          <i class="fas fa-arrow-left"></i>
        </button>
        <button @click="goHome" class="btn btn-link p-3 me-3">
          <i class="fas fa-home"></i>
        </button>
      </div>
  </div>
</template>


<script>
import axiosInstance from '../plugins/axios';
import TopbarCart from '@/components/TopbarCart.vue';

export default {
  components:{TopbarCart},
  data() {
    return {
      email: '',
      password: '',
      rememberMe: false,
      loading: false,
      errorMessage: '', 
      currentLanguage: 'fr',
    };
  },
    computed: {
    isRtl() {
      return this.$i18n.locale === 'ar'; 
    }
  },
  methods: {
    updateLanguage(lang) {
      this.$i18n.locale = lang;
      this.currentLanguage = lang;
      this.$store.dispatch('user/updateLanguage', lang); 
    },
    goHome() {
      this.$router.push({ name: 'dashboard' });
    },
    goBack() {
      this.$router.go(-1);
    },
    async login() {
      this.errorMessage = ''; 
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(this.email)) {
        this.errorMessage = 'Please enter a valid email address';
        return;
      }

      if (this.password.length < 6) {
        this.errorMessage = 'Password must be at least 6 characters long';
        return;
      }

      this.loading = true;
      try {
        const response = await axiosInstance.post('/accounts/login/', {
          email: this.email,
          password: this.password,
        });

        if (response.status === 200) {
          
          const { id, access: accessToken, refresh: refreshToken, first_name: firstName, last_name: lastName, email: userEmail,phone_number:phone_number, created_at: created_at } = response.data;
          

          this.$store.commit('tokens/setTokens', { accessToken, refreshToken });
          this.$store.commit('user/setUserInfo', { id, firstName, lastName, email: userEmail ,phone_number:phone_number, createdAt: created_at});

          // Redirect to home page
          this.$router.push('/home/dashboard');
        } else {
          this.errorMessage = 'Login failed. Please check your credentials and try again.';
        }
      } catch (error) {
        // Handle different error scenarios
        if (error.response) {
          if (error.response.status === 401) {
            this.errorMessage = 'Invalid email or password. Please try again.'; // Specific message for password error
          } else {
            this.errorMessage = error.response.data.detail || 'Login failed. Please try again.';
          }
        } else if (error.request) {
          // The request was made but no response was received
          this.errorMessage = 'Network error. Please check your internet connection.';
        } else {
          // Something happened in setting up the request
          this.errorMessage = 'An error occurred. Please try again.';
        }
      } finally {
        this.loading = false; // Stop loading
      }
    },

    signInWithGoogle() {
      console.log('Signing in with Google');
    },
  },

};
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500&display=swap');




.icon-container {
  position: fixed; 
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%); 
  z-index: 999; 
  display: flex;
  justify-content: center;
}

.icon-container button {
  background: none;
  border: none;
  font-size: 1.5em;
  color: #333;
  cursor: pointer;
  padding: 10px;
}

.icon-container button:hover {
  color: #ffcd39; 
}

body {
  font-family: 'Poppins', sans-serif;
  background: #f9f9f9; 
  height: 100vh;
  margin: 0;
  position: relative; 
}

.container {
  height: 100%; 
  display: flex;
  justify-content: center;
  align-items: center;
}

.box-area {
  width: 930px;
  max-width: 100%;
  margin-bottom: 100px;
}

.left-box {
  background: #ffcd39;
  background-size: 116px;
}

.right-box {
  padding: 40px 30px 40px 40px;
}


.below-cart-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 20px;
}

.below-cart-actions .nav-link {
  display: flex;
  align-items: center;
  font-size: 1rem;
  cursor: pointer;
  padding: 10px;
  background-color: #f5f5f5;
  border: none;
  border-radius: 5px;
}

.below-cart-actions .nav-link:hover {
  background-color: #e0e0e0;
}

.below-cart-actions .nav-link v-icon {
  margin-right: 8px;
}
body {
  font-family: 'Poppins', sans-serif;
  background: #f9f9f9;
  height: 100vh;
  margin: 0; 
}

.container {
  height: 100%;
}

/*------------ Login container ------------*/
.box-area {
  width: 930px;
  max-width: 100%;
}

.password-input:focus,
.email-input:focus {
  outline: none;
  box-shadow: 0 0 5px 2px #ffdd57; 
  border-color: #ffdd57; 
}

.password-input,
.email-input {
  outline: none;
}

/*------------ Left Box Background ------------*/
.left-box {
  background: #ffcd39;
  background-size: 116px; 
}

/*------------ Right box ------------*/
.right-box {
  padding: 40px 30px 40px 40px;
}

/*------------ Custom Placeholder ------------*/
::placeholder {
  font-size: 16px;
}

.rounded-4 {
  border-radius: 20px;
}

.rounded-5 {
  border-radius: 30px;
}

/*------------ For small screens------------*/
@media only screen and (max-width: 768px) {
  .box-area {
    margin: 0 10px;
  }
  .left-box {
    height: 100px;
    overflow: hidden;
  }
  .right-box {
    padding: 20px;
  }
  .icon-container {
  position: absolute;
  bottom: -15vh;
  left: 50vw;
  
}
}
</style>

