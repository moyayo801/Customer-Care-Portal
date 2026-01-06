<template>
  <TopbarCart  @changeLanguage="updateLanguage" :language="currentLanguage" :isLoggedin="isLoggedIn"/>
  <!-- Main Container -->
  <div class="container d-flex justify-content-center align-items-center min-vh-100" :class="{ rtl: isRtl }">
    <!-- Change Password Container -->
    <div class="row border rounded-5 p-3 bg-white shadow box-area">
      <!-- Left Box -->
      <div class="col-md-6 rounded-4 d-flex justify-content-center align-items-center flex-column left-box">
        <p class="text-white fs-2" style="font-family: 'Courier New', Courier, monospace; font-weight: 600;">
          {{ $t('rest.secureAccount') }}
        </p>
        <small class="text-white text-wrap text-center" style="width: 17rem; font-family: 'Courier New', Courier, monospace;">
          {{ $t('rest.updatePassword') }}
        </small>
      </div>

      <!-- Right Box -->
      <div class="col-md-6 right-box">
        <div class="row align-items-center">
          <div class="header-text mb-4">
            <h2>{{ $t('rest.changePassword') }}</h2>
            <p>{{ $t('rest.enterNewPassword') }}</p>
          </div>
          <form @submit.prevent="resetPassword">
            <div class="input-group mb-3">
              <input
                type="password"
                class="form-control form-control-lg bg-light fs-6"
                :placeholder="$t('rest.newPasswordPlaceholder')"
                v-model="password1"
                required
              />
            </div>
            <div class="input-group mb-4">
              <input
                type="password"
                class="form-control form-control-lg bg-light fs-6"
                :placeholder="$t('rest.confirmPasswordPlaceholder')"
                v-model="password2"
                required
              />
            </div>
            <div class="input-group mb-3">
              <button type="submit" class="btn btn-lg btn-primary w-100 fs-6">{{ $t('rest.updatePasswordButton') }}</button>
            </div>
          </form>
          <p v-if="message" class="text-danger">{{ message }}</p>
        </div>
      </div>
    </div>
  </div>
</template>

  <script>
  import { ref } from 'vue';
  import axiosInstance from '@/plugins/axios';
  import { useRoute, useRouter } from 'vue-router'; // Import useRouter
  import { toast } from 'vue3-toastify';
  import 'vue3-toastify/dist/index.css';
  import TopbarCart from '@/components/TopbarCart.vue';
  import router from '../router/index';  
  export default {
    components:{TopbarCart},
    data(){
      return{
         currentLanguage: 'fr'
      }
     
    },
    methods: {
    updateLanguage(lang) {
      this.$i18n.locale = lang;
      this.currentLanguage = lang;
      this.$store.dispatch('user/updateLanguage', lang); 
    },},
    setup() {
      const route = useRoute();
      const password1 = ref('');
      const password2 = ref('');
      const message = ref('');
      
      const resetPassword = async () => {
        if (password1.value !== password2.value) {
          message.value = "Passwords do not match.";
          return;
        }
  
        try {
          // Declare response once
          const response = await axiosInstance.post(`accounts/api/reset/${route.query.uid}/${route.query.token}/`, {
            new_password1: password1.value,
            new_password2: password2.value,
          });
          console.log(response)
          // Check response status
          if (response.status === 200) {
            const messagesuccess = "Opération réussie!";
            toast.success(messagesuccess, {
              autoClose: 3000,
            });
            message.value = ''; // Clear the error message
            setTimeout(() => {
            router.push({ name: 'login' }); // Navigate to login after 3 seconds
      }, 2000);
          } else {
            const messagerror = "Une erreur s\'est produite. Veuillez réessayer.";
            toast.error(messagerror, {
              autoClose: 3000,
            });
          }
        } catch (error) {
          // Update message based on error response
          console.log(error);
          message.value = error.response?.data.error || 'An error occurred.';
        }
      };
  
      return { password1, password2, resetPassword, message };s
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
  
  body {
    font-family: 'Poppins', sans-serif;
    background: #ececec;
  }
  
  .box-area {
    width: 980px;
  }
  
  .left-box {
    background: #f7be16;
    padding: 20px;
  }
  
  .right-box {
    padding: 40px 30px 40px 40px;
  }
  
  ::placeholder {
    font-size: 16px;
  }
  
  .rounded-4 {
    border-radius: 20px;
  }
  
  .rounded-5 {
    border-radius: 30px;
  }
  
  .btn {
    background-color: #f7be16;
    border-color: #ffcd39;
  }
  
  .btn:hover {
    background-color: black;
    border-color: #ffcd39;
  }
  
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
  }
  </style>
  