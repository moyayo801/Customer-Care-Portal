<template>
     <v-container fluid>
      <v-row>
        <v-col cols="12" sm="6" md="3" class="d-flex">
          <CardComponent
            title="Total Domains"
            :value="String(total)"
            icon="mdi-domain"
            altText="total servers icon"
          />
        </v-col>
        <v-col cols="12" sm="6" md="3" class="d-flex">
          <CardComponent
            title="Active Domains"
            :value="String(active)"
            icon="mdi-check-circle"
            altText="running servers icon"
          />
        </v-col>
        <v-col cols="12" sm="6" md="3" class="d-flex">
          <CardComponent
            title="Pending Domains"
            :value="String(pending)"
            icon="mdi-clock-alert"
            altText="stopped servers icon"
          />
        </v-col>
        <v-col cols="12" sm="6" md="3" class="d-flex">
          <CardComponent
            title="Suspended Domains"
            :value="String(suspended)"
            icon="mdi-alert-circle"
            altText="overloaded servers icon"
          />
        </v-col>
      </v-row>
    </v-container>
  </template>
  
  <script>
  import CardComponent from './Card.vue';
  
  export default {
    name: 'domainsCards',
    components: {
      CardComponent
    },
    props: {
      total: {
        type: Number,
        required: true,
      },
      active: {
        type: Number,
        required: true,
      },
      pending: {
        type: Number,
        required: true,
      },
      suspended: {
        type: Number,
        required: true,
      },
    },
    computed: {
    isRtl() {
      return this.$i18n.locale === 'ar';
    }
  }
  };
  </script>

  