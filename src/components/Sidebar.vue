<template>
  <v-navigation-drawer
    :rail="!drawer"
    @update:model-value="$emit('update:drawer', $event)"
    app
    :location="sidebarLocation"
    :dir="sidebarDir"
    permanent
    :mobile-breakpoint="960"
    expand-on-hover
  >
    <!-- Logo Section -->
    <v-list>
      <v-list-item :prepend-avatar="klogo">
        <v-img :src="logo" height="40px" width="145px"></v-img>
      </v-list-item>
    </v-list>

    <v-divider :thickness="15" class="border-opacity-0"></v-divider>

    <!-- Dashboard -->
    <v-list density="compact" nav>
      <v-list-item value="mydashboard" @click="$router.push({ name: 'dashboard' })">
        <template v-slot:prepend>
          <v-icon class="custom-icon">mdi-view-dashboard-variant</v-icon>
        </template>
        <v-list-item-title class="custom-title">{{ $t('sidebar.dashboard') }}</v-list-item-title>
      </v-list-item>

      <!-- Billing Group -->
      <v-list-group v-if="isLoggedIn" v-model="usersOpen" prepend-icon="mdi-account-circle" :isOpen="usersOpen">
        <template v-slot:activator="{ usersOpen, props }">
          <v-list-item v-bind="props">
            <template v-slot:prepend>
              <v-icon class="custom-icon">mdi-invoice-list-outline</v-icon>
            </template>
            <v-list-item-title class="custom-title">{{ $t('sidebar.billing') }}</v-list-item-title>
          </v-list-item>
        </template>

        <v-list-item value="mesOrders" @click="closeGroup('usersOpen', 'orders')">
          <v-list-item-title class="custom-title">{{ $t('sidebar.myOrders') }}</v-list-item-title>
        </v-list-item>

        <v-list-item value="mespayment" @click="closeGroup('usersOpen', 'payment')">
          <v-list-item-title class="custom-title">{{ $t('sidebar.paymentHistory') }}</v-list-item-title>
        </v-list-item>
      </v-list-group>
    </v-list>

    <v-divider :thickness="15" class="border-opacity-0"></v-divider>

    <!-- Services Section -->
    <p v-if="drawer">{{ $t('sidebar.myServices') }}</p>

    <v-list density="compact" nav>

      <!-- Domain Name -->
      <v-list-group v-model="domainOpen" prepend-icon="mdi-web">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template v-slot:prepend>
              <v-icon class="custom-icon">mdi-web</v-icon>
            </template>
            <v-list-item-title class="custom-title">{{ $t('sidebar.domainName') }}</v-list-item-title>
          </v-list-item>
        </template>
        <v-list-item v-if="isLoggedIn" value="mesnames" @click="closeGroup('domainOpen','mesdomains')">
          <v-list-item-title class="custom-title">{{ $t('sidebar.myDomainNames') }}</v-list-item-title>
        </v-list-item>
        <v-list-item value="mesdomains" @click="closeGroup('domainOpen', 'domains')">
          <v-list-item-title class="custom-title">{{ $t('sidebar.registerDomain') }}</v-list-item-title>
        </v-list-item>

        <v-list-item value="domaintrans" @click="closeGroup('domainOpen', 'domain/transfer')">
          <v-list-item-title class="custom-title">{{ $t('sidebar.transferDomain') }}</v-list-item-title>
        </v-list-item>
      </v-list-group>

      <!-- Shared Hosting -->
      <v-list-group v-model="hostingOpen" prepend-icon="mdi-cloud-arrow-left-outline">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template v-slot:prepend>
              <v-icon class="custom-icon">mdi-cloud-arrow-left-outline</v-icon>
            </template>
            <v-list-item-title class="custom-title">{{ $t('sidebar.sharedHosting') }}</v-list-item-title>
          </v-list-item>
        </template>
        <v-list-item v-if="isLoggedIn" value="messites" @click="closeGroup('hostingOpen', 'MesSites')">
          <v-list-item-title class="custom-title">{{ $t('sidebar.mySites') }}</v-list-item-title>
        </v-list-item>
        <v-list-item value="leshosting" @click="closeGroup('hostingOpen', 'hosting')">
          <v-list-item-title class="custom-title">{{ $t('sidebar.webHosting') }}</v-list-item-title>
        </v-list-item>
      </v-list-group>

      <!-- Servers -->
      <v-list-group v-model="serversOpen" prepend-icon="mdi-server-network-outline">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template v-slot:prepend>
              <v-icon class="custom-icon">mdi-server-network-outline</v-icon>
            </template>
            <v-list-item-title class="custom-title">{{ $t('sidebar.servers') }}</v-list-item-title>
          </v-list-item>
        </template>
        <v-list-item v-if="isLoggedIn" value="messervers" @click="closeGroup('serversOpen', 'serveurs')">
          <v-list-item-title class="custom-title">{{ $t('sidebar.myServers') }}</v-list-item-title>
        </v-list-item>
        <v-list-item value="lesvps" @click="closeGroup('serversOpen', 'VPS')">
          <v-list-item-title class="custom-title">{{ $t('sidebar.vps') }}</v-list-item-title>
        </v-list-item>
      </v-list-group>

      <!-- Kubernetes Clusters -->
      <v-list-group v-model="clustersOpen" prepend-icon="mdi-network-pos">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template v-slot:prepend>
              <v-icon class="custom-icon">mdi-network-pos</v-icon>
            </template>
            <v-list-item-title class="custom-title">{{ $t('sidebar.kubernetesHosting') }}</v-list-item-title>
          </v-list-item>
        </template>
        <v-list-item v-if="isLoggedIn" value="mesclusters" @click="closeGroup('clustersOpen', 'mesclusters')">
          <v-list-item-title class="custom-title">{{ $t('sidebar.myClusters') }}</v-list-item-title>
        </v-list-item>
        <v-list-item value="lesclusters" @click="closeGroup('clustersOpen', 'Kubernetes')">
          <v-list-item-title class="custom-title">{{ $t('sidebar.kubernetesClusters') }}</v-list-item-title>
        </v-list-item>
      </v-list-group>

      <!-- Professional Email -->
      <!-- <v-list-group v-model="emailOpen" prepend-icon="mdi-email-variant">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template v-slot:prepend>
              <v-icon class="custom-icon">mdi-email-variant</v-icon>
            </template>
            <v-list-item-title class="custom-title">{{ $t('sidebar.professionalEmail') }}</v-list-item-title>
          </v-list-item>
        </template>
      </v-list-group> -->

      <!-- Backup Storage -->
      <!-- <v-list-group v-model="backupOpen" prepend-icon="mdi-database-outline">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template v-slot:prepend>
              <v-icon class="custom-icon">mdi-database-outline</v-icon>
            </template>
            <v-list-item-title class="custom-title">{{ $t('sidebar.backupStorage') }}</v-list-item-title>
          </v-list-item>
        </template>
      </v-list-group> -->

      <!-- SSL Certificates -->
      <!-- <v-list-group v-model="sslOpen" prepend-icon="mdi-shield-check-outline">
        <template v-slot:activator="{ props }">
          <v-list-item v-bind="props">
            <template v-slot:prepend>
              <v-icon class="custom-icon">mdi-shield-check-outline</v-icon>
            </template>
            <v-list-item-title class="custom-title">{{ $t('sidebar.sslCertificates') }}</v-list-item-title>
          </v-list-item>
        </template>
      </v-list-group> -->
    </v-list>

    <v-divider :thickness="5" class="border-opacity-0"></v-divider>

    <!-- Technical Support -->
    <p v-if="drawer && isLoggedIn">{{ $t('sidebar.technicalSupport') }}</p>

    <v-list density="compact" nav>
      <v-list-item v-if="isLoggedIn" value="mySupportTickets" @click="closeGroup('', 'Support')">
        <template v-slot:prepend>
          <v-icon class="custom-icon">mdi-lifebuoy</v-icon>
        </template>
        <v-list-item-title class="custom-title">{{ $t('sidebar.mySupportTickets') }}</v-list-item-title>
      </v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<script>
