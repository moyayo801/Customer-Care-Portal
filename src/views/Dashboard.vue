<template>
  <v-container :class="{ rtl: isRtl }">
    <!-- Title and Description -->
    <v-row class="mb-4 text-start text-md-left">
      <v-col cols="12">
        <h1 class="display-1 font-weight-bold mb-2">
          {{ $t('dashboard.welcomeTitle') }}
          <span class="dashboard-title">Kunta Cloud</span>
        </h1>
        <p class="text-subtitle-1 mb-4">
          {{ $t('dashboard.welcomeSubtitle') }}
        </p>
      </v-col>
    </v-row>
    <v-row class="d-flex" v-if="!isLoggedIn">
      <!-- Dashboard Cards: Two on the left -->
      <v-col cols="12" md="16">
        <v-row>
          <!-- Active Sites Card -->
          <v-col cols="12" sm="6" class="mb-4">
            <v-card class="pa-4" elevation="3">
              <v-icon size="48" class="mb-3 custom">mdi-web</v-icon>
              <v-card-title class="text-h6">{{ $t('dashboard.activeSites') }}</v-card-title>
              <v-card-text>{{ $t('dashboard.activeSitesDescription') }}</v-card-text>
              <v-card-actions>
                <v-btn @click="$router.push({ name: 'login' })" color="primary" outlined>{{ $t('dashboard.activeSites') }}</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>

          <!-- Servers Card -->
          <v-col cols="12" sm="6" class="mb-4">
            <v-card class="pa-4" elevation="3">
              <v-icon size="48" class="mb-3 custom">mdi-server</v-icon>
              <v-card-title class="text-h6">{{ $t('dashboard.servers') }}</v-card-title>
              <v-card-text>{{ $t('dashboard.serversDescription') }}</v-card-text>
              <v-card-actions>
                <v-btn @click="$router.push({ name: 'login' })" color="primary" outlined>{{ $t('dashboard.servers') }}</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>

          <!-- Orders Card -->
          <v-col cols="12" sm="6" class="mb-4">
            <v-card class="pa-4" elevation="3">
              <v-icon size="48" class="mb-3 custom">mdi-cart</v-icon>
              <v-card-title class="text-h6">{{ $t('dashboard.orders') }}</v-card-title>
              <v-card-text>{{ $t('dashboard.ordersDescription') }}</v-card-text>
              <v-card-actions>
                <v-btn @click="$router.push({ name: 'login' })" color="primary" outlined>{{ $t('dashboard.orders') }}</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>

          <!-- Payment History Card -->
          <v-col cols="12" sm="6" class="mb-4">
            <v-card class="pa-4" elevation="3">
              <v-icon size="48" class="mb-3 custom">mdi-credit-card</v-icon>
              <v-card-title class="text-h6">{{ $t('dashboard.paymentHistory') }}</v-card-title>
              <v-card-text>{{ $t('dashboard.paymentHistoryDescription') }}</v-card-text>
              <v-card-actions>
                <v-btn @click="$router.push({ name: 'login' })" color="primary" outlined>{{ $t('dashboard.paymentHistory') }}</v-btn>
              </v-card-actions>
            </v-card>
          </v-col>
        </v-row>
      </v-col>
    </v-row>



  <v-row class="d-flex" v-if="isLoggedIn" align="center" justify="end">
  <!-- Dashboard Cards: Two on the left -->
  <v-col cols="12" md="8">
    <v-row>
      <!-- Active Sites Card -->
      <v-col cols="12" sm="6" class="mb-4">
        <v-card class="pa-4" elevation="3">
          <v-icon size="48" class="mb-3 custom">mdi-web</v-icon>
          <v-card-title class="text-h6">{{ $t('dashboard.activeSites') }}</v-card-title>
          <v-card-text>{{ $t('dashboard.activeSitesDescription') }}</v-card-text>
          <v-card-actions>
            <v-btn @click="$router.push({ name: 'MesSites' })" color="primary" outlined>{{ $t('dashboard.activeSites') }}</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>

      <!-- Servers Card -->
      <v-col cols="12" sm="6" class="mb-4">
        <v-card class="pa-4" elevation="3">
          <v-icon size="48" class="mb-3 custom">mdi-server</v-icon>
          <v-card-title class="text-h6">{{ $t('dashboard.servers') }}</v-card-title>
          <v-card-text>{{ $t('dashboard.serversDescription') }}</v-card-text>
          <v-card-actions>
            <v-btn @click="$router.push({ name: 'serveurs' })" color="primary" outlined>{{ $t('dashboard.servers') }}</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>

      <!-- Orders Card -->
      <v-col cols="12" sm="6" class="mb-4">
        <v-card class="pa-4" elevation="3">
          <v-icon size="48" class="mb-3 custom">mdi-cart</v-icon>
          <v-card-title class="text-h6">{{ $t('dashboard.orders') }}</v-card-title>
          <v-card-text>{{ $t('dashboard.ordersDescription') }}</v-card-text>
          <v-card-actions>
            <v-btn @click="$router.push({ name: 'orders' })" color="primary" outlined>{{ $t('dashboard.orders') }}</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>

      <!-- Payment History Card -->
      <v-col cols="12" sm="6" class="mb-4">
        <v-card class="pa-4" elevation="3">
          <v-icon size="48" class="mb-3 custom">mdi-credit-card</v-icon>
          <v-card-title class="text-h6">{{ $t('dashboard.paymentHistory') }}</v-card-title>
          <v-card-text>{{ $t('dashboard.paymentHistoryDescription') }}</v-card-text>
          <v-card-actions>
            <v-btn @click="$router.push({ name: 'payment' })" color="primary" outlined>{{ $t('dashboard.paymentHistory') }}</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-col>

  <!-- User Details Card: Positioned on the right -->
  <v-col cols="12" md="4" class="user">
    <user-details-card
      :first-name="firstName"
      :last-name="lastName"
      :email="email"
      :account-creation-date="createdAt"
    />
  </v-col>
  </v-row>


    <!-- Services Section -->
    <v-row class="my-8">
      <v-col cols="12">
        <h2 class="font-weight-bold">{{ $t('dashboard.ourServices') }}</h2>
        <p class="text-subtitle-1">{{ $t('dashboard.servicesSubtitle') }}</p>
      </v-col>

      <!-- Domain Names Service -->
      <v-col cols="12" sm="6" md="3" class="mb-4">
        <v-card class="pa-4 square-card elevation-3">
          <v-card-title class="text-h6">{{ $t('dashboard.domainNames') }}</v-card-title>
          <v-card-text class="description-text">{{ $t('dashboard.domainNamesDescription') }}</v-card-text>
          <v-card-actions>
            <v-btn color="primary" @click="$router.push({ name: 'domain/registration' })" outlined>{{ $t('dashboard.domainNames') }}</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>

      <!-- Web Hosting Service -->
      <v-col cols="12" sm="6" md="3" class="mb-4">
        <v-card class="pa-4 square-card elevation-3">
          <v-card-title class="text-h6">{{ $t('dashboard.webHosting') }}</v-card-title>
          <v-card-text class="description-text">{{ $t('dashboard.webHostingDescription') }}</v-card-text>
          <v-card-actions>
            <v-btn color="primary" @click="$router.push({ name: 'hosting' })" outlined>{{ $t('dashboard.webHosting') }}</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>

      <!-- VPS Service -->
      <v-col cols="12" sm="6" md="3" class="mb-4">
        <v-card class="pa-4 square-card elevation-3">
          <v-card-title class="text-h6">{{ $t('dashboard.vpsServers') }}</v-card-title>
          <v-card-text class="description-text">{{ $t('dashboard.vpsServersDescription') }}</v-card-text>
          <v-card-actions>
            <v-btn color="primary" @click="$router.push({ name: 'vps' })" outlined>{{ $t('dashboard.vpsServers') }}</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>

      <!-- Dedicated Servers Service -->
      <v-col cols="12" sm="6" md="3" class="mb-4">
        <v-card  class="pa-4 square-card elevation-3">
          <v-card-title class="text-h6">{{ $t('dashboard.dedicatedServers') }}</v-card-title>
          <v-card-text class="description-text">{{ $t('dashboard.dedicatedServersDescription') }}</v-card-text>
          <v-card-actions>
            <v-btn color="primary" @click="$router.push({ name: 'dedicated' })" outlined>{{ $t('dashboard.dedicatedServers') }}</v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>

    <!-- Footer -->
    <footer>
      <v-row>
        <v-col class="text-center">
          <p :class="{ rtlrights: isRtl }"> Kunta Cloud &copy; {{ new Date().getFullYear() }} {{ $t('dashboard.rightsReserved') }}</p>
        </v-col>
      </v-row>
    </footer>
  </v-container>
