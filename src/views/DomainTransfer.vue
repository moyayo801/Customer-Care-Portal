<template>
  <v-container class="pa-4">
    <v-row class="mb-5" justify="center">
      <v-col cols="12" md="4" class="text-center">
        <v-card outlined class="pa-4">
          <v-icon size="50" color="#ffcd39">mdi-checkbox-marked-outline</v-icon>
          <h4 class="mt-3">{{ $t('domainTransfer.requirementsMetTitle') }}</h4>
          <p>{{ $t('domainTransfer.requirementsMetDesc') }}</p>
        </v-card>
      </v-col>

      <v-col cols="12" md="4" class="text-center">
        <v-card outlined class="pa-4">
          <v-icon size="50" color="#ffcd39">mdi-lock-open-outline</v-icon>
          <h4 class="mt-3">{{ $t('domainTransfer.unlockedTitle') }}</h4>
          <p>
            {{ $t('domainTransfer.unlockedDesc') }}
            <a href="#">{{ $t('domainTransfer.learnMore') }}</a>
          </p>
        </v-card>
      </v-col>

      <v-col cols="12" md="4" class="text-center">
        <v-card outlined class="pa-4">
          <v-icon size="50" color="#ffcd39">mdi-key-outline</v-icon>
          <h4 class="mt-3">{{ $t('domainTransfer.authCodeTitle') }}</h4>
          <p>{{ $t('domainTransfer.authCodeDesc') }}</p>
        </v-card>
      </v-col>
    </v-row>

    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-text-field
          v-model="domainName"
          :label="$t('domainTransfer.domainInputLabel')"
          variant="solo-inverted"
          hide-details
        ></v-text-field>
      </v-col>
      <v-col cols="12" md="2">
        <v-btn :height="55" color="black" class="white--text" @click="transferDomain">
          <v-icon left style="margin-right: 10px">mdi-swap-horizontal</v-icon> {{ $t('domainTransfer.transferButton') }}
        </v-btn>
      </v-col>
    </v-row>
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
              <div class="ag-courses-item_sub_title " v-html="domain.description_ar"></div>
            </div>
            <div v-else-if="isen">
              <div class="ag-courses-item_title">{{ domain.name }}</div>
              <div class="ag-courses-item_sub_title " v-html="domain.description_en"></div>
            </div>
            <div v-else>
              <div class="ag-courses-item_title">{{ domain.name }}</div>
              <div class="ag-courses-item_sub_title " v-html="domain.description"></div>
            </div>


          <div class="ag-courses-item_date-box">
            {{ $t('domains.priceLabel') }}
            <span class="ag-courses-item_date">
              {{ domain.price }}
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
  export default {
    data() {
      return {
        domainName: '',
        domains: [
        {
        "id": 1,
        "name": "Domaine Registration .com",
        "description_html": "<p>Domain name registration services</p>",
        "description": "<p>Enregistrez votre domaine .com avec gestion DNS et confidentialité de domaine.</p>",
        "description_en": "<p>Register your .com domain with DNS management and domain privacy.</p>",
        "description_ar": "<p>سجل نطاق .com الخاص بك مع إدارة DNS وخصوصية النطاق.</p>",
        "price": "10.00",
        "duration": null,
        "plan": 1,
        "unit": 1
    },
    {
        "id": 2,
        "name": "Domaine Registration .net",
        "description_html": "Domain name registration services for .net",
        "description": "<p>Enregistrez votre domaine .net avec gestion DNS et confidentialité de domaine.</p>",
        "description_en": "<p>Register your .net domain with DNS management and domain privacy.</p>",
        "description_ar": "<p>سجل نطاق .net الخاص بك مع إدارة DNS وخصوصية النطاق.</p>",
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
    computed:{
      isRtl() {
      return this.$i18n.locale === 'ar';
    },
    isen() {
      return this.$i18n.locale === 'en';
    },
    },
    methods: {
      async fetchDomains() {
        try {
          const accessToken = localStorage.getItem("accessToken");
          const response = await axiosInstance.get("/orders/domains/", {
            headers: { Authorization: `Bearer ${accessToken}` },
          });
          if (response.status === 200) {
            this.domains = response.data;
          }
        } catch (error) {
          console.error("Error fetching domains:", error);
        }
      },
      transferDomain() {
        console.log(`Transferring domain: ${this.domainName}`);
      },
    },
  };
  </script>
  
  <style scoped>
    .v-card{

min-height: 300px;
height: 300px;
}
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
