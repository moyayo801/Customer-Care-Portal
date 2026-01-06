<template>
  <v-container fluid :class="{ rtl: isRtl }">
    <v-row>
      <v-col cols="12" sm="6" md="3" class="d-flex">
        <CardComponent
          :title="$t('cardTitles.totalInvoices')"
          :value="String(totalInvoices)"
          icon="mdi-receipt-text"
          altText="wallet icon"
        />
      </v-col>
      <v-col cols="12" sm="6" md="3" class="d-flex">
        <CardComponent
           :title="$t('cardTitles.paidInvoices')"
          :value="String(paidInvoices)"
          icon="mdi-receipt-text-check-outline"
          altText="clock icon"
        />
      </v-col>
      <v-col cols="12" sm="6" md="3" class="d-flex">
        <CardComponent
          :title="$t('cardTitles.unpaidInvoices')"
          :value="String(unpaidInvoices)"
          icon="mdi-receipt-text-remove-outline"
          altText="chart icon"
        />
      </v-col>
      <v-col cols="12" sm="6" md="3" class="d-flex">
        <CardComponent
          :title="$t('cardTitles.overdueInvoices')"
          :value="String(overdueInvoices)"
          icon="mdi-receipt-text-clock"
          altText="growth icon"
        />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import CardComponent from './Card.vue';

export default {
  name: 'InvoicesCards',
  components: {
    CardComponent
  },
  props: {
    totalInvoices: {
      type: Number,
      required: true,
    },
    paidInvoices: {
      type: Number,
      required: true,
    },
    unpaidInvoices: {
      type: Number,
      required: true,
    },
    overdueInvoices: {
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

<style scoped>
.v-col {
  padding: 8px; 
}
</style>

  