</template>

<script>
import UserDetailsCard from '../components/UserDetailsCard.vue';
import { mapState,  mapGetters } from 'vuex';

export default {
  name: 'DashboardPage',
  components: {
    UserDetailsCard,
  },
  data() {
    return {
      user: {
        firstName: this.firstName,
        lastName: this.lastName,
        email: 'john.doe@example.com',
        activeSites: 3,
        ordersCount: 5,
        paymentHistoryCount: 10,
      },
    };
  },
  computed: {
    ...mapGetters('user', ['isLoggedIn', 'id']), 
    TopbarDir() {
      return this.language === 'ar' ? 'rtl' : 'ltr'; 
    },
    userName() {
      return `${this.firstName} ${this.lastName}`.trim();
    },
    isRtl() {
      return this.$i18n.locale === 'ar';
    },
    ...mapState('user', ['firstName', 'lastName', 'email','createdAt']),
  } 
};
</script>

<style scoped>
.custom{
  margin-left: 3%;

}

h1 {
  font-size: 3rem;
  color: #ffcd39;
  margin-bottom: 15px;
}

.dashboard-title {
  display: block;
  color: #333;
  font-size: 3.6rem;
}

p {
  font-size: 1.2rem;
  color: #666;
  margin-top: 30px;
  margin-bottom: 29px;
}

.v-card {
  border-radius: 16px;
  overflow: hidden;
  transition: transform 0.3s ease-in-out;
}

.v-card-text {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}


.v-card:hover {
  transform: translateY(-5px);
}

.square-card {
  border-radius: 0;
  text-align: left;
  transition: box-shadow 0.3s ease-in-out;
  margin-top: 0%;
  min-height: 200px;
  height: 200px;
}

.square-card:hover {
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
}

.description-text {
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
  min-height: 3em; 
  line-height: 1.5em;
}

.user-info {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.user-field {
  display: flex;
  align-items: center;
  font-size: 1rem;
  color: #444;
}

.user-field v-icon {
  margin-right: 8px;
  color: #6200ea;
}

.user-statistics {
  display: flex;
  justify-content: space-between;
  margin-top: 16px;
}

.stat {
  text-align: center;
}

.stat-value {
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
}


.stat-label {
  font-size: 0.875rem;
  color: #888;
}

@media (max-width: 960px) {
  h1 {
    font-size: 2rem;
  }

  p {
    font-size: 1rem;
  }

  .dashboard-title {
    font-size: 2.5rem;
  }
}
</style>
