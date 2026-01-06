<template>
  <TopbarCart @changeLanguage="updateLanguage" :language="currentLanguage" :isLoggedin="isLoggedIn" />

  <!-- Main Container -->
  <div class="container d-flex justify-content-center align-items-center min-vh-100" :class="{ rtl: isRtl }">
    <!-- Register Container -->
    <div class="row border rounded-5 p-3 bg-white shadow box-area">
      <!-- Left Box -->
      <div class="col-md-6 rounded-4 d-flex justify-content-center align-items-center flex-column left-box" style="background: #ffcd39;">
        <div class="featured-image mb-3">
          <img src="@/assets/kunta_logo1.png" class="img-fluid" style="width: 300px;" alt="featured" />
        </div>
      </div>

      <!-- Right Box -->
      <div class="col-md-6 right-box d-flex flex-column justify-content-center">
        <div class="header-text mb-4 text-center">
          <h2>{{ $t('register.createAccount') }}</h2>
          <p>{{ $t('register.welcomeMessage') }}</p>
        </div>
        <form @submit.prevent="register">
          <div class="input-group mb-3">
            <label for="firstName" class="visually-hidden">{{ $t('register.firstName') }}</label>
            <input
              type="text"
              v-model="firstName"
              class="form-control form-control-lg bg-light fs-6"
              :placeholder="$t('register.firstNamePlaceholder')"
              id="firstName"
              aria-label="First Name"
            />
          </div>
          <div class="input-group mb-3">
            <label for="lastName" class="visually-hidden">{{ $t('register.lastName') }}</label>
            <input
              type="text"
              v-model="lastName"
              class="form-control form-control-lg bg-light fs-6"
              :placeholder="$t('register.lastNamePlaceholder')"
              id="lastName"
              aria-label="Last Name"
            />
          </div>
          <div class="input-group mb-3">
            <label for="email" class="visually-hidden">{{ $t('register.email') }}</label>
            <input
              type="text"
              v-model="email"
              class="form-control form-control-lg bg-light fs-6 email-input"
              :placeholder="$t('register.emailPlaceholder')"
              id="email"
              aria-label="Email address"
            />
          </div>
          <!-- phone number  -->
          <div class="input-group mb-3">
            <label for="Phone number" class="visually-hidden">{{ $t('register.phone') }}</label>
            <input
              type="text"
              v-model="phone"
              class="form-control form-control-lg bg-light fs-6"
              :placeholder="$t('register.phone')"
              id="phone"
              aria-label="Phone Number"
            />
          </div>
          <!-- -------- -->
          <div class="input-group mb-1">
            <label for="password" class="visually-hidden">{{ $t('register.password') }}</label>
            <input
              type="password"
              v-model="password"
              class="form-control form-control-lg bg-light fs-6 password-input"
              :placeholder="$t('register.passwordPlaceholder')"
              id="password"
              aria-label="Password"
            />
          </div>
          <div v-if="errorMessage" class="alert alert-danger text-center mb-3">{{this.errorMessage }}</div>
          <v-divider :thickness="15" class="border-opacity-0"></v-divider>
          <div class="input-group mb-3">
            <button type="submit" :disabled="loading || !firstName || !lastName || !email ||!phone || !password" class="btn btn-lg btn-warning w-100 fs-6">
              <span v-if="loading">{{ $t('register.loading') }}</span>
              <span v-else>{{ $t('register.register') }}</span>
            </button>
          </div>
          <div class="row text-center">
            <small>{{ $t('register.haveAccount') }}
              <router-link to="/login" class="text-decoration-none">{{ $t('register.signIn') }}</router-link>
            </small>
          </div>
        </form>
      </div>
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
        firstName: '',
        lastName: '',
        email: '',
        phone:'',
        password: '',
        loading: false,
        errorMessage: '', // To store error messages
        currentLanguage: 'fr',
      };
    },
    methods: {
      updateLanguage(lang) {
      this.$i18n.locale = lang;
      this.currentLanguage = lang;
      this.$store.dispatch('user/updateLanguage', lang); 
      },
      async register() {
        this.errorMessage = ''; // Reset error message
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        // Validate email
        if (!emailPattern.test(this.email)) {
          this.errorMessage = 'Please enter a valid email address';
          return;
        }

        // Validate password
        if (this.password.length < 6) {
          this.errorMessage = 'Password must be at least 6 characters long';
          return;
        }

        this.loading = true; // Start loading
        try {
          const response = await axiosInstance.post('/accounts/register/', {
            first_name: this.firstName,
            last_name: this.lastName,
            email: this.email,
            phone_number:this.phone,
            password: this.password,
          });

          if (response.status === 201) {
            alert("Your account has been registered successfully! You will be redirected to the login page.");
            this.$router.push({ name: 'login' });
          } else {
            this.errorMessage = 'Registration failed. Please check your details and try again.';
          }
        } catch (error) {
          // Handle different error scenarios
          if (error.response) {
            this.errorMessage = error.response.data.detail || 'Registration failed. Please try again.';
          } else if (error.request) {
            this.errorMessage = 'Network error. Please check your internet connection.';
          } else {
            this.errorMessage = 'An error occurred. Please try again.';
          }
        } finally {
          this.loading = false; // Stop loading
        }
      },
    },
    computed: {
    isRtl() {
      return this.$i18n.locale === 'ar'; // Check if the current locale is Arabic
    }
  }
  };
  </script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500&display=swap');




/* Style for Icons */
.icon-container {
  position: absolute;
  bottom: 14vh;
  left: 45.7vw;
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
  color: #ffcd39; /* Optional: adds color on hover */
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
  background: #f9f9f9; /* Light grey background */
  height: 100vh; /* Full height for centering */
  margin: 0; /* Remove default margin */
}

.container {
  height: 100%; /* Full height */
}

/*------------ Login container ------------*/
.box-area {
  width: 930px;
  max-width: 100%; /* Allow responsiveness */
}

.password-input:focus,
.email-input:focus {
  outline: none;
  box-shadow: 0 0 5px 2px #ffdd57; /* Light yellow glow */
  border-color: #ffdd57; /* Match border color with box shadow */
}

/* Optional: To reset default outline if desired */
.password-input,
.email-input {
  outline: none;
}

/*------------ Left Box Background ------------*/
.left-box {
  background: #ffcd39; /* Allow the image to repeat */
  background-size: 116px; /* Adjust size to control how many logos appear */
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
  left: 33vw;
  
}
}
</style>