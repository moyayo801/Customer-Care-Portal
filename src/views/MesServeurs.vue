<template>
  <!-- Title Section -->
  <v-card class="mb-3">
    <v-card-title class="text-h5">{{ $t('serverlang.title') }}</v-card-title>
  </v-card>
  
  <!-- Servers Cards Section -->
  <!-- <ServersCards
    :totalServers="servers.length"
    :runningServers="servers.filter(server => server.status === 'running').length"
    :stoppedServers="servers.filter(server => server.status === 'stopped').length"
    :overloadedServers="servers.filter(server => server.status === 'overloaded').length"/>

   -->
  <v-container>
    <div class="d-flex justify-between btn elevation-1">
      <div class="orders-history-container">
        <span class="orders-history-text">{{ $t('serverlang.history') }}</span>
        <p class="orders-history-description">{{ $t('serverlang.description') }}</p> <!-- Description -->
      </div>
      <div>
      </div>
    </div>

    <v-data-table
      :headers="headers"
      :items="transformedOrders"
      item-key="id"
      hide-default-footer
      disable-pagination
      class="elevation-1"
      :mobile="isMobile"
      hover
      :no-data-text="$t('orders.noDataText')"
      :items-per-page-text="$t('orders.itemsPerPageText')"
    >
      <!-- Status Column with Icon and Name -->
      <template v-slot:item.date="{ item }">
        <span>
          <v-icon small>mdi-calendar-range</v-icon>
          {{ item.date }}
        </span>
      </template>

      <!-- Status Column with Icon and Name -->
      <template v-slot:item.username="{ item }">
        <span>
          <v-icon small>mdi-account-box-outline</v-icon>
          {{ item.username }}
        </span>
      </template>

      <!-- Status Column with Icon and Name -->
      <template v-slot:item.ip="{ item }">
        <span>
          <v-icon small>mdi-ip</v-icon>
          {{ item.ip }}
        </span>
      </template>

      <!-- Slot for Action Icons -->
      <template v-slot:item.actions="{ item }">
        <div class="d-flex justify-end">
          <v-icon style="margin-right: 30px;" small color="#ffcd39" @click="exploreSite(item)">
            mdi-account-key-outline
          </v-icon>
        </div>
      </template>

    </v-data-table>
    <v-pagination
          v-model="this.currentPage"
          :length="this.totalPages"
          @update:modelValue="fetchservers"
    ></v-pagination>
  </v-container>
</template>

<script>
import axiosInstance from '@/plugins/axios';
import ServersCards from '../components/serverCards.vue'; // Adjust the import based on your file structure
import cib from '@/assets/cib3.png';
import upon from '@/assets/upon.webp';
import * as XLSX from 'xlsx';

