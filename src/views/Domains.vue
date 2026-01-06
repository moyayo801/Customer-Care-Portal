<template>
  <v-container fluid class="pa-5 con">
    <v-row justify="center">
  <v-col cols="12" md="8" class="text-center mb-4">
    <v-card elevation="0" class="pa-5" color="transparent">
      <h1 class="font-weight-bold">{{ $t('domains.title') }}</h1>
      <h6>{{ $t('domains.subtitle') }}</h6>
      <v-form ref="form">
      <v-row>
        <v-col cols="10">
          <v-text-field
            v-model="domainName"
            :label="$t('domains.inputLabel')"
            :rules="[validateDomain]"
            variant="solo"
            append-inner-icon="mdi-magnify"
            class="mt-4 my-input"
            rounded="4"
            elevation="0"
          ></v-text-field>
        </v-col>
        <v-col cols="2">
          <v-select
            v-model="selectedExtension"
            :items="extensions"
            variant="solo"
            class="mt-4"
          ></v-select>
        </v-col>
      </v-row>
      </v-form>
      <div class="d-flex justify-center mt-1 mb-5">
        <v-btn
          class="button-28"
          @click="searchDomain"
          :disabled="loading"
          elevation="2"
        >
          <v-progress-circular v-if="loading" indeterminate size="24" color="black"></v-progress-circular>
          <span v-else>{{ $t('domains.searchButton') }}</span>
        </v-btn>
      </div>
    </v-card>
  </v-col>
</v-row>


    <v-dialog v-model="dialog" max-width="500px">
      <v-card class="dialog-card">
        <v-card-title class="dialog-title">
          {{ $t('domains.searchResultTitle') }}
        </v-card-title>
        <v-card-text>
          <v-card v-if="availabilityResult" color="green" class="pa-3">
  <p :class="{ rtldomain: isRtl }" class="availability-text pt-2">
    {{ $t('domains.available1') }} : {{ domainName }} {{ $t('domains.available2') }}
  </p>
