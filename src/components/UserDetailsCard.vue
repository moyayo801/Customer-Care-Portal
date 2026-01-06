<template>
  <v-card class="pa-4 card" elevation="3" :class="{ rtl: isRtl }">
    <v-card-title class="text-h6 text-center font-weight-bold title">{{ $t('details.userDetails') }}</v-card-title>
    <v-divider></v-divider>

    <v-card-text>
      <div class="user-info">
        <h4 class="section-title">{{ $t('details.personalInformation') }}</h4>
        <div class="user-field">
          <v-icon small class="costum">mdi-account</v-icon>
          <span>{{ firstName }} {{ lastName }}</span>
        </div>
        <div class="user-field">
          <v-icon small class="costum">mdi-email</v-icon>
          <span>{{ email }}</span>
        </div>
        <div class="user-field">
          <v-icon small class="costum">mdi-clock-start</v-icon>
          <span>{{ $t('details.accountCreated') }} : {{ formatDate(accountCreationDate) }}</span>
        </div>
      </div>
    </v-card-text>

    <v-container fluid class="pa-5" style="background-color: #ffcd39; border-radius: 8px;">
      <v-row justify="center" align="center" class="text-center">
        <v-col cols="12" md="6"  :class="{ 'border-left': isRtl ,'border-right':!isRtl }" class="border-btm ">
          <div>
            <h3>{{ siteCount }}</h3>
            <span>{{ this.$t('dashboard.Sites') }}</span>
          </div>
        </v-col>
        <v-col cols="12" md="6"  :class="{ 'border-right': isRtl ,'border-left':!isRtl }" class="border-btm">
          <div>
            <h3>{{ domainCount }}</h3>
            <span>{{ this.$t('dashboard.Domains') }}</span>
          </div>
        </v-col>
        <v-col cols="12" md="6"  :class="{ 'border-left': isRtl ,'border-right':!isRtl }" class="border-top">
          <div>
            <h3>{{ serverCount }}</h3>
            <span>{{ this.$t('dashboard.servers') }}</span>
          </div>
        </v-col>
        <v-col cols="12" md="6"  :class="{ 'border-right': isRtl ,'border-left':!isRtl }" class="border-top">
          <div>
            <h3>{{ orderCount }}</h3>
            <span>{{ this.$t('dashboard.orders') }}</span>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </v-card>
</template>

<script>
import axiosInstance from '@/plugins/axios';



export default {
  name: 'UserDetailsCard',
  props: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: 'Not provided' },
    birthDate: { type: String, default: 'Not provided' },
    accountCreationDate: { type: Date, default: 'Not available' },
    activeSites: { type: Number, default: 0 },
    ordersCount: { type: Number, default: 0 },
    paymentHistoryCount: { type: Number, default: 0 },
    customerId: { type: Number, required: true }, // Customer ID to fetch data for
  },
  data() {
    return {
      siteCount: 0,
      domainCount: 0,
      serverCount: 0,
      orderCount: 0,
    };
  },
  computed: {
    isRtl() {
      return this.$i18n.locale === 'ar'; 
    },
    isen() {
      return this.$i18n.locale === 'en';
      },
  },
  mounted() {
    this.getCustomerCounts();
  },
  methods: {
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      // Define locales with 'nu-latn' to force Latin numerals
      const language = this.isRtl ? 'ar-EG-u-nu-latn' : (this.isen ? 'en-US' : 'fr-FR');
      return new Intl.DateTimeFormat(language, options).format(new Date(dateString));
     },
    async getCustomerCounts() {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const response = await axiosInstance.get(`/orders/customer/counts/`, {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
        this.siteCount = response.data.site_count || 0;
        this.domainCount = response.data.domain_count || 0;
        this.serverCount = response.data.servers_count || 0;
        this.orderCount = response.data.order_count || 0;
      } catch (error) {
        console.error("Error fetching customer counts:");
      }
    }
  }
};
</script>

<style scoped>
.border-right {
  border-right: 1px solid #FFF;
  
}

.border-left {
  border-left: 1px solid #FFF;
}
.border-btm {
  border-bottom: 1px solid #FFF;
}
.border-top {
  border-top: 1px solid #FFF;
}

@media (max-width: 960px) {
  .card {
  height: 512px; 
  margin-bottom: 25px;
  width: 100%;
  font-family: 'laxend',sans-serif;
}
  .border-right {
    border-right: none;
  }

  .border-top {
    border-top: none;
  }
}
@media (max-width: 600px) {
  .card {
  height: 512px; 
  margin-bottom: 25px;
  width: 100%;
  font-family: 'laxend',sans-serif;
}
  .border-right,
  .border-left,
  .border-top {
    border: none;
  }

  .info-box {
    margin-bottom: 16px;
  }
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-title {
  font-size: 1.25rem;
  color: #333;
}

.user-field {
  display: flex;
  align-items: center;
  font-size: 1rem;
  color: #444;
}

.costum {
  margin-right: 15px;
  font-size: 23px;
}
.costum{
  margin-right: 15px;
  font-size: 23px;
}
.title{
  color: #ffcd39;
}
.card {
  height: 100%;
  padding:2%;
  margin-left: 10%;
  margin-right:10%;
  margin-bottom: 25px;
  width: 80%;
  font-family: 'laxend',sans-serif;
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 12px; 
}

.section-title {
  font-size: 1.25rem;
  color: #333;
}

.user-field {
  display: flex;
  align-items: center;
  font-size: 1rem; 
  color: #444;
}

.user-field v-icon {
  margin-right: 12px; 
  color: #6200ea;
}
</style>
