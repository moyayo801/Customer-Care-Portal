<template>
  <!-- Include the Topbar component -->
  <TopbarCart @changeLanguage="updateLanguage" :language="currentLanguage"  :isLoggedin="isLoggedIn"/>

  <div class="flex-layout" :class="{ rtl: isRtl }">
    <div class="sidebar">
      <img src="@/assets/Kunta_logo1.png" alt="Logo" class="logo" />
      <ul>
        <li>
          <v-icon left class="icon">mdi-check-decagram-outline</v-icon>
          <div class="text-container">
            <span>{{ $t('resetpassword.step1') }}</span>
            <small>{{ $t('resetpassword.step1_a') }}</small>
          </div>
        </li>
        <li>
          <v-icon left class="icon">mdi-check-decagram-outline</v-icon>
          <div class="text-container">
            <span>{{ $t('resetpassword.step2') }}</span>
            <small>{{ $t('resetpassword.step2_a') }}</small>
          </div>
        </li>
        <li>
          <v-icon left class="icon">mdi-check-decagram-outline</v-icon>
          <div class="text-container">
            <span>{{ $t('resetpassword.step3') }}</span>
            <small>{{ $t('resetpassword.step3_a') }}</small>
          </div>
        </li>
        <li>
          <v-icon left class="icon">mdi-check-decagram-outline</v-icon>
          <div class="text-container">
            <span>{{ $t('resetpassword.step4') }}</span>
            <small>{{ $t('resetpassword.step4_a') }}</small>
          </div>
        </li>
      </ul>
      <router-link to="/login" class="back-link">{{ $t('resetpassword.backToLogin') }}</router-link>
    </div>
    <div class="content" v-if="showform">
      <div class="form-container">
        <div>
          <img src="@/assets/lock.png" alt="Lock Icon" class="lock" />
        </div>
        <h3>{{ $t('resetpassword.resetPassword') }}</h3>
        <p>{{ $t('resetpassword.forgotPassword') }}</p>
        <form @submit.prevent="resetPassword">
          <input
            type="email"
            v-model="email"
            :placeholder="$t('resetpassword.enterEmail')"
            required
          />
          <button type="submit">{{ $t('resetpassword.resetPasswordButton') }}</button>
        </form>
        <!-- Display error message if email not found -->
        <p v-if="message" class="error-message">{{ $t('resetpassword.errorMessage') }}</p>
      </div>
    </div>
    <!-- email sent successfully  -->
     <div class="content" v-else>

     <div class="confirmation">
      <h3>{{ $t('resetpassword.emailsenttitle') }}</h3>
      <p class="textnotification">{{ $t('resetpassword.emailsenttext') }}</p>
      <router-link to="/login" class="back-button">{{ $t('resetpassword.backToLogin') }}</router-link>
     </div>
     </div>
  </div>
</template>


<script>
import axiosInstance from '@/plugins/axios';
import { toast } from 'vue3-toastify';
import TopbarCart from '@/components/TopbarCart.vue';
import 'vue3-toastify/dist/index.css';

export default {
  components:{TopbarCart},
  data() {
    return {
      email: '',
      message: '', 
      currentLanguage: 'fr',
      showform:true,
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
    async resetPassword() {
      try {
        const response = await axiosInstance.post("accounts/api/password_reset/", {
          email: this.email,
        });

        if (response.status === 200) {
          // const messagesuccess = this.$t('alerts.success');
          // toast.success(messagesuccess, {
          //   autoClose: 3000,
          // });
          this.showform=false;
          this.email = '';
          this.message = ''; 
        }else{
          const messagerror = this.$t('alerts.error');
          toast.error(messagerror, {
            autoClose: 3000,
          });
        }
      } catch (error) {
        if (error.response && error.response.status === 404) {
          this.message = "This email is not associated with an active account.";
        } else {
          this.message = "Network error, please try again later.";
        }
      }
    },
  },
};
</script>

<style scoped>
.flex-layout {
  display: flex;
  height: 100vh;
  font-family: "Lexend", sans-serif;
  flex-direction: column;
}

.sidebar {
  background-color: #ffcd39;
  color: black;
  width: 100%;
  display: flex;
  flex-direction: column;
  padding: 20px;
  align-items: flex-start;
}

.logo {
  margin-bottom: 20px;
  height: 60px;
  width: 220px;
}

.lock {
  margin-bottom: 20px;
  height: 90px;
}

.sidebar ul {
  list-style: none;
  padding: 0;
  margin-left: 12px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.sidebar li {
  margin: 20px 0;
  display: flex;
  align-items: center;
  font-size: 1rem;
}

.text-container {
  display: flex;
  flex-direction: column;
  margin-left: 10px;
}

.icon {
  padding-top: 2px;
  align-self: flex-start;
  padding-right: 11px;
}

.sidebar li span {
  display: flex;
  align-items: center;
}

.sidebar li small {
  color: #ffffffce;
  font-size: 0.875rem;
  margin-top: 5px;
}

.back-link {
  text-align: left;
  margin-top: auto;
  color: black;
  text-decoration: none;
  font-size: 0.9rem;
}

.content {
  flex-grow: 1;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f7f7f7;
}
.confirmation{
  display: block;
  text-align: center;
  max-width: 60%;
  background-color: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
.textnotification{ 
  color:black;
  margin:35px auto ;

}
.back-button{
  background-color: #ffcd39;
  color: black;
  width: 100%;
  padding: 10px 20px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  text-decoration:none ;
}

.form-container {
  text-align: center;
  max-width: 400px;
  background-color: white;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.form-container img {
  margin-bottom: 20px;
}

.form-container h3 {
  margin: 0;
  font-size: 1.5rem;
  color: #333;
}

.form-container p {
  color: #555;
  font-size: 1rem;
  margin-top: 10px;
  margin-bottom: 20px;
}

.form-container form input[type='email'] {
  width: 100%;
  padding: 10px;
  margin: 10px 0;
  border: 1px solid #ccc;
  border-radius: 5px;
  font-size: 1rem;
}

.form-container form button {
  background-color: #ffcd39;
  color: white;
  width: 100%;
  padding: 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  font-size: 1rem;
  margin-top: 5px;
}

.form-container form button:hover {
  background-color: #eeb712;
}

.error-message {
  color: red;
  font-size: 0.875rem;
  margin-top: 10px;
}

@media (min-width: 768px) {
  .flex-layout {
    flex-direction: row;
  }

  .sidebar {
    width: 300px;
  }
}

@media (max-width: 767px) {
  .sidebar {
    width: 100%;
    padding: 15px;
    align-items: center;
  }
  .logo {
    height: 100px;
    width: 360px;
  }

  .form-container {
    margin: 20px;
  }
}
</style>
