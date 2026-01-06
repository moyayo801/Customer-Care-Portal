<template>
  <!-- Title Section -->
  <v-card class="mb-3 card">
    <v-card-title class="text-h5">{{ this.$t('domaintable.Domains') }}</v-card-title>
  </v-card>
  
   <!-- Statistics Card -->
   <v-container fluid>
    <v-row>
      <v-col cols="12" sm="6" md="3" class="d-flex">
        <CardComponent
          :title="this.$t('domaintable.TotalDomains')"
          :value="String(stats.total)"
          icon="mdi-domain"
          altText="total servers icon"
        />
      </v-col>
      <v-col cols="12" sm="6" md="3" class="d-flex">
        <CardComponent
          :title="this.$t('domaintable.ActiveDomains')"
          :value="String(stats.active)"
          icon="mdi-check-circle"
          altText="running servers icon"
        />
      </v-col>
      <v-col cols="12" sm="6" md="3" class="d-flex">
        <CardComponent
          :title="this.$t('domaintable.PendingDomains')"
          :value="String(stats.pending)"
          icon="mdi-clock-alert"
          altText="stopped servers icon"
        />
      </v-col>
      <v-col cols="12" sm="6" md="3" class="d-flex">
        <CardComponent
          :title="this.$t('domaintable.SuspendedDomains')"
          :value="String(stats.suspended)"
          icon="mdi-alert-circle"
          altText="overloaded servers icon"
        />
      </v-col>
    </v-row>
  </v-container>
  
  <v-container>
    <div class="d-flex justify-between btn elevation-1">
      <div class="orders-history-container">
        <span class="orders-history-text">{{ this.$t('domaintable.DomainsHistory') }}</span>
        <p class="orders-history-description">{{ this.$t('domaintable.View') }}</p>
      </div>
      <!-- <div>
        <v-btn @click="performActionOnSelected" class="button-18 text-none">
          <v-icon small>mdi-arrow-down-bold-circle-outline</v-icon>{{ this.$t('domaintable.Export') }}
        </v-btn>
      </div> -->
    </div>

    <v-data-table
      :headers="headers"
      :items="transformedDomains"
      item-key="id"
      class="elevation-1"
      :mobile="isMobile"
      hover
      :no-data-text="$t('orders.noDataText')"
      :items-per-page-text="$t('orders.itemsPerPageText')"
      hide-default-footer
      disable-pagination
    >

      <!-- Status Column with Icon and Name -->
      <template v-slot:item.created_at="{ item }">
        <span>
          <v-icon small>mdi-calendar-range</v-icon>
          {{ formatDate(item.created_at) }}
        </span>
      </template>
              <!-- Status Column with Icon and Name -->
              <template v-slot:item.activated_at="{ item }">
        <span>
          <v-icon small>mdi-calendar-range</v-icon>
          {{ formatDate(item.activated_at) }}
        </span>
      </template>

      <!-- Status Column with Icon and Name -->
      <template v-slot:item.name="{ item }">
        <span>
          <v-icon small>mdi-domain</v-icon>
          {{ item.name }}
        </span>
      </template>
      
      <!-- Owner Column -->
      <template v-slot:item.owner="{ item }">
        <span>
          <v-icon small>mdi-account-box-outline</v-icon>
          {{ item.owner }}
        </span>
      </template>

      <!-- Status Column -->
      <template v-slot:item.status_display="{ item }">
        <span :style="{ color: getStatusDetails(item.status).color }">
          <v-icon  small>{{ getStatusDetails(item.status).icon }}</v-icon>
          {{item.status_display}}
        </span>
      </template>

      <!-- Status Column with Icon and Name -->
      <template v-slot:item.expiration_date="{ item }">
        <span>
          <v-icon small>mdi-calendar-range</v-icon>
          {{ formatDate(item.expiration_date) }}
        </span>
      </template>

      <!-- Slot for Action Icons -->
      <!-- <template v-slot:item.actions="{ item }">
        <div class="d-flex justify-end">
          <v-icon style="margin-right: 30px;" small color="#ffcd39" @click="editDomain(item)">mdi-pencil-outline</v-icon>
          <v-icon small color="#EE4B2B" @click="deleteDomain(item)">mdi-close</v-icon>
        </div>
      </template> -->

    </v-data-table>
    <v-pagination
        v-model="this.currentPage"
        :length="this.totalPages"
        @update:modelValue="fetchDomains"
    ></v-pagination>
  </v-container>
