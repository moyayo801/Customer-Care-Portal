<template>
  <div :class="{ rtl: isRtl }">
    <!-- Include the Topbar component -->
    <TopbarCart  @changeLanguage="updateLanguage" :language="currentLanguage" :isLoggedIn="isLoggedIn"/>
    <!-- Main Cart Content -->
    <div class="container">
      <div class="card">
        <div class="row">
          <!-- Cart Section -->
          <div class="col-md-8 cart">
            <div class="title">
              <div class="row">
                <div class="col">
                  <h4><b>{{ $t('shopping.cartTitle') }}</b></h4>
                </div>
                <div class="col align-self-center text-right text-muted">{{ cartItems.length }} {{ $t('shopping.services') }}</div>
              </div>
            </div>
            <!-- If the cart is empty -->
            <div v-if="cartItems.length === 0">
              <p>{{ $t('shopping.emptyCartMessage') }}</p>
            </div>

            <!-- If the cart has items -->
            <div v-else>
              <div v-for="item in cartItems" :key="item.id" class="row main">
                <div class="col">
                  <div class="mb-3 font-weight-bold text-uppercase"> {{ item.name }}</div>
                  <div class="row text-muted" v-if="isRtl">{{ item.service_set[0].description_ar }}</div>
                  <div class="row text-muted" v-else-if="isen">{{ item.service_set[0].description_en }}</div>
                  <div class="row text-muted" v-else>{{ item.service_set[0].description }}</div>
                </div>

                
                <div class="col qty-controls">
                  <!-- <a href="#" @click.prevent="updateQuantity(item, -1)"><v-icon :size="15">mdi-minus</v-icon></a>
                  <a href="#" class="border">{{ item.qty }}</a>
                  <a href="#" @click.prevent="updateQuantity(item, 1)"><v-icon :size="15">mdi-plus</v-icon></a> -->
                <v-locale-provider v-if="isRtl" rtl>
                <v-select
                v-model="selectedQuantity"
                :items="dropdownItems"
                item-title="description"
                item-value="quantity"
                variant="outlined"
                ></v-select>
                </v-locale-provider>
                <v-locale-provider v-else ltr>
                <v-select
                v-model="selectedQuantity"
                :items="dropdownItems"
                item-title="description"
                item-value="quantity"
                variant="outlined"
                ></v-select>
                </v-locale-provider>
                </div>
                <div class="col price">
                  {{ formatCurrency(item.service_set[0].price) }}
                  <v-icon class="close" @click="removeFromCart(item)">mdi-delete-empty</v-icon>
                </div>
              </div>
            </div>
          </div>

          <!-- Summary Section -->
          <div class="col-md-4 summary">
            <div><h5><b>{{ $t('shopping.summaryTitle') }}</b></h5></div>
            <hr>
            <div class="row">
              <div class="col">{{ $t('shopping.services') }} {{ cartItems.length }}</div>
            </div>
            <div class="row total-row">
              <div class="col">{{ $t('shopping.totalPrice') }}</div>
              <div class="col text-right">{{ formatCurrency(cartTotal) }}</div>
            </div>
            <button class="btn" :disabled="cartItems.length === 0" @click="checkoutOrNotify">{{ $t('shopping.checkoutButton') }}</button>
          </div>
        </div>
      </div>

      <!-- Back and Home Navigation Below Cart -->
      <div class="below-cart-actions">
        <button v-if="isRtl" @click="goBack" class="nav-link">
          <v-icon >mdi-arrow-right</v-icon> {{ $t('shopping.backButton') }}
        </button>
        <button v-else @click="goBack" class="nav-link">
          <v-icon >mdi-arrow-left</v-icon> {{ $t('shopping.backButton') }}
        </button>
        <button @click="goHome" class="nav-link">
          <v-icon>mdi-home</v-icon> {{ $t('shopping.homeButton') }}
        </button>
      </div>
    </div>
      <!-- DOMAIN OPTIONS DIALOG  -->
     
      <v-locale-provider v-if="isRtl" rtl>
      <v-dialog v-model="showdomainDialog" max-width="600px" class="payment-dialog">
        <v-card class="dialog-card">
          <v-card-title class="dialog-title">{{ $t('shopping.domaindialog.title') }}</v-card-title>
          <v-card-text class="dialog-content">
            {{ $t('shopping.domaindialog.subtitle') }}
              <v-form ref="DomainForm">
                <v-row class="input">
                  <v-col cols="12" md="3" sm="4">
                    <v-select
                      v-model="domain_extention"
                      :items="['.dz','.com','.net','.info','.org','.biz']"
                      variant="outlined"
                    ></v-select>
                  </v-col>

                  <v-col cols="12" md="8" sm="10">
                    <v-text-field
                      v-model="domain_name"
                      variant="solo"
                      :rules="[v => !!v ||$t('shopping.domaindialog.validation'),validateDomain]"
                      :label="domain_name === '' ? $t('shopping.domaindialog.placeholder') : ''"
                      required
                    ></v-text-field>
                  </v-col>
                </v-row>
                </v-form>
                
                <v-row>
                <v-row>
                <v-col @click="gototransfer" style="cursor:pointer;text-decoration: underline;">
                    <v-icon aria-hidden="false" color="orange">mdi-swap-horizontal</v-icon>
                      {{ $t('shopping.domaindialog.link1') }}
                </v-col>
                </v-row>
                <v-row>
                <v-col @click="gotodomains" style="cursor:pointer;text-decoration: underline;">
                  <v-icon aria-hidden="false" color="orange" > mdi-earth-plus</v-icon>
                    {{ $t('shopping.domaindialog.link2') }}       
                </v-col>
                </v-row>
              </v-row>
          </v-card-text>
          <v-card-actions>
          <v-btn text @click="closedomainDialog" class="button-27">{{ $t('shopping.cancelButton') }}</v-btn>
          <v-btn @click="openPaymentDialog" class="button-28">{{ $t('shopping.confirmButton') }}</v-btn>
          <!-- proceder au payment -->
        </v-card-actions>
        </v-card>
      </v-dialog>
     </v-locale-provider>
     <v-locale-provider v-else ltr>
      <v-dialog v-model="showdomainDialog" max-width="600px" class="payment-dialog">
        <v-card class="dialog-card">
          <v-card-title class="dialog-title">{{ $t('shopping.domaindialog.title') }}</v-card-title>
          <v-card-text class="dialog-content">
               {{ $t('shopping.domaindialog.subtitle') }} 
                <v-form ref="DomainForm">
                <v-row class="input">
                  <v-col cols="12" md="8" sm="10">
                    <v-text-field
                      v-model="domain_name"
                      variant="solo"
                      :rules="[v => !!v ||$t('shopping.domaindialog.validation'),validateDomain]"
                      :label="domain_name === '' ? $t('shopping.domaindialog.placeholder') : ''"
                      required
                    ></v-text-field>
                  </v-col> 
                  <v-col cols="12" md="3" sm="4">
                    <v-select
                      v-model="domain_extention"
                      :items="['.dz','.com','.net','.info','.org','.biz']"
                      variant="outlined"
                    ></v-select>
                  </v-col>
                </v-row>
              </v-form>
              <v-row>
                <v-row>
                <v-col @click="gototransfer" style="cursor:pointer;text-decoration: underline;">
                    <v-icon aria-hidden="false" color="orange">mdi-swap-horizontal</v-icon>
                      {{ $t('shopping.domaindialog.link1') }}
                </v-col>
                </v-row>
                <v-row>
                <v-col @click="gotodomains" style="cursor:pointer;text-decoration: underline;">
                  <v-icon aria-hidden="false" color="orange" > mdi-earth-plus</v-icon>
                    {{ $t('shopping.domaindialog.link2') }}       
                </v-col>
                </v-row>
              </v-row>
          </v-card-text>
          <v-card-actions>
          <v-btn text @click="closedomainDialog" class="button-27">{{ $t('shopping.cancelButton') }}</v-btn>
          <v-btn @click="openPaymentDialog" class="button-28">{{ $t('shopping.confirmButton') }}</v-btn>
          <!-- proceder au payment -->
        </v-card-actions>
        </v-card>
      </v-dialog>
     </v-locale-provider>

    <!-- Payment Options Dialog -->
    <v-locale-provider v-if="isRtl" rtl>
    <v-dialog v-model="showPaymentDialog" max-width="600px" class="payment-dialog">
      <v-card class="dialog-card">
        <v-card-title class="dialog-title">{{ $t('shopping.paymentDialog.title') }}</v-card-title>
        <v-card-text class="dialog-content">
          <v-radio-group v-model="selectedPaymentOption">
            <div class="radio_text">
            <v-radio color="orange" value="En ligne" class="radio-option"   :disabled="!satim_enabled" >
              <template v-slot:label>
                <span>{{ $t('shopping.paymentOption.online') }}</span>
              </template>
            </v-radio>
            <v-img
                  :width="35"
                  :height="35"
                  class="payment-icon"
                  :src="klogo"
            ></v-img>
            </div>
            <div class="radio_text">
            <v-radio color="orange" value="Paiement à l’activation du service" class="radio-option">
              <template v-slot:label>
                <span>{{ $t('shopping.paymentOption.uponActivation') }}</span>  
              </template>
            </v-radio>  
            <v-img
                  :width="60"
                  :height="60"
                  class="payment-icon"
                  :src="klogo2"
            ></v-img>
          </div>
          </v-radio-group>

          <!-- Conditional messages for each payment option -->
          <p v-if="selectedPaymentOption === 'En ligne'" class="payment-message">
            {{ $t('shopping.paymentMessage.online') }}
          </p>
          <p v-if="selectedPaymentOption === 'Paiement à l’activation du service'" class="payment-message">
            {{ $t('shopping.paymentMessage.uponActivation') }}
          </p>
        </v-card-text>
            <div style="margin-right: 25px;" >
              <RecaptchaV2
                  @widget-id="handleWidgetId"
                  @error-callback="handleErrorCallback"
                  @expired-callback="handleExpiredCallback"
                  @load-callback="handleLoadCallback"
                  ref="recaptcha"
                />
                <p v-if="showerrormessagerecaptcha" class="error-message">{{ $t('shopping.error') }}</p>
              <v-checkbox color="orange" class="terms_conditions" v-model="checked">
                <template v-slot:label>
                    <a style="text-decoration: underline;text-decoration-color:blue;color:blue;" @click="$router.push({ name: 'terms' })">{{$t('terms_conditions.terms')}}</a>  
                </template>
              </v-checkbox>
              <p v-if="showerrormessage" class="error-message">{{ $t('shopping.error') }}</p>
            </div>
           
        <v-card-actions>
          <v-btn text @click="closePaymentDialog" class="button-27">{{ $t('shopping.cancelButton') }}</v-btn>
          <v-btn @click="confirmPaymentOption" class="button-28">{{ $t('shopping.confirmButton') }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    </v-locale-provider>
    <v-locale-provider v-else ltr>
    <v-dialog v-model="showPaymentDialog" max-width="720px" class="payment-dialog">
      <v-card class="dialog-card">
        <v-card-title class="dialog-title">{{ $t('shopping.paymentDialog.title') }}</v-card-title>
        <v-card-text class="dialog-content">
          <v-radio-group v-model="selectedPaymentOption">
            <div class="radio_text">
            <v-radio color="orange" value="En ligne" class="radio-option"  :disabled="!satim_enabled">
              <template v-slot:label>
                <span>{{ $t('shopping.paymentOption.online') }}</span>
              </template>
            </v-radio>
            <v-img
                  :width="35"
                  :height="35"
                  class="payment-icon"
                  :src="klogo"
            ></v-img>
            </div>
            <div class="radio_text">
            <v-radio color="orange" value="Paiement à l’activation du service" class="radio-option">
              <template v-slot:label>
                <span>{{ $t('shopping.paymentOption.uponActivation') }}</span>  
              </template>
            </v-radio>  
            <v-img
                  :width="60"
                  :height="60"
                  class="payment-icon"
                  :src="klogo2"
            ></v-img>
          </div>
          </v-radio-group>

          <!-- Conditional messages for each payment option -->
          <p v-if="selectedPaymentOption === 'En ligne'" class="payment-message">
            {{ $t('shopping.paymentMessage.online') }}
          </p>
          <p v-if="selectedPaymentOption === 'Paiement à l’activation du service'" class="payment-message">
            {{ $t('shopping.paymentMessage.uponActivation') }}
          </p>
        </v-card-text>
            <div style="margin-left: 25px;" >
              <RecaptchaV2
                  @widget-id="handleWidgetId"
                  @error-callback="handleErrorCallback"
                  @expired-callback="handleExpiredCallback"
                  @load-callback="handleLoadCallback"
                  ref="recaptcha"
                />
              <p v-if="showerrormessagerecaptcha" class="error-message">{{ $t('shopping.error') }}</p>

              <v-checkbox color="orange" class="terms_conditions mb-0" v-model="checked">
                <template v-slot:label>
                    <a style="text-decoration: underline;text-decoration-color:blue;color:blue;" @click="$router.push({ name: 'terms' })">{{$t('terms_conditions.terms')}}</a>  
                </template>
              </v-checkbox>
              <p v-if="showerrormessage" class="error-message mt-0">{{ $t('shopping.error') }}</p>
            </div>
           
        <v-card-actions>
          <v-btn text @click="closePaymentDialog" class="button-27">{{ $t('shopping.cancelButton') }}</v-btn>
          <v-btn @click="confirmPaymentOption" class="button-28">{{ $t('shopping.confirmButton') }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    </v-locale-provider>

    <v-overlay
      :model-value="overlay"
      class="align-center justify-center"
      persistent
    >
      <v-progress-circular
        color="warning"
        size="64"
        indeterminate
      ></v-progress-circular>
    </v-overlay>
  </div>
</template>

<script>
import TopbarCart from '../components/TopbarCart.vue';
import axiosInstance from '../plugins/axios';
import { mapState , mapGetters} from 'vuex';
import { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';
import klogo from '@/assets/cib.png';
import klogo2 from '@/assets/cash.png';
import { RecaptchaV2 } from "vue3-recaptcha-v2";
import Terms from './terms.vue';
import { mapMutations } from "vuex";
import store from '@/store';
import { SATIM_ENABLED } from '../config/config';
export default {
  components:{
  Terms
  },

  data() {
    return {
      showPaymentDialog: false, // Dialog visibility state
      discountCode: '', // Discount code if you decide to implement it
      selectedPaymentOption: 'Paiement à l’activation du service', // Default selected payment option
      klogo,
      klogo2,
      recaptchaToken: null,  
      recaptchaVerified: false,
      recaptchaWidgetId: null,
      domain_name:"",
      domain_extention:".dz",
      showdomainDialog:false,
      showerrormessage:false,
      showerrormessagerecaptcha:false,
      checked:false, 
      overlay:false,
      options: [
        { quantity: 12, descriptions: { en: "1 year", fr: "1 an", ar: "سنة واحدة" } },
        { quantity: 24, descriptions: { en: "2 years", fr: "2 ans", ar: "سنتان" } },
        { quantity: 60, descriptions: { en: "5 years", fr: "5 ans", ar: "5 سنوات" } },
        { quantity: 120, descriptions: { en: "10 years", fr: "10 ans", ar: "10 سنوات" } },
      ],
      selectedQuantity: null,
      selectedLanguage: "fr",
      isChecking:false,
      satim_enabled:SATIM_ENABLED,
      };
      
  },
  mounted() {
    this.initializeSelectedQuantity();
  },
  components: {
    TopbarCart,RecaptchaV2
  },
  computed: {
    ...mapGetters('user', ['isLoggedIn', 'id']),
    cartItems() {
      return this.$store.getters['cart/cartItems'];
    },
    cartTotal() {
      return this.$store.getters['cart/cartTotal'];
    },
    ...mapState('user', ['id', 'firstName', 'lastName', 'email']),
    isRtl() {
      return this.$i18n.locale === 'ar'; 
    },
    isen() {
      return this.$i18n.locale === 'en';
    },
    currentLanguage(){
      return this.$i18n.locale;
    },
    dropdownItems() {
    return this.options.map((option) => ({
      quantity: option.quantity,
      description: option.descriptions[this.currentLanguage],      
    }));
  },
    },
  watch:{
    'selectedQuantity'  : function updateQuantity(newitem,olditem) {
                this.updateQuantity(newitem,olditem);   
    },
    'recaptchaVerified'  : function updaterecap(newitem,olditem) {
            if(newitem===true){
              this.showerrormessagerecaptcha=false;
            }
    },
    'checked'  : function updatecheck(newitem,olditem) {
            if(newitem===false){
              this.showerrormessage=true;
            }else{
              this.showerrormessage=false;
            } 
    },
    'currentLanguage': {
      immediate: true, 
      handler(newLang) {
        this.updateRecaptchaLang(newLang);
      }
    },
    'domain_name':
    {
      handler(newdom) {
        this.isChecking = false;
        this.domain_exists(newdom,this.domain_extention);
      }
    },
    'domain_extention':
    {
      handler(newex) {
        this.isChecking = false;
        this.domain_exists(this.domain_name,newex);
      }
    },

    },
  methods: {
    initializeSelectedQuantity() {
      const items = this.cartItems;     
      if (items.length > 0 && items[0].orderid) {
        this.selectedQuantity = items[0].service_set[0]?.is_yearly
          ? items[0].qty * 12
          : items[0].qty;
      }else {
        this.selectedQuantity = 12; 
      }
    },
    async domain_exists(name,ex){
      const accessToken = localStorage.getItem('accessToken');
      this.isChecking = true; 
      const domain_name= name+ex;
      try {
        const response =await axiosInstance.get('/orders/plesk/domain_exists/', {
          params: {
            domain_name: domain_name
          },
          headers: {
              Authorization: `Bearer ${accessToken}`,
          },
      });
      this.isChecking = false;
      this.domainErrorMessage = response.data.exists ? 'Domain already exists.' : '';
      } catch (error) {
        console.error('Error checking domain:', error);
        this.domainErrorMessage = 'Error checking domain availability.';
      } finally {
        this.isChecking = false;
      }
    },
    validateDomain(value) {
      const domainRegex = /^(?!-)[A-Za-z0-9][A-Za-z0-9-]{0,61}[A-Za-z0-9]$/;
      if (!domainRegex.test(value)) {
        return (
          'Domain name must start with a letter or digit, ' +
          'contain only letters, digits, or hyphens, ' +
          'and must not start or end with a hyphen. ' +
          'Length must be between 1 and 63 characters.'
        );
      }
      else if (this.isChecking) {
        return 'Checking domain availability...';
      }
      return this.domainErrorMessage || true;
    },
    ...mapMutations('tokens', ['clearTokens']),
    ...mapMutations('user', ['clearUserInfo']),
    ...mapMutations('cart', ['clearCart']),

    updateRecaptchaLang(language) {
      // Remove any existing reCAPTCHA script
      const existingScript = document.querySelector('script[src^="https://www.google.com/recaptcha/api.js"]');
      if (existingScript) {
        existingScript.remove();
      }
      
      // Create and append the new reCAPTCHA script with the updated language
      const script = document.createElement('script');
      script.src = `https://www.google.com/recaptcha/api.js?hl=${language}`;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    },
    handleWidgetId(widgetId) {
      this.recaptchaWidgetId = widgetId; // Store widget ID for future reference
    },
    handleErrorCallback() {
      this.recaptchaVerified = false; // Reset verified status on error
    },
    handleExpiredCallback() {
      console.warn("reCAPTCHA token expired.");
      this.recaptchaVerified = false; // Reset verified status on expiration
      this.recaptchaToken = null;    // Clear the expired token
    },
    handleLoadCallback(response) {
      if (response) {
        this.recaptchaToken = response; // Save the token
        this.recaptchaVerified = true; // Mark as verified
      } else {
        console.error("Failed to retrieve reCAPTCHA token.");
        this.recaptchaVerified = false;
      }
    },
    updateLanguage(lang) {
      this.$i18n.locale = lang;
      this.$store.dispatch('user/updateLanguage', lang); 
    },
    checkoutOrNotify() {
    if (this.isLoggedIn) {

      if (this.cartItems[0].category===2 && !this.cartItems[0].orderid) {
        this.opendomainDialog();
      }else{
        this.openPaymentDialog();
      }
    } else {
      const messageinfo = this.$t('alerts.loginPrompt');
      this.$router.push({ name: 'login' });
    }
    },
    opendomainDialog(){
       this.showdomainDialog=true;
    },
    closedomainDialog(){
       this.showdomainDialog=false;
    },
    async openPaymentDialog() {
    if (this.cartItems[0].category===2 && !this.cartItems[0].orderid) {
      const { valid } = await this.$refs.DomainForm.validate()
      if(valid){
      this.showdomainDialog=false;
      this.showPaymentDialog = true;
      }

    } else {
      this.showPaymentDialog = true;
    }

    },
    closePaymentDialog() {
      this.showPaymentDialog = false;
    },
    confirmPaymentOption() {
     this.checkout();
    },
    goHome() {
      this.$router.push('/home/dashboard');
    },
    goBack() {
      this.$router.go(-1);
    },
    gotodomains(){
      this.$router.push('/home/domains');
    },
    gototransfer(){
      this.$router.push('/home/domain/transfer');
    },
    updateQuantity(newitem,old) {  
      const item = this.cartItems[0];
      const newQty = newitem;
      const payload = {
        product: { ...item, qty: newQty },
        toAdd: newQty > old,
      };    
      this.$store.commit('cart/updateCart', payload);
    },
    removeFromCart(item) {
      const payload = {
        product: { ...item},
      };
      this.$store.commit('cart/removeCart', payload);
      const messagesuccess = this.$t('alerts.success');
      toast.warning(messagesuccess, {
        autoClose: 1000,
      });
    }, 
    async updatePaymentStatus(paymentId, newStatus) {
    try {
        // Prepare the data to send in the API request
        const data = {
            status: newStatus  // The new status to set
        };
        // Make the API request to update the payment status
        const response = await axiosInstance.post(`/orders/payments/${paymentId}/edit/`, data);
        if (response.data) {
            console.log('Payment status updated successfully:', response.data);
        } else {
            console.log('Error updating payment status:', response.data);
        }
    } catch (error) {
        console.error('Error in API request:', error.response ? error.response.data : error.message);
    }
    },
    async checkout() {
    // Verify reCAPTCHA before proceeding
    if (!this.checked||!this.recaptchaVerified  ) {
      if(!this.checked){
          this.showerrormessage=true;
      }
      if(!this.recaptchaVerified){
         this.showerrormessagerecaptcha=true;
      }
      
      return;
    }
    try {

        const accessToken = localStorage.getItem('accessToken');
        const recaptchaResponse = await axiosInstance.post('/orders/verify_recaptcha/', {
            token: this.recaptchaToken,
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        });

        if (!recaptchaResponse.data.success) {
            toast.error(this.$t('alerts.recaptchaFailed'), { autoClose: 3000 });
            this.closePaymentDialog();
            return;
        }

        this.overlay=true;

        // 1. Create the order first 
        const items = this.cartItems;
        
        if(items[0].orderid){
          
          const payload = {
                language:this.$i18n.locale,
                items,
                discount_code: this.discountCode,
                domain: { 
                name: this.domain_name, 
                extension: this.domain_extention || '.dz' 
                },
                payment_method: this.selectedPaymentOption, 
          };
          try {
          const orderResponse = await axiosInstance.post(`/orders/checkout/renew/${items[0].orderid}/`, payload, {
              headers: {
                  Authorization: `Bearer ${accessToken}`,
              },
          });
          this.closePaymentDialog();
          this.clearCart();  
          if (this.selectedPaymentOption==="En ligne") {
          window.location.href = orderResponse.data.formUrl;  
          }else{
            this.$router.push('/home/payment/')
          }  
          }catch (error) {
                toast.error(this.$t('alerts.error'), { autoClose: 3000 });
                console.error('Error during payment:', error.response?.data || error.message);
              }
        }
        else if(items[0].domain){
          
          const payload = {
              items,
              discount_code: this.discountCode,
              domain:items[0].domain, 
              amount: this.cartTotal,
              payment_method: this.selectedPaymentOption, 
              language:this.$i18n.locale,
          };
          
          const orderResponse = await axiosInstance.post('/orders/checkout/', payload, {
              headers: {
                  Authorization: `Bearer ${accessToken}`,
              },
          });

          this.closePaymentDialog();
          this.clearCart();  
          if (this.selectedPaymentOption==="En ligne") {
          window.location.href = orderResponse.data.formUrl;  
          }else{
            this.$router.push('/home/payment/')
          }      
          
        }
        else
        {
          const payload = {
              items,
              discount_code: this.discountCode,
                // Include domain data if available
              domain: { 
                name: this.domain_name, 
                extension: this.domain_extention || '.dz' 
              },
              amount: this.cartTotal,
              payment_method: this.selectedPaymentOption, 
              language:this.$i18n.locale,
          };
          
          const orderResponse = await axiosInstance.post('/orders/checkout/', payload, {
              headers: {
                  Authorization: `Bearer ${accessToken}`,
              },
          });

          this.closePaymentDialog();
          this.clearCart();  
          if (this.selectedPaymentOption==="En ligne") {
          window.location.href = orderResponse.data.formUrl;  
          }else{
            this.$router.push('/home/payment/')
          }      
          
        }
        this.overlay=false;
        }catch (error) {
          this.closePaymentDialog();
          toast.error(this.$t('alerts.error'), { autoClose: 3000 });
          console.error('Error during checkout or payment:', error.response?.data || error.message);
          this.overlay=false;

        }finally{
          this.overlay=false;
        }
    },
  
    formatCurrency(value) {
      return new Intl.NumberFormat('fr-DZ', { style: 'currency', currency: 'DZD' }).format(value);
    },
  },
};
</script>


<style scoped>
.g-recaptcha {
  display: block !important;
  margin: 0 auto;
}
.row {
  display: flex;
  flex-wrap: wrap;
  margin: 0;
  font-size: 15px;
  font-family: 'Lexand',sans-serif;
}

body {
  background: #ddd;
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: sans-serif;
  font-size: 0.8rem;
  font-weight: bold;
}
.below-cart-actions {
  display: flex;
  gap:30px;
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

.container {
  display: flex;
  flex-direction: column;
  align-items: center;
}


.error-message {
  color: #d32f2f; /* Red color for error */
  font-weight: 300;
  font-size: 12px; /* Slightly smaller font size */
  font-family: "Lexend", sans-serif; /* Use Lexend font for consistency */
  margin-top: 4px; /* Space between input and error message */
  display: flex;
  align-items: center;
}
.container {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 50px;
}

.card {
  margin-top: 50px;
  margin-bottom: 50px;
  max-width: 80%;
  width: 80%;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.19);
  border-radius: 1rem;
  background-color: #fff;
}

.row {
  display: flex;
  flex-wrap: wrap;
  margin: 0;
}

.col {
  padding: 1vh;
}

.col-md-8 {
  flex: 2;
}

.col-md-4 {
  flex: 1;
}

.cart, .summary {
  padding: 4vh;
}

.cart {
  background-color: #fff;
}

.summary {
  background-color: #ffcd39;
  color: rgb(65, 65, 65);
}

.title {
  margin-bottom: 5vh;
}

.main {
  padding: 2vh 0;
  border-top: 1px solid rgba(0,0,0,.1);
  align-items: center;
}

.qty-controls {
  display: flex;
  margin-left: 60px;
  align-items: center;
}

.price {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.close {
  margin-left: auto;
  font-size: 1.5rem;
  cursor: pointer;
  position: relative; /* Change from absolute */
  top: 0;
  right: 0;
}

a {
  padding: 0 1vh;
  color: black;
}

a:hover {
  text-decoration: none;
}

hr {
  margin-top: 1.25rem;
}

.total-row {
  border-top: 1px solid rgba(0,0,0,.1);
  padding: 2vh 0;
}

.btn {
  background-color: #000;
  color: white;
  width: 100%;
  font-size: 0.7rem;
  margin-top: 4vh;
  padding: 1vh;
  cursor: pointer;
}

.btn:hover {
  background-color: #333;
}

/* CSS */
.button-27 {
  appearance: none;
  background-color: transparent;
  border-radius: 15px;
  box-sizing: border-box;
  color: #3B3B3B;
  cursor: pointer;
  display: flex; /* Change from inline-block to flex */
  justify-content: center; /* Center horizontally */
  align-items: center; /* Center vertically */
  font-family: "lexend",sans-serif;
  font-size: 15px;
  font-weight: 500;
  line-height: normal;
  margin: 0;
  min-height: 40px;
  min-width: 0;
  outline: none;
  padding: 16px 24px;
  text-align: center;
  text-decoration: none;
  transition: all 300ms cubic-bezier(.23, 1, 0.32, 1);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  will-change: transform;
  margin-top: 20px; /* Add top margin */
}

.button-27:disabled {
  pointer-events: none;
}

.button-27:hover {
  color: #fff;
  background-color: black;
  box-shadow: rgba(0, 0, 0, 0.25) 0 8px 15px;
  transform: translateY(-2px);
}

/* CSS */
.button-28 {
  appearance: none;
  background-color: transparent;
  border: 2px solid #1A1A1A;
  border-radius: 15px;
  box-sizing: border-box;
  color: #3B3B3B;
  cursor: pointer;
  display: flex; /* Change from inline-block to flex */
  justify-content: center; /* Center horizontally */
  align-items: center; /* Center vertically */
  font-family: "lexend",sans-serif;
  font-size: 15px;
  font-weight: 500;
  line-height: normal;
  margin: 0;
  min-height: 40px;
  min-width: 0;
  outline: none;
  padding: 16px 24px;
  text-align: center;
  text-decoration: none;
  transition: all 300ms cubic-bezier(.23, 1, 0.32, 1);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  will-change: transform;
  margin-top: 20px; /* Add top margin */
}

.button-28:disabled {
  pointer-events: none;
}

.button-28:hover {
  color: #fff;
  background-color: #ffcd39;
  box-shadow: rgba(0, 0, 0, 0.25) 0 8px 15px;
  transform: translateY(-2px);
}
.text{
  font-size: 15px;
  padding-bottom: 10px;
  font-weight: 200;
}

.button-28:active {
  box-shadow: none;
  transform: translateY(0);
}
.payment-dialog {
  /*backdrop-filter: blur(4px);*/
}
.input{
  padding: 25px 15px;
  margin-top:10px;
}
.dialog-card {
  border-radius: 10px;
  /*box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);*/
  background-color: #fff;
  padding: 20px; /* Padding inside the card */
}

.dialog-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
}

.dialog-content {
  margin-top: 10px;
}

.radio-option {
  position: relative; /* For pseudo-element positioning */
  image-rendering: crisp-edges;
}

.radio_text:hover {
  background-color: rgba(0, 0, 0, 0.05);
  border-radius: 5px;
  transition: background-color 0.3s ease;
}

.radio-option .v-input--radio {
  transition: transform 0.3s ease;
}

.radio-option .v-input--radio:hover {
  transform: scale(1.1);
}
.radio_text{
display:inline-flex;
margin-bottom: 15px;
padding:5px;
align-items: center;
width:100%;
}

.payment-icon {
  margin-left: 5px; /* Space between the text and icon */
  opacity: 1;
  image-rendering: crisp-edges;
}
.payment-message {
  margin-top: 10px;
  font-size: 0.9rem;
  color: #555;
  font-style: italic;
}


.cancel-button {
  background-color: #f44336; /* Red color for cancel button */
  color: white; /* White text for contrast */
  border-radius: 5px; /* Slightly rounded corners */
  padding: 10px 15px; /* Padding for better click area */
  font-weight: bold; /* Bold text */
  transition: background-color 0.3s ease; /* Smooth transition for hover effect */
}

.cancel-button:hover {
  background-color: #d32f2f; /* Darker red on hover */
}
.confirm-button {
  background-color: #4caf50; /* Green color for confirm button */
  color: white;
  font-weight: bold;
}

.confirm-button:hover {
  background-color: #45a049; /* Darker green on hover */
}
.terms_conditions{
padding:10px 0px;
}

/* Responsive Styling */
@media(max-width: 767px) {
  .row {
    flex-direction: column;
  }

  .summary {
    margin-top: 20px;
  }

  .main {
    flex-direction: column;
    align-items: flex-start;
    position: relative; /* Add position for the .close button */
  }
  .dialog-card {
    padding: 15px; /* Less padding on smaller screens */
  }
  .qty-controls, .price {
    margin-left: 0px;
    width: 100%;
    justify-content: space-between;
  }

  .close {
    position: absolute;
    top: 0;
    right: 0;
    margin-top: 20px;
    font-size: 1.4rem; /* Increase size for smaller screens if necessary */
  }

  .btn {
    margin-top: 20px;
  }
}
</style>
