<template>
  <div>
    <h6>{{ $t('vpsPlans.offersTitle') }}</h6>
    <h1>{{ $t('vpsPlans.mainTitle') }}</h1>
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
        <p>{{ $t('vpsPlans.priceLabel') }} {{ plan.service_set[0].price }}</p>
        <span v-if="isMiddlePlan(index)" class="recommended-label">{{ $t('vpsPlans.recommendedLabel') }}</span>
        <button @click="addToCart(plan)" class="button">{{ $t('vpsPlans.orderButton') }}</button> 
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
      plans: [], // Array to hold all plans
    };
  },
  computed: {
    // Filter plans belonging to category three
    categoryTwoPlans() {
      return this.plans.filter(plan => plan.category === 3);
    },
    isar(){
      return this.$i18n.locale === 'ar'; // Check if the current locale is Arabic
    },
    isen() {
      return this.$i18n.locale === 'en';
    },
  },
  mounted() {
    // Fetch the plans from the API when the component is mounted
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
        // Assign the fetched plans to the plans data property
        if (response.status===200) {
                  this.plans = response.data;
        }

      } catch (error) {
        console.error('Error fetching plans:', error);
      }
    },
    addToCart(plan) {
      this.$store.commit('cart/addRemoveCart', { product: plan, toAdd: true }); // Commit the addRemoveCart mutation
      this.$router.push({ name: 'cart' });
      const messagesuccess = this.$t('alerts.success');
      toast.success(messagesuccess, {
        autoClose: 3000
      });
    },
    modifyHtml(html) {
      // Here you can modify the HTML string, for example, by changing the background color.
      const modifiedHtml = html.replace(
        'background-color: #ffffff;',
      );
      // Return the modified HTML string
      return modifiedHtml;
    },
    isMiddlePlan(index) {
      // Check if the current plan is the middle one
      const middleIndex = Math.floor(this.categoryTwoPlans.length / 2);
      return index === middleIndex;
    },
  },
};
</script>

<style scoped>
/* Flexbox layout for plan cards */
.plans-container {
  display: flex;
  flex-wrap: wrap;
  justify-content: center; /* Center the plans horizontally */
  gap: 3vw; /* Temporarily set gap to 0 to test alignment */
  margin-top: 40px;
}

.plan-card {
  flex: 1 1 calc(24% - 10px); /* Set each card to take up approximately 1/4 of the width minus margins */
  box-sizing: border-box;
  background-color: #fff;
  padding: 15px; /* Reduce padding */
  margin: 5px; /* Reduce margin */
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  min-width: 200px; /* Ensure a minimum width */
  max-width: 300px; /* Optionally, you can set a max width */
  position: relative; /* For absolute positioning of the label */
  text-align: center;
}

.recommended-plan {
  background-color: rgba(255, 255, 236, 0.651); /* Give the recommended plan a distinct background color */
  border: 2px solid #ffcd39; /* Highlight the recommended plan with a border */
  transform: scale(1.05); /* Slightly increase the size */
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2); /* A stronger shadow */
  text-align: center;
}

/* Recommended label styling */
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
  text-align: center; /* Center align the h6 */
  color: #ffcd39; /* Change color of h6 to a desired color (you can adjust this) */
}

h1 {
  text-align: center; 
  margin-bottom: 60px;
}

.button {
  background-color: #ffcd39;
  color: black;
  padding: 10px 20px;
  border-radius: 5px;
  text-decoration: none;
  font-weight: 600;
  margin-top: 10px;
  transition: background-color 0.3s, transform 0.3s; /* Smooth transition for hover effects */
}

.button:hover {
  background-color: #ffcd39; /* Change background color on hover */
  color: white; /* Change text color on hover */
  transform: translateY(-2px); /* Slight lift effect on hover */
}

/* For smaller screens (tablet and mobile), stack the plans vertically */
@media screen and (max-width: 500px) {
  .plan-card {
    margin-top: 40px;
    margin-bottom: 40px;/* Take up full width on smaller screens */
  }
  .plans-container {
  margin-top: 40px;
  margin-bottom: 40px;
}
}
</style>

