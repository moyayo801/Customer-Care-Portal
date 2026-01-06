<template>
    <NewsCarousel/>
    <v-app :dir="currentLanguage === 'ar' ? 'rtl' : 'ltr'" id="inspire" app :class="{ rtl: (currentLanguage === 'ar') }">

    <Sidebar @drawerEvent="drawer = !drawer" :drawer="drawer" :language="currentLanguage" class="sidebar-fixed" :isLoggedIn="isLoggedIn" />
    <Topbar @drawerEvent="drawer = !drawer" @changeLanguage="updateLanguage" :language="currentLanguage" :isLoggedIn="isLoggedIn" class="topbar-fixed" />
    <v-main class="main-scrollable" style="background: #f5f5f540">
      <v-container class="py-8 px-6" fluid>
        <router-view></router-view>
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import { mapGetters } from 'vuex';
import Sidebar from '../components/Sidebar.vue';
import Topbar from '../components/Topbar.vue';
import NewsCarousel from '@/components/NewsCarousel.vue';

export default {
  name: "Home",
  components: { Sidebar, Topbar, NewsCarousel },
  data() {
    return {
      drawer: false,
      currentLanguage: 'fr',
    };
  },
  computed: {
    ...mapGetters('user', ['isLoggedIn', 'id']),
  },
  methods: {
    updateLanguage(lang) {
      this.$i18n.locale = lang;
      this.currentLanguage = lang;
      this.$store.dispatch('user/updateLanguage', lang); 
    },
  },
};
</script>

<style scoped>
.sidebar-fixed {
  position: fixed;
  bottom: 0;
  left: 0;
  width: 250px;
  height: 100vh;
  background-color: #fff;
  z-index: 1;
}

.topbar-fixed {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 64px;
  z-index: 2;
}

.main-scrollable {
  height: calc(100vh - 64px);
  overflow-y: auto;
}
.main-scrollable::-webkit-scrollbar {
  display: none; /* Hides scrollbar */
}

#breaking-news-container {
  position: relative;
  height: 30px;
  width: 100%;
  overflow: hidden;
}

#breaking-news-bar {
  height: 30px;
  background-color: #3399FF;
  animation: slideup 0.2s both;
}

.breaking-news-title {
  position: absolute;
  top: 0;
  left: 20px;
  padding: 10px 10px 0;
  height: 30px;
  width: 90px;
  background-color: #FFEA00;
  font-family: Arial, sans-serif;
  font-size: 11px;
  color: #000;
  z-index: 3;
  animation: slidein 0.4s 0.3s both;
}

.breaking-news-headline {
  position: absolute;
  top: 4px;
  left: 150px;
  font-family: Arial, sans-serif;
  font-size: 13px;
  color: #fff;
  animation: marquee 10s linear infinite 0.5s;
}

@keyframes slideup {
  from {
    margin-top: 30px;
  }
  to {
    margin-top: 0;
  }
}

@keyframes slidein {
  from {
    margin-left: 800px;
  }
  to {
    margin-left: 0;
  }
}

@keyframes marquee {
  0% {
    left: 0;
  }
  100% {
    left: -100%;
  }
}
</style>
