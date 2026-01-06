<template>
    <!-- Title Section -->
    <h6>{{ $t('messites.subtitle') }}</h6> <!-- Subtitle -->
    <h1>{{ $t('messites.title') }}</h1> <!-- Main Title -->
  
    <div class="sites-container">
      <SiteCard v-for="site in sites" :key="site.id" :site="site" />
    </div>
  </template>
  
  <script>
  import axiosInstance from '@/plugins/axios';
  import SiteCard from '../components/siteCard.vue'; // Adjust the path as necessary
  
  export default {
    components: {
      SiteCard,
    },
    data() {
      return {
        sites: [],
      };
    },
    created() {
      this.fetchSites();
    },
    methods: {
      fetchSites() {
        const accessToken = localStorage.getItem('accessToken');
        axiosInstance
          .get(`/orders/sites/`, {
            headers: {
              Authorization: `Bearer ${accessToken}`,
            },
          })
          .then((response) => {
            this.sites = response.data;
  
            // Sort orders by date (most recent first)
            this.sites.sort((a, b) => new Date(b.date) - new Date(a.date));
          })
          .catch((error) => {
            console.error('Error fetching sites:', error);
          });
      },
    },
  };
  </script>
  
  <style scoped>
  .sites-container {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 20px; /* Adjust spacing for smaller screens */
    padding: 20px; /* Add padding for better spacing */
  }
  
  @media (min-width: 600px) {
    .sites-container {
      gap: 40px; /* Increased gap for larger screens */
    }
  }
  
  @media (min-width: 960px) {
    .sites-container {
      gap: 60px; /* Even larger gap for larger screens */
    }
  }
  
  .v-card {
    flex: 1 1 calc(100% - 40px); /* Adjust width to fill space */
    max-width: 300px; /* Set a maximum width for cards */
    margin: 20px; /* Ensure some margin around cards */
  }
  
  @media (min-width: 600px) {
    .v-card {
      flex: 1 1 calc(50% - 40px); /* Two cards per row on medium screens */
    }
  }
  
  @media (min-width: 960px) {
    .v-card {
      flex: 1 1 calc(33.33% - 40px); /* Three cards per row on larger screens */
    }
  }
  
  .v-card-title {
    font-weight: 600;
    font-family: 'Lexend', sans-serif;
  }
  
  h6 {
    text-align: center;
    color: #ffcc00;
  }
  
  h1 {
    text-align: center;
    margin-bottom: 60px;
  }
  </style>
  