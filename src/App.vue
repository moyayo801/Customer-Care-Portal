<template>
  <v-app id="inspire">
    <router-view app />
  </v-app>
</template>

<script>
export default {
  name: "App",
  created() {
    this.$store.dispatch("cart/initialiseStore"); // Dispatch initialiseStore to load cart data
  },
};
</script>

<style>

</style>