export default {
  components: {
    ServersCards,
  },
  data() {
    return {
      servers: [],
      transformedOrders: [],
      selectedpayment: [],
      isMobile: false,
      currentPage: 1,
      totalPages: 0,
      itemsPerPage: 5,
    };
  },
  computed: {
  headers() {
    return [
      { title: this.$t('serverlang.serverId'), value: 'id', align: 'start', sortable: true },
      { title: this.$t('servers.hostname'), value: 'hostname', sortable: true },
      { title: this.$t('serverlang.date'), value: 'date', sortable: true },
      { title: this.$t('servers.username'), value: 'username', align: 'start' },
      { title: this.$t('servers.password'), value: 'password', sortable: true },  
      { title: this.$t('serverlang.ip'), value: 'ip', align: 'center', sortable: true },
      { title: this.$t('servers.cpu'), value: 'cpu', sortable: true },
      { title: this.$t('servers.ram'), value: 'ram', sortable: true },
      { title: this.$t('servers.storage'), value: 'storage', sortable: true },
      { title: this.$t('servers.os'), value: 'os', sortable: true },
      { title: this.$t('sitecard.explore'), value: 'actions', align: 'center', sortable: false },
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
    this.fetchservers();
    this.checkIfMobile();
    window.addEventListener('resize', this.checkIfMobile);
  },
  beforeDestroy() {
    window.removeEventListener('resize', this.checkIfMobile);
  },
  watch: {
        '$i18n.locale': function() {
          this.fetchservers();
        },
      },
  methods: {
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };

      // Define locales with 'nu-latn' to force Latin numerals
      const language = this.isar ? 'ar-EG-u-nu-latn' : (this.isen ? 'en-US' : 'fr-FR');

      return new Intl.DateTimeFormat(language, options).format(new Date(dateString));
    },

    exploreSite(item) {
      // Redirect to the site URL
      window.open(item.hostname.startsWith('http') ? item.hostname : 'http://' + item.hostname, '_blank');
    },

    fetchservers() {
      const accessToken = localStorage.getItem('accessToken');
      axiosInstance
        .get(`/orders/server/list/?page=${this.currentPage}`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        })
        .then((response) => {
          this.servers = response.data;
          this.totalPages = Math.ceil(response.data / this.itemsPerPage);
          
          // Sort servers by date (most recent first)
          this.servers.sort((a, b) => new Date(b.creation_date) - new Date(a.creation_date));

          this.transformOrders();
        })
        .catch((error) => {
          console.error('Error fetching servers:', error);
        });
    },

    transformOrders() {
      this.transformedOrders = this.servers.map(server => {
        return {
          id: server.id,
          hostname:server.hostname,
          date: this.formatDate(server.creation_date), // Format the date here
          cpu:server.cpu,
          password:server.password,
          username:server.username,
          ram: server.ram,
          storage: server.storage,
          os: server.os,
          ip:server.ip_address,
        };
      });
    },

    checkIfMobile() {
      this.isMobile = window.innerWidth < 600; // Adjust this value as needed
    },
  },
};
</script>


<style scoped>
.v-card{
  margin-left: 60px;
  margin-right: 60px;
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
  width: 36px; /* Adjust size as needed */
  height: 36px; /* Adjust size as needed */
  border-radius: 50%; /* Makes it round */
  display: flex; /* Centers the icon */
  justify-content: center; /* Centers the icon */
  align-items: center; /* Centers the icon */
  background-color: rgba(0, 0, 0, 0.1); /* Optional: add a background color */
  transition: background-color 0.2s ease; /* Smooth transition for hover effect */
}

.round-icon:hover {
  background-color: rgba(0, 0, 0, 0.2); /* Darker background on hover */
}

.selected-icon {
  color: blue; /* Change this to your desired color */
}
.orders-history-container {
  display: flex;
  flex-direction: column; /* Stack items vertically */
  align-items: start;
  margin-left: 21px;
  margin-bottom: 10px;
  margin-top: 5px
}
.justify-end {
  justify-content: flex-end;
}

.mb-2 {
  margin-bottom: 16px; /* Adjust this value as needed */
}
.btn{
  background-color: white;
  margin-bottom: 0px;
  border-radius: 8px 8px 0 0;
}
.justify-between {
  justify-content: space-between; /* Space between the text and button */
}
/* Ensure the button is visually cohesive with the table */
.v-btn {
  margin-top: 15px; /* Adjust if needed to align with table header */
  margin-bottom: 12px;
  margin-right: 10px;
}
.orders-history-text {
  font-weight: bold; /* Example styling */
  font-family: "Lexend", sans-serif;
  font-size: 25px;
  margin: 0; /* Remove any default margin */
}
.orders-history-description {
  font-size: 13px; /* Smaller font size for description */
  color: gray; /* Color for the description */
  margin: 0; /* Remove any default margin */
  margin-top: 5px; /* Space between title and description */
}
/* CSS */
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
  width: 20px; /* Adjust size as needed */
  height: 20px; /* Adjust size as needed */
  margin-right: 8px; /* Space between image and text */
}
</style>
