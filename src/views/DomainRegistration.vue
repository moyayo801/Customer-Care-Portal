<template>
  <v-container class="pa-5" :class="{ rtl: isRtl }">
    <v-row justify="center" class="text-center">
      <v-col cols="12">
        <h3>{{ $t('domainRegistration.title') }}</h3>
      </v-col>
      <v-col cols="12" md="8">
        <v-text-field
          v-model="domainName"
          :label="$t('domainRegistration.domainInputLabel')"
          variant="solo-inverted"
          hide-details
          append-inner-icon="mdi-magnify"
        ></v-text-field>
      </v-col>
      <v-col cols="12" md="2">
        <v-btn :height="55" color="primary" class="white--text" @click="searchDomain">{{ $t('domainRegistration.searchButton') }}</v-btn>
      </v-col>
    </v-row>
    <v-row justify="center" class="mt-4">
      <v-col 
        v-for="domain in domains" 
        :key="domain.id" 
        class="text-center domain-item"
      >
        <p v-if="isRtl" class="mb-0" style="font-weight: bold; color: #6a1b9a;" v-html="domain.description_html_ar"></p>
        <p v-else-if="isen" class="mb-0" style="font-weight: bold; color: #6a1b9a;" v-html="domain.description_html_en"></p>
        <p v-else class="mb-0" style="font-weight: bold; color: #6a1b9a;" v-html="domain.description_html"></p>
        <p class="mt-0">{{ domain.price }} {{ $t('domainRegistration.domainItemPrice') }}</p>
      </v-col>
    </v-row>
  </v-container>
</template>

  
  <script>
  import axiosInstance from '@/plugins/axios';
  
  export default {
    data() {
      return {
        domainName: '',
        domains: [
        {
        "id": 1,
        "name": "Domaine Registration .com",
        "description": "Domain name registration services",
        "description_html": "<p>Enregistrez votre domaine .com avec gestion DNS et confidentialité de domaine.</p>",
        "description_html_en": "<p>Register your .com domain with DNS management and domain privacy.</p>",
        "description_html_ar": "<p>سجل نطاق .com الخاص بك مع إدارة DNS وخصوصية النطاق.</p>",
        "price": "10.00",
        "duration": null,
        "plan": 1,
        "unit": 1
    },
    {
        "id": 2,
        "name": "Domaine Registration .net",
        "description": "Domain name registration services for .net",
        "description_html": "<p>Enregistrez votre domaine .net avec gestion DNS et confidentialité de domaine.</p>",
        "description_html_en": "<p>Register your .net domain with DNS management and domain privacy.</p>",
        "description_html_ar": "<p>سجل نطاق .net الخاص بك مع إدارة DNS وخصوصية النطاق.</p>",
        "price": "12.00",
        "duration": null,
        "plan": 2,
        "unit": 1
    },
        ], 
      };
    },
    async created() {
      await this.fetchDomains();
    },
    methods: {
      async fetchDomains() {
        try {
          const accessToken = localStorage.getItem('accessToken');
          const response = await axiosInstance.get('/orders/domains/', {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          });
          if (response.status===200) {
             this.domains = response.data;
          }
       
        } catch (error) {
          console.error('Error fetching domains:', error);
        }
      },
      async searchDomain() {
        console.log(`Searching for domain: ${this.domainName}`);
      },
    },
    computed: {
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
  .v-text-field input {
    border-radius: 25px;
  }
  .domain-item {
    transition: transform 0.3s ease, background-color 0.3s ease;
    padding: 10px;
  }
  
  .domain-item:hover {
    transform: scale(1.05); 
    background-color: rgba(106, 27, 154, 0.1); 
    cursor: pointer;
  }
  </style>
  