</v-card>

          <v-card v-else-if="availabilityResult === false" color="red" class="pa-3">
            <p :class="{ rtldomain: isRtl }"  class="availability-text pt-3">{{  $t('domains.available1')}} : {{ domainName }} {{$t('domains.unavailable')}}</p>
          </v-card>
        </v-card-text>
        <v-card-actions>
          <v-spacer></v-spacer>
          <v-btn class="dialog-close-button" text @click="dialog = false">{{ $t('domains.closeButton') }}</v-btn>
          <v-btn v-if="availabilityResult" class="dialog-close-button" text @click="getDomain">{{ $t('domains.buy') }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

  </v-container>
  <div class="ag-format-container">
    <div class="ag-courses_box">
      <div
        class="ag-courses_item"
        v-for="domain in domains"
        :key="domain.id"
      >
        <a href="#" class="ag-courses-item_link">
          <div class="ag-courses-item_bg"></div>
          <div v-if="isRtl">
              <div class="ag-courses-item_title">{{ domain.name }}</div>
              <div class="ag-courses-item_sub_title " v-html="domain.service_set[0].description_ar"></div>
            </div>
            <div v-else-if="isen">
              <div class="ag-courses-item_title">{{ domain.name }}</div>
              <div class="ag-courses-item_sub_title " v-html="domain.service_set[0].description_en"></div>
            </div>
            <div v-else>
              <div class="ag-courses-item_title">{{ domain.name }}</div>
              <div class="ag-courses-item_sub_title " v-html="domain.service_set[0].description"></div>
            </div>


          <div class="ag-courses-item_date-box">
            {{ $t('domains.priceLabel') }}
            <span class="ag-courses-item_date">
            {{ domain.service_set[0].price }}
            {{ $t('domainTransfer.domainPriceLabel') }}
            </span>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>


  <script>
   import axiosInstance from '@/plugins/axios';
   import axios from 'axios';
   import { toast } from 'vue3-toastify';
   import 'vue3-toastify/dist/index.css';

  export default {
    data() {
      return {
        domainName: '',
        selectedExtension: '.com', // Default value
        extensions: ['.com', '.net'], // Available extensions
        domains: [],
        availabilityResult: null,
        loading: false,
        dialog: false,
        searchMessage: '',
      };
    },
    methods: {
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
      return true; 
      },
      async fetchDomains() {
        try {
          const accessToken = localStorage.getItem('accessToken');
        const response = await axiosInstance.get('/orders/plan/list/', {
          headers: {
          },
        });
        if (response.status===200) {
          this.domains = response.data;
          this.domains = this.domains.filter(plan => plan.category === 1)
        }
        } catch (error) {
          console.error("Error fetching domains:", error);
        }
      },
      async searchDomain() {
      if (!this.domainName) {
        alert("Veuillez entrer un nom de domaine.");
        return;
      }
      const {valid}= await this.$refs.form.validate();
      if (valid) {

      
      const fullDomain = `${this.domainName}${this.selectedExtension}`; // Combine name and extension

      this.loading = true;
      const url = `https://www.whoisxmlapi.com/whoisserver/WhoisService?apiKey=at_KMnnumTtKJr7O36aGrCnWeUeonXHe&domainName=${fullDomain}&outputFormat=JSON`;

      try {
        const response = await axios.get(url);
        this.loading = false;

        if (response.data && response.data.WhoisRecord) {
          const record = response.data.WhoisRecord;
          const isAvailable =
            record.dataError === "MISSING_WHOIS_DATA" ||
            (record.registryData && record.registryData.rawText.includes("No match for domain"));

          this.availabilityResult = isAvailable;
          this.searchMessage = `Le domaine ${fullDomain} est ${isAvailable ? 'disponible' : 'déjà pris'}.`;
          this.dialog = true;
        } else {
          this.searchMessage = "Erreur lors de la recherche du domaine.";
        }
      } catch (error) {
        console.error('Error searching domain:', error);
        this.loading = false;
        this.searchMessage = "Erreur lors de la recherche du domaine. Veuillez réessayer.";
        this.dialog = true;
      }
    }
    },
    async getDomain() {
      const fullDomain = `${this.domainName}${this.selectedExtension}`;
/*   try {
    const accessToken = localStorage.getItem('accessToken');
    
    // Construct payload with domain and items data
// Construct payload with domain and items data
const payload = {
  // Determine which domains to include based on the selected extension
  items: this.selectedExtension === '.com' ? 
         this.domains.filter(plan => plan.id === 1) : 
         this.domains.filter(plan => plan.id === 1),  // Adjust filter conditions as needed

  // Include discount code, defaulting to an empty string if none
  discount_code: this.discountCode || '',

  // Include domain data if available
  domain: this.domainData ? { 
    name: this.domainData.name, 
    extension: this.domainData.extension || '.com' 
  } : null
};


    // Send the order creation request
    const orderResponse = await axiosInstance.post('/orders/checkout/', payload, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const createdOrder = orderResponse.data;

    // 2. After order is created, trigger payment creation based on the selected payment option
    const paymentPayload = {
      order: createdOrder.id,
      amount: this.cartTotal,
      payment_method: this.selectedPaymentOption,  // 'online' or 'upon_activation'
    };

    const paymentResponse = await axiosInstance.post('/orders/payments/create/', paymentPayload, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });

    const messagesuccess = this.$t('alerts.success');
    toast.success(messagesuccess, {
      autoClose: 3000,
    });

    const createdpayment = paymentResponse.data;

    if (this.selectedPaymentOption === "En ligne") {
      // Trigger payment registration if the payment method is 'online'
      const registerResponse = await axiosInstance.get('/orders/register-order/', {
        params: { paymentId: createdpayment.id },
        headers: {
          'Accept-Language': this.$i18n.locale,
          Authorization: `Bearer ${accessToken}`,
        },
      });

      const { formUrl, orderId } = registerResponse.data;

      if (formUrl) {
        // Redirect to payment page if formUrl is returned
        window.location.href = formUrl;

        // After redirection, you will confirm the order upon return from the payment page
        const confirmResponse = await axiosInstance.get('/orders/confirm-order/', {
          params: { orderId },
          headers: {
            'Accept-Language': this.$i18n.locale,
            Authorization: `Bearer ${accessToken}`,
          },
        });

        const { respCode, errorCode, orderStatus } = confirmResponse.data;

        if (orderStatus === '2' && respCode === '00' && errorCode === '0') {
          // Payment successful
          alert('Paiement réussi!');
          this.$store.commit('cart/clearCart'); // Clear the cart after payment
          this.updatePaymentStatus(createdpayment.id, 'Terminé');
          this.$router.push({ name: 'orders' }); // Redirect to the orders page
        } else {
          // Payment failed
          this.updatePaymentStatus(createdpayment.id, 'Échoué');
          alert('Votre paiement a échoué. Retour à votre panier.');
          this.$router.push({ name: 'cart' }); // Redirect back to the cart
        }
      } else {
        // Handle error if formUrl is missing
        this.updatePaymentStatus(createdpayment.id, 'Échoué');
        alert("Erreur lors de l'initialisation du paiement.");
        throw new Error('Form URL is missing');
      }
    }
  } catch (error) {
    console.error('Error during checkout or payment:', error.response?.data || error.message);
    const messagerror = this.$t('alerts.error');
    toast.error(messagerror);
    this.$router.push({ name: 'cart' }); // Redirect to the cart in case of any error
  } finally {
    // Ensure that we always navigate to the orders page after the process
    this.$router.push({ name: 'orders' });
  } */
  if (this.selectedExtension === '.com') {
  // Create a deep copy of the filtered domain to remove the Proxy object
  const product = JSON.parse(JSON.stringify(this.domains.filter(plan => plan.id === 1)[0])); 

  // Add the quantity to the product
  const payload = {
    product: { ...product, qty: 1 },  // Add the quantity field to the product object
    toAdd: true,
    domain:fullDomain,
  };  
  // Add the product to the cart (Vuex action)
  this.$store.commit('cart/addRemoveCart', payload); 
  this.$router.push({ name: 'cart' });
  // Display success message
  const message = this.$t('alerts.success');
  toast.success(message, {
    autoClose: 3000,
  });
}

if (this.selectedExtension === '.net') {
  // Create a deep copy of the filtered domain to remove the Proxy object
  const product = JSON.parse(JSON.stringify(this.domains.filter(plan => plan.id === 2)[0])); 

  // Add the quantity to the product
  const payload = {
    product: { ...product, qty: 1 },  // Add the quantity field to the product object
    toAdd: true,
    domain:fullDomain,
  };
    
  // Add the product to the cart (Vuex action)
  this.$store.commit('cart/addRemoveCart', payload); 

  // Display success message
  const message = this.$t('alerts.success');
  toast.success(message, {
    autoClose: 3000,
  });
}


}

    },
    created() {
      this.fetchDomains();
    },
    computed:{
      isRtl() {
      return this.$i18n.locale === 'ar';
    },
    isen() {
      return this.$i18n.locale === 'en';
    },
    }
  };
  </script>


  <style scoped>
  .button-28 {
  appearance: none;
  background-color: transparent;
  border: 2px solid #1A1A1A;
  border-radius: 15px;
  box-sizing: border-box;
  color: #3B3B3B;
  cursor: pointer;
  display: flex;
  justify-content: center; 
  align-items: center; 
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
  margin-top: 20px;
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
  .my-input  {
  border-radius: 100px;
}
  h6{
    margin: 40px;
    color: #ffcd39 ;
  }
  .con{
    font-family: 'Lexend', sans-serif;
  }
  .domain-card {
  transition: transform 0.3s ease;
  margin: 10px;
  padding: 20px;
  cursor: pointer;
}

.domain-card:hover {
  transform: scale(1.05);
}

h1 {
  color: #333;
}

.v-btn {
  font-size: 16px;
}

.v-card-title {
  font-size: 18px;
  color: #6a1b9a;
}
.rtldomain{
  text-align: right;
  direction: rtl;
}
.v-card-subtitle {
  font-size: 14px;
  color: #555;
}

  .ag-format-container {
    max-width: 1142px;
    margin: 0 auto;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    border-radius: 30px;
  }

  .ag-courses_box {
    display: flex;
    align-items: flex-start;
    justify-content: center;
    flex-wrap: wrap;
    gap: 20px;
    width: 100%;
    border-radius: 30px;

  }

  .ag-courses_item {
    flex-basis: calc(33.33333% - 20px);
    margin: 10px 0;
    overflow: hidden;
    border-radius: 28px;
    display: flex;
    justify-content: center;
  }

  .ag-courses-item_link {
    display: block;
    padding: 30px 20px;
    background-color: #121212;
    overflow: hidden;
    position: relative;
    text-decoration: none;
    width: 100%;
    max-width: 300px;
    text-align: center;
  }

  .ag-courses-item_link:hover,
  .ag-courses-item_link:hover .ag-courses-item_date {
    text-decoration: none;
    color: #fff;
    background-color: "#ffcd39";
  }

  .ag-courses-item_link:hover .ag-courses-item_bg {
    transform: scale(10);
  }

  .ag-courses-item_title {
    margin: 0 0 25px;
    font-weight: bold;
    font-size: 24px;
    color: #fff;
    z-index: 2;
    position: relative;
  }
  .ag-courses-item_sub_title{
    color:#f9b234;
    font-weight: bold;
    padding: 15px 0px;
  }

  .ag-courses-item_date-box {
    font-size: 18px;
    color: #fff;
    z-index: 2;
    position: relative;
  }

  .ag-courses-item_date {
    font-weight: bold;
    color: #f9b234;
    transition: color 0.5s ease;
  }

  .ag-courses-item_bg {
    height: 128px;
    width: 128px;
    background-color: #f9b234;
    z-index: 1;
    position: absolute;
    top: -75px;
    right: -75px;
    border-radius: 50%;
    transition: all 0.5s ease;
  }
  .dialog-card {
  background-color: white;
  color: black;
  border-radius: 20px;
}

.dialog-title {
  font-size: 24px; 
  font-family: 'Lexend', sans-serif; 
  color: #ffcd39; 
}

.availability-text {

  color: #fff;
}

.dialog-close-button {
  color: #ffcd39; 
  font-family: 'Lexend', sans-serif; 
  font-weight: bold;
}

.v-card {
  border-radius: 15px; 
}


  @media only screen and (max-width: 979px) {
    .ag-courses_item {
      flex-basis: calc(50% - 20px);
    }
    .ag-courses-item_title {
      font-size: 22px;
    }
  }

  @media only screen and (max-width: 767px) {
    .ag-format-container {
      padding: 10px;
    }
    .ag-courses_item {
      flex-basis: calc(100% - 20px);
    }
    .ag-courses-item_title {
      font-size: 20px;
    }
  }

  @media only screen and (max-width: 639px) {
    .ag-courses-item_link {
      padding: 20px;
    }
    .ag-courses-item_title {
      font-size: 18px;
    }
    .ag-courses-item_date-box {
      font-size: 16px;
    }
  }
  </style>