import logo from '@/assets/kname.jpeg';
import logo1 from '@/assets/logo.png';
import klogo from '@/assets/klogo.png';

export default {
  name: "Sidebar",
  props: ["drawer", "language", "isLoggedIn"],
  data() {
    return {
      logo,
      logo1,
      klogo,
      usersOpen: false,
      servicesOpen: false,
      domainOpen: false,
      clustersOpen: false,
      hostingOpen: false,
      emailOpen: false,
      serversOpen: false,
      backupOpen: false,
      sslOpen: false,
      clusters: false,
    };
  },
  computed: {
    sidebarLocation() {
      return this.language === 'ar' ? 'right' : 'left';
    },
    sidebarDir() {
      return this.language === 'ar' ? 'rtl' : 'ltr';
    },
  },
  methods: {
    closeGroup(group, route) {
      if (group) {
        this[group] = false;
      }
      if (route) {
        this.$router.push({ name: route }); 
      }
    },
  },
};
</script>

<style scoped>
.custom-icon {
  color: #4b4b4b;
}
.custom-title {
  font-family: 'Lexend', sans-serif;
  font-weight: 200 !important;
  color: #4b4b4b;
}
p {
  font-family: 'Lexend', sans-serif;
  font-weight: 200 !important;
  font-size: 12px;
  margin-left: 10px;
  padding: 0px;
}
.border-opacity-0{
  margin: 0px;
}
</style>