</template>

<script>
import axiosInstance from '@/plugins/axios'; // Adjust the import based on your file structure
import CardComponent from '@/components/Card.vue';

export default {
  components: {
    CardComponent,
  },
  data() {
    return {
      stats: {
      total: 0,
      active: 0,
      pending: 0,
      suspended: 0,
     
    },
      sumtab:{},
      currentPage: 1,
      totalPages: 0,
      itemsPerPage: 5,
      domains: [],
      transformedDomains: [],
      isMobile: false,
    };
  },
  computed: {
  headers() {
    return [
        { title:this.$t('domaintable.DomainID'), value: 'id', align: 'start', sortable: true },
        { title:this.$t('domaintable.CreatedAt'), value: 'created_at', sortable: true },
        { title: this.$t('domaintable.ActivatedAt'), value: 'activated_at', sortable: true },
        { title:this.$t('domaintable.DomainName'), value: 'name', sortable: true },
        { title:this.$t('domaintable.Owner'), value: 'owner', align: 'start' },
        { title:this.$t('domaintable.Status'), value: 'status_display', align: 'start', sortable: true },
        { title:this.$t('domaintable.ExpirationDate'), value: 'expiration_date', sortable: true },
    ];
  },
  isar() {
    return this.$i18n.locale === 'ar';
  },
  isen() {
    return this.$i18n.locale === 'en';
  },
},
  created() {
    this.fetchStatistics();
    this.fetchDomains();
    this.checkIfMobile();
    window.addEventListener('resize', this.checkIfMobile);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.checkIfMobile);
  },
  mounted(){
    this.fetchStatistics();
    this.fetchDomains();
  },
  watch: {
    '$i18n.locale': function() {
      this.fetchStatistics()
      this.fetchDomains();
    },
    },
  methods: {
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };

      // Define locales with 'nu-latn' to force Latin numerals
      const language = this.isar ? 'ar-EG-u-nu-latn' : (this.isen ? 'en-US' : 'fr-FR');

      return new Intl.DateTimeFormat(language, options).format(new Date(dateString));
    },

    getStatusDetails(status) {
      switch (status) {
        case 'Actif':
          return { icon: 'mdi-check-circle', color: 'green' };
        case 'Inactif':
          return { icon: 'mdi-cancel', color: 'red' };
        case 'En attente':
          return { icon: 'mdi-clock-alert', color: 'orange' };
        case 'Suspendu':
          return { icon: 'mdi-alert-circle', color: 'purple' };
        default:
          return { icon: 'mdi-help-circle', color: 'blue' };
      }
    },

    async fetchDomains() {
      const accessToken = localStorage.getItem('accessToken');
      
      
      await axiosInstance
        .get(`/orders/domains/user/?page=${this.currentPage}`, {
          headers: {
            'Accept-Language': this.$i18n.locale,
            Authorization: `Bearer ${accessToken}`,
          },
        })
        .then((response) => {
          this.domains = response.data.results;
          this.totalPages = Math.ceil(response.data.count / this.itemsPerPage);
  
          // Calculate stats
          this.stats.total = this.sumtab.domains.total;
          this.stats.active = this.sumtab.domains.Actif;
          this.stats.inactive = this.sumtab.domains.Inactif;
          this.stats.pending = this.sumtab.domains['En attente'];
          this.stats.suspended = this.sumtab.domains.Suspendu;

          // Sort domains by creation date (most recent first)
          this.domains.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

          this.transformDomains();
        })
        .catch((error) => {
          console.error('Error fetching domains:', error);
        });
    },

    transformDomains() {
      this.transformedDomains = this.domains.map(domain => {
        return {
          id: domain.id,
          created_at: domain.created_at,
          activated_at: domain.activated_at,
          expiration_date: domain.expiration_date,
          name: domain.name,
          owner: domain.owner, // Assuming the owner object has the username
          status: domain.status,
          status_display:domain.status_display
        };
      });
    },
    async fetchStatistics() {
      this.isloading=true
      const accessToken = localStorage.getItem('accessToken');
      try {
        const response = await axiosInstance.get('/orders/customer/stats/',{
                headers: {
                  Authorization: `Bearer ${accessToken}`,
                },
              });
        this.sumtab = response.data;                                
      } catch (error) {
        console.error('Error fetching ticket statistics:', error);
      }finally {
        this.isloading = false;
      }
    },
    checkIfMobile() {
      this.isMobile = window.innerWidth < 600; // Adjust this value as needed
    },

    editDomain(domain) {
      // Implement your domain edit logic here
    },

    deleteDomain(domain) {
      // Implement your domain delete logic here
    },
  },
};
</script>

