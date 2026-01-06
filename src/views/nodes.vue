<template>

  <v-container>

    <div class="change_status mb-3">

      <v-btn icon class="back-btn" @click="goBack">

        <v-icon v-if="isar" left color="black" size="20">mdi-arrow-right</v-icon>

        <v-icon v-else left color="black" size="20">mdi-arrow-left</v-icon>

        <span :class="{ rtlb: isar ,  'back-text': !isar }">{{ $t('fluxticket.back') }}</span>

      </v-btn>

    </div>

 

    <v-row>

      <!-- Loop to display each node in its own row (full width) -->

      <v-col v-for="node in nodes" :key="node.id" cols="12">

        <v-card class="mb-4">

          <v-card-title>

            <span class="headline">{{ node.cluster }} - {{ node.role_display.charAt(0).toUpperCase() + node.role_display.slice(1) }} </span>

          </v-card-title>

          <v-card-subtitle style="font-size: 15px;">

            {{ this.$t('node.status') }}:

            <v-chip :color="getStatusColor(node.status)" text-color="white" class="ml-2" outlined>

              <v-icon left class="mr-2">{{ getStatusIcon(node.status) }}</v-icon>

              {{ node.status_display.charAt(0).toUpperCase() + node.status_display.slice(1) }}

            </v-chip>

          </v-card-subtitle>

          <v-card-text>

            <v-row>

              <v-col cols="12" md="6">

                <b>{{ this.$t('node.cpu') }}</b> {{ node.cpu }} Cores

              </v-col>

              <v-col cols="12" md="6">

                <b>{{ this.$t('node.memory') }}:</b> {{ node.memory }} MB

              </v-col>

              <v-col cols="12" md="6">

                <b>{{ this.$t('node.storage') }}:</b> {{ node.storage }} GB

              </v-col>

              <v-col cols="12" md="6">

                <b>{{ this.$t('node.public_ip') }}:</b> {{ node.public_ip || 'N/A' }}

              </v-col>

              <v-col cols="12">

                <b>{{ this.$t('node.created_at') }}:</b> {{ formatDate(node.created_at) }}

              </v-col>

            </v-row>

          </v-card-text>

        </v-card>

      </v-col>

    </v-row>

  </v-container>

</template>

 

<script>

import axiosInstance from '@/plugins/axios';

 

export default {
  props: {
      id: {
        type: Number,
        required: true,
      },
    },
  data() {

    return {
      isloading:false,
      nodes: [],
    };

  },
  watch: {
  '$i18n.locale': function() {
    this.fetchNodes();
  },
  },
  computed:{
     isar() {
      return this.$i18n.locale === 'ar';
    },
    isen() {
      return this.$i18n.locale === 'en';
    },
    },
  mounted() {

    // Fetch node data from API on component mount

    this.fetchNodes();

  },

  methods: {
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };

      // Define locales with 'nu-latn' to force Latin numerals
      const language = this.isar ? 'ar-EG-u-nu-latn' : (this.isen ? 'en-US' : 'fr-FR');

      return new Intl.DateTimeFormat(language, options).format(new Date(dateString));
    },
    goBack() {

      // Handle the back action, typically using Vue Router

      this.$router.go(-1); // Goes back to the previous page

    },

    async fetchNodes() {

      const accessToken = localStorage.getItem('accessToken');

      this.isloading=true

      try {

      const response = await axiosInstance.get(`/orders/clusters/${this.id}/nodes/`,{

                headers: {

                  'Accept-Language': this.$i18n.locale,

                  Authorization: `Bearer ${accessToken}`,

                },

              });

      this.nodes = response.data;
      
    } catch (error) {

      console.error("Error fetching nodes:", error);

    }finally {

        this.isloading = false;

      }

    this.isloading = false;

    },

    getStatusIcon(status) {

      switch (status) {

        case 'actif':

          return 'mdi-check-circle';

        case 'inactif':

          return 'mdi-cancel';

        case 'En maintenance':

          return 'mdi-wrench';

        default:

          return 'mdi-help-circle';

      }

    },

    getStatusColor(status) {

      switch (status) {

        case 'actif':

          return 'green';

        case 'inactif':

          return 'red';

        case 'En maintenance':

          return 'orange';

        default:

          return 'grey';

      }

    },

  },

};

</script>

 

<style scoped>

.change_status {

  margin-top: 6%;

  display: flex;

  align-items: center;

  justify-content: space-between;

  padding: 0px 5px;

}

 

.back-btn {

  box-shadow: none;

  margin-bottom: 0.5rem;

  margin-top: 0.5rem;

  text-align: center;

  padding: 0px 70px;

  border-radius: 10px;

  background-color: rgba(0, 0, 0, 0.05);

}

 

.back-text {

  font-weight: 450;

  font-family: "Laxend", 'Arial', sans-serif;

  font-size: 13px;

}

</style>