<template>
    <v-container fluid :class="{ rtl: isRtl }">
      <v-row>
        <v-col cols="12" sm="6" md="3" class="d-flex">
          <CardComponent
            :title="$t('servers.total')"
            :value="String(totalServers)"
            icon="mdi-server"
            altText="total servers icon"
          />
        </v-col>
        <v-col cols="12" sm="6" md="3" class="d-flex">
          <CardComponent
            :title="$t('servers.running')"
            :value="String(runningServers)"
            icon="mdi-server"
            altText="running servers icon"
          />
        </v-col>
        <v-col cols="12" sm="6" md="3" class="d-flex">
          <CardComponent
            :title="$t('servers.stopped')"
            :value="String(stoppedServers)"
            icon="mdi-server-off"
            altText="stopped servers icon"
          />
        </v-col>
        <v-col cols="12" sm="6" md="3" class="d-flex">
          <CardComponent
            :title="$t('servers.overloaded')"
            :value="String(overloadedServers)"
            icon="mdi-server"
            altText="overloaded servers icon"
          />
        </v-col>
      </v-row>
    </v-container>
  </template>
  
  <script>
  import CardComponent from './Card.vue';
  
  export default {
    name: 'ServersCards',
    components: {
      CardComponent
    },
    props: {
      totalServers: {
        type: Number,
        required: true,
      },
      runningServers: {
        type: Number,
        required: true,
      },
      stoppedServers: {
        type: Number,
        required: true,
      },
      overloadedServers: {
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

  