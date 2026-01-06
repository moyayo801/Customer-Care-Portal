<template>
    <div class="news-container" :class="{ rtl: isRtl}">
      <div class="news-heading">{{ $t('news.welcome') }}</div>
      <div  :class="{ rtl_news: isRtl, news: !isRtl }" >
        <a
          v-for="(news, index) in currentNewsItems"
          :key="index"
          href="#"
          class="news-single"
          :class="{ active: currentActive === index , newssinglertl:isRtl }"
        >
          {{ news }}
        </a>
      </div>
    </div>
  </template>
  
  <script>
  import { ref, onMounted, onBeforeUnmount, computed, getCurrentInstance } from "vue";
  import { useStore } from "vuex";

  export default {
    name: "NewsCarousel",
    
    computed:{
      guesttab() {
        return [
          this.$t('newsArrays.guestNews.1'),
          this.$t('newsArrays.guestNews.2'),
          this.$t('newsArrays.guestNews.3'),
          this.$t('newsArrays.guestNews.4'),
          this.$t('newsArrays.guestNews.5')
        ];
      },
      usertab() {
        return [
          this.$t('newsArrays.userNews.1'),
          this.$t('newsArrays.userNews.2'),
          this.$t('newsArrays.userNews.3'),
          this.$t('newsArrays.userNews.4'),
          this.$t('newsArrays.userNews.5')
        ];
      },
      isRtl() {
      return this.$i18n.locale === 'ar';
      }
    
    },
    setup() {
      const store = useStore();
      const { proxy } = getCurrentInstance();
    
      const guestNewsItems = computed(() => proxy.guesttab);
      const userNewsItems = computed(() => proxy.usertab);
      
      const isLoggedIn = computed(() => store.getters["user/isLoggedIn"]);
      const currentNewsItems = computed(() =>
        isLoggedIn.value ? userNewsItems.value : guestNewsItems.value
      );
  
      const currentActive = ref(0);
      const duration = 3000;
      let interval;
  
      const changeNews = () => {
        currentActive.value =
          currentActive.value >= currentNewsItems.value.length - 1
            ? 0
            : currentActive.value + 1;
      };
  
      onMounted(() => {
        interval = setInterval(changeNews, duration);
      });
  
      onBeforeUnmount(() => {
        clearInterval(interval);
      });
  
      return { currentNewsItems, currentActive };
    },
  };
  </script>
  
  <style scoped>
  body {
    margin: 0;
    display: grid;
    place-items: center;
    height: 10px;
    font-size: 80px;
    font-weight: 100;
    font-family: "Poppins", sans-serif;
  }
  
  .news-container {
    font-size: 16px;
    background: black;
    color: #ffcd39;
    padding: 10px 32px;
    display: flex;
    box-shadow: 0 4px 40px -8px rgb(230, 180, 19);
    overflow: hidden;
  }
  
  .news-container::after {
    position: absolute;
    content: "";
    bottom: 0;
    left: 0;
    right: 0;
    height: 10px;
    background: linear-gradient(transparent,transparent, #ffcd39);
  }
  
  .news-container .news-heading {
    font-weight: bold;
    padding-right: 20px;
    margin-right: 20px;
    border-right: 1px solid #fff;
  }
  
  .news-container .news {
    position: relative;
    width: 100%;
  }
  
  .news-container .news-single {
    color: white;
    text-decoration: none;
    font-weight: normal;
    opacity: 0;
    position: absolute;
    top: 0;
    left: 0;
    transform: translateY(-8px);
    transition: all 400ms ease;
    pointer-events: none;
  }
  
  .news-container .news-single.active {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }
  .rtl_news{
    position: relative;
    width: 25%;
    }
  </style>
  