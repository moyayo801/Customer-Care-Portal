<template>

  <v-container v-if="sites.length===0" class="empty-container">
          <v-avatar size="140" color="rgba(150, 150, 150, 0.233)" class="custom-avatar">
            <v-icon class="site_icon" color="#999" size="100">mdi-sitemap</v-icon>
          </v-avatar>
       <p class="info">{{ $t('messites.vide') }}</p>
       <v-btn class="btn"  @click="$router.push({ name: 'hosting' })">{{ $t('messites.btn') }}</v-btn>
  </v-container>

  <v-container v-else class="mt-4" fluid>
      <!-- Title Section -->
    <h6>{{ $t('messites.subtitle') }}</h6> <!-- Subtitle -->
    <h1>{{ $t('messites.title') }}</h1> <!-- Main Title -->
    <v-row justify="center" align="start" class="g-6">
      <v-col v-for="site in sites" :key="site.id" cols="12" sm="6" md="4">
        <v-card align="center" class="elevation-2 hover-effect card">
          <div v-if="loading[site.id]" class="loading-spinner">
            <v-progress-circular indeterminate color="yellow"></v-progress-circular>
          </div>
          <iframe
            v-else
            :src="site.url"
            height="200px"
            width="100%"
            class="site-iframe"
            @load="handleIframeLoad(site.id)"
            @loadstart="setLoading(site.id, true)"
            @loadend="setLoading(site.id, false)"
          ></iframe>
          <v-card-title align="center">
            <v-icon color="#ffcd39" size="40px" class="icon">mdi-web</v-icon>
            <span>{{ site.name }}</span>
          </v-card-title>
          <v-card-subtitle>
            <p class="description">{{ site.description }}</p>
          </v-card-subtitle>
          <v-card-text align="center" class="details">
            <p>
              <v-icon class="custom-icon" small>mdi-account-key</v-icon>
              <strong>{{ $t('sitecard.username') }}:</strong> {{ site.username }}
            </p>
            <p>
              <v-icon class="custom-icon" small>mdi-lock-outline</v-icon>
              <strong>{{ $t('sitecard.password') }}:</strong> {{ site.password }}
            </p>
            <p>
              <v-icon class="custom-icon" small>mdi-ip</v-icon>
              <strong>{{ $t('sitecard.address') }}:</strong> {{ site.ip_address }}
            </p>
          </v-card-text>
          <v-card-actions>
            <v-btn color="#ffcd39" :href="site.url" target="_blank">{{ $t('sitecard.explore') }}</v-btn>
            <v-btn color="black" @click="managesite(site)" target="_blank">{{ $t('sitecard.details') }}</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import axiosInstance from '../plugins/axios';

export default {
  data() {
    return {
      sites: [], // Initialize an empty array to hold the sites
      loading: {} // Object to hold loading states for each iframe
    };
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

          // Sort sites by creation date (most recent first)
          this.sites.sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
        })
        .catch((error) => {
          console.error('Error fetching sites:', error);
        });
    },
    handleIframeLoad(siteId) {
      // Handle iframe load event
    },
    setLoading(siteId, state) {
      this.$set(this.loading, siteId, state); // Update loading state
    },
    managesite(site){

       const form = document.createElement('form');
          form.method = 'POST';
          form.action = site.managed_url;

          const usernameInput = document.createElement('input');
          usernameInput.type = 'hidden';
          usernameInput.name = 'login_name';
          usernameInput.value = site.username;

          const passwordInput = document.createElement('input');
          passwordInput.type = 'hidden';
          passwordInput.name = 'passwd';
          passwordInput.value = site.password;

          const localeInput = document.createElement('input');
          localeInput.type = 'hidden';
          localeInput.name = 'locale_id';
          localeInput.value = 'default'; // Default locale

          form.appendChild(usernameInput);
          form.appendChild(passwordInput);
          form.appendChild(localeInput);

          document.body.appendChild(form);
          form.submit(); // Automatically submit the form
    }
  },
  mounted() {
    this.fetchSites(); // Call the method when the component is mounted
  }
};
</script>

<style scoped>
body {
  font-family: 'Lexend', sans-serif;
}

.icon {
  margin: 5px;
  margin-right: 18px;
  font-size: 30px;
}

.custom-icon {
  margin: 5px;
  margin-right: 18px;
}

.loading-spinner {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.empty-container{
  text-align: center;
  display: block;
  justify-content: center;
  align-items: center;
  margin-top: 7%;
}
.info{
 font-weight: 450;
 font-size: 18px;
 margin:5% 0%;
 text-align: center;
}
.btn{
  padding: 5px 15px; 
  font-size: 18px; 
  font-weight: bold;
  text-align: center; 
  border: none;
  background-color: #ffce39; 
  color: rgb(0, 0, 0,0.9);
  border-radius: 20px; 
  cursor: pointer;
  height: 40px; 
  margin: 5px;
}
.btn:hover{
  background-color: #ffce3978; 
  transform: scale(1.02);
}
h6 {
  text-align: center;
  color: #ffcc00;
}

h1 {
  text-align: center;
  margin-bottom: 60px;
}

.description {
  margin: 10px 0; /* Space between description and details */
  font-size: 0.95rem; /* Adjusted font size */
  font-weight: 400; /* Normal weight */
}

.details {
  font-size: 0.9rem; /* Slightly smaller font for details */
  margin-bottom: 10px; /* Space below details */
}

.card-title {
  font-size: 1.25rem; /* Increase font size for title */
  font-weight: 600; /* Medium weight for emphasis */
}

.hover-effect:hover {
  transform: translateY(-5px); /* Lift effect on hover */
  box-shadow: 0 8px 16px rgba(0, 0, 0, 0.8); /* Stronger shadow on hover */
}

.v-btn.warning {
  transition: background-color 0.3s, transform 0.2s; /* Button transition */
}

.v-btn.warning:hover {
  background-color: #e6b800; /* Darken button on hover */
  transform: scale(1.05); /* Slight scaling on hover */
}

.card {
  margin: 30px;
  border-radius: 20px;
  font-family: 'Lexend', sans-serif;
}

@media (max-width: 600px) {
  .description {
    font-size: 0.85rem; /* Smaller font for mobile */
  }
  .details {
    font-size: 0.8rem; /* Smaller font for mobile */
  }
}

@media (min-width: 1200px) {
  .card {
    margin: 20px; /* Less margin on larger screens */
  }
}
</style>
