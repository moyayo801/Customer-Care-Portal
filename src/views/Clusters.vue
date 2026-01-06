<template>
  <div>
    <h6>{{ $t('cluster.offersAndRates') }}</h6>
    <h1>{{ $t('cluster.kubernetesHostingClusters') }}</h1>
    <div class="plans-container">
      <div 
        v-for="(plan, index) in categoryTwoPlans" 
        :key="plan.id" 
        :class="{'plan-card': true, 'recommended-plan': isMiddlePlan(index)}"
      >
        <h2>{{ plan.name }}</h2>
        <div v-if="isar" v-html="modifyHtml(plan.description_html_ar)"></div>
        <div v-else-if="isen" v-html="modifyHtml(plan.description_html_en)"></div>
        <div v-else v-html="modifyHtml(plan.description_html)"></div>
        <p>{{ $t('cluster.price') }} {{ plan.service_set[0].price }}</p>
        <span v-if="isMiddlePlan(index)" class="recommended-label">{{ $t('cluster.recommended') }}</span>
        <button @click="addToCart(plan)" class="button">{{ $t('cluster.order') }}</button> 
      </div>
    </div>
  </div>
</template>

<script>
import axiosInstance from '@/plugins/axios';
import { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';

export default {
  data() {
    return {
      plans: [], 
    };
  },
  computed: {
    categoryTwoPlans() {
      return this.plans.filter(plan => plan.category === 4);
    },
    isar(){
      return this.$i18n.locale === 'ar';
    },
    isen() {
      return this.$i18n.locale === 'en';
    },
  },
  mounted() {
    this.fetchPlans();
  },
  methods: {
    async fetchPlans() {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const response = await axiosInstance.get('/orders/plan/list/', {
          headers: {
          },
        });
        if (response.status===200) {
             this.plans = response.data;
        }
     
      } catch (error) {
        console.error('Error fetching plans:', error);
      }
    },
    addToCart(plan) {
      this.$store.commit('cart/addRemoveCart', { product: plan, toAdd: true });
      this.$router.push({ name: 'cart' });
      const message = this.$t('alerts.success');      
      toast.success(message, {
        autoClose: 3000
      });
    },
    modifyHtml(html) {
      const modifiedHtml = html.replace(
        'background-color: #ffffff;',
      );
      return modifiedHtml;
    },
    isMiddlePlan(index) {
      const middleIndex = Math.floor(this.categoryTwoPlans.length / 2);
      return index === middleIndex;
    },
  },
};
</script>

<style scoped>

.plans-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center; 
  gap: 4%; 
  margin-top: 40px;
}

.plan-card {
  flex: 1 1 calc(33.333% - 40px);
  box-sizing: border-box;
  background-color: #fff;
  padding: 20px;
  margin: 10px;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  min-width: 280px; 
  max-width: 350px; 
  position: relative;
  text-align: center;
}

.recommended-plan {
background-color: rgba(255, 255, 236, 0.651); 
border: 2px solid #ffcd39; 
transform: scale(1.05); 
box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2); 
text-align: center;
}

.recommended-label {
position: absolute;
top: -10px;
right: -10px;
background-color: #ffcd39;
color: white;
padding: 5px 10px;
border-radius: 5px;
font-size: 0.9rem;
}
h6 {
text-align: center; 
color: #ffcd39;
}

h1 {
text-align: center; 
margin-bottom: 60px
}
.button {
background-color: #ffcd39;
color: black;
padding: 10px 20px;
border-radius: 5px;
text-decoration: none;
font-weight: 600;
margin-top: 10px;
transition: background-color 0.3s, transform 0.3s; 
}

.button:hover {
background-color: #ffcd39; 
color: white; 
transform: translateY(-2px); 
}  

@media screen and (max-width: 500px) {
  .plan-card {
    margin-top: 40px;
    margin-bottom: 40px;
  }
  .plans-container {
  margin-top: 40px;
  margin-bottom: 40px;
}
}
</style>