<style scoped>
.v-card{
margin-left: 59px;
margin-right: 59px;
}
.v-card-title{
font-weight: 600;
font-family: 'Lexend', sans-serif;
}
.v-data-table th,
.v-data-table td {
padding: 12px 16px;
}

.v-simple-table th,
.v-simple-table td {
padding: 12px 16px;
}

.v-data-table {
width: 100%;
font-family: 'Lexend', sans-serif;
font-size: 13.2px;
}

.v-data-table th {
font-weight: bold;
}

.v-data-table td {
font-size: 14px;
}

.v-container {
max-width: 95%;
max-height: 95%;
margin: auto;
}

.v-icon {
margin-right: 10px;
cursor: pointer;
}

.d-flex {
display: flex;
align-items: start
}

.justify-end {
justify-content: flex-end;
}

.font-weight-bold {
font-weight: bold;
}
.custom-icon{
padding-right: 15px;
}
.round-icon {
width: 36px;
height: 36px; 
border-radius: 50%; 
display: flex; 
justify-content: center;
align-items: center;
background-color: rgba(0, 0, 0, 0.1); 
transition: background-color 0.2s ease; 
}

.round-icon:hover {
background-color: rgba(0, 0, 0, 0.2); 
}

.selected-icon {
color: blue; 
}
.orders-history-container {
display: flex;
flex-direction: column; 
align-items: start;
margin-left: 21px;
margin-bottom: 10px;
margin-top: 5px
}
.justify-end {
justify-content: flex-end;
}

.mb-2 {
margin-bottom: 16px; 
}
.btn{
background-color: white;
margin-bottom: 0px;
border-radius: 8px 8px 0 0;
}
.justify-between {
justify-content: space-between; 
}

.v-btn {
margin-top: 15px; 
margin-bottom: 12px;
margin-right: 10px;
}
.orders-history-text {
font-weight: bold;
font-family: "Lexend", sans-serif;
font-size: 25px;
margin: 0; 
}
.orders-history-description {
font-size: 13px; 
color: gray;
margin: 0; 
margin-top: 5px; 
}

.button-18 {
align-items: center;
background-color: #ffcd39;
border: 0;
border-radius: 100px;
box-sizing: border-box;
color: #ffffff;
cursor: pointer;
font-family: "Lexend", sans-serif;
 font-size: 14px;
font-weight: 600;
max-width: 400px;
min-height: 40px;
min-width: 0px;
overflow: hidden;
padding: 0px;
padding-left: 10px;
padding-right: 10px;
}

.button-18:hover,
.button-18:focus { 
background-color: black;
color: #ffffff;
}

.button-18:active {
background: #09223b;
color: rgb(255, 255, 255, .7);
}

.button-18:disabled { 
cursor: not-allowed;
background: rgba(0, 0, 0, .08);
color: rgba(0, 0, 0, .3);
}
.payment-icon {
width: 20px;
height: 20px; 
margin-right: 8px;
}
</style>  