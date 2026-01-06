<template>
  <div class="tab"  :class="{'rtl': isar}"> 
    
    <!-- Title Section -->
  <v-card class="mb-3">
    <v-card-title class="text-h5">{{ $t('clusters.title') }}</v-card-title>
  </v-card>
  
  <v-row v-if="isloading" justify="center">
      <v-progress-circular indeterminate color="rgb(0,0,0,0.8)"></v-progress-circular>
  </v-row>
  <div class="stats" v-else>
        <StoreStatComponent v-for="(x, index) in sumtab" :key="index">
          <template v-slot:status>
            <span v-if="isar">{{ x.name_ar }}</span>
            <span v-else-if="isen">{{ x.name_en }}</span>
            <span v-else>{{ x.name }}</span>
          </template>
          <template v-slot:info>
            <span>{{ x.total }}</span>

          </template>
          <template v-slot:icon>
              <v-icon size="30px" color="#ffcd39">
                  {{ x.icon }}
              </v-icon>
          </template>
        </StoreStatComponent>
      </div>
  <v-container> 
      <div class="container_header_hist">
        <div class="support_tab_title">
              <h3>{{ $t('clusters.historique') }}</h3>
              <p>{{ $t('clusters.subtitle') }}</p>
          </div>
           <!-- Bootstrap Search Bar -->
          <div  v-if="!isar" class="input-group mr-5" style="width: 350px;">
              <div class="input-group-append mr-0">
                <button class="search-icon" type="button">
                  <i class="mdi mdi-magnify"></i>
                </button>
              </div>
              <input
                type="text"
                class="form-control custom-search-input"
                v-model="searchQuery"
                :placeholder="$t('domains.searchButton')"
                aria-label="Search"
              />
          </div>
          <div v-if="isar" class="input-group mr-5" style="width: 350px;">
              <input
                type="text"
                class="form-control custom-search-input-ar"
                v-model="searchQuery"
                :placeholder="$t('domains.searchButton')"
                aria-label="Search"
              />
              <div class="input-group-append mr-0">
                <button class="search-icon" type="button">
                  <i class="mdi mdi-magnify"></i>
                </button>
              </div>
          </div>
      </div>  
    <v-data-table
      :headers="headers"
      :items="clusters"
      item-key="id"
      class="elevation-1"
      :search="searchQuery"
      :sort-by-text="searchQuery" 
      hide-default-footer
      disable-pagination
      :loading="isloading"
      :no-data-text="$t('orders.noDataText')"
      :items-per-page-text="$t('orders.itemsPerPageText')"
    >
      
    <template v-slot:item="{ item }">
      <tr @click="goToclusterDetails(item)" class="clickable-row" style="cursor: pointer;">
        <td>{{ item.id}}</td>
        <td>
          <v-icon small>mdi-calendar-range</v-icon>
          {{ this.formatDate(item.created_at) }}</td>
        <td>{{ item.plan}}</td>
        
        <td>{{ item.nodes }}</td>
        <td>
          <v-icon small>mdi-ip</v-icon>
          {{ item.public_ip }}</td>
        <td>
          <span :style="{ color: getStatusDetails(item.status).color }">
          <v-icon small>{{ getStatusDetails(item.status).icon }}</v-icon>
          {{item.status_display}}
          </span>
        </td>
        <td>
            <v-icon v-if="isar" @click="goToclusterDetails(item)" class="view_more">
              mdi-arrow-left-box
            </v-icon>
            <v-icon v-else @click="goToclusterDetails(item)" class="view_more">
              mdi-arrow-right-box
            </v-icon>
      
        </td>
      </tr>
    </template>

    </v-data-table>

    <v-pagination
        v-model="this.currentPage"
        :length="this.totalPages"
        @update:modelValue="fetchclusters"
    ></v-pagination>

  </v-container>

</div>
</template>
<script>
import axiosInstance from '@/plugins/axios';
import StoreStatComponent from '../components/StoreStatComponent.vue';
export default {
  components: { StoreStatComponent},
data() {
      return { 
        isloading:false,
        searchQuery:"",
        clusters: [],
        currentPage: 1,
        totalPages: 0,
        itemsPerPage: 5,
        sumtab:[],
      };
    },
computed: {
  headers() {
    //const currentLang = this.$i18n.locale; 
    return [
      { title: this.$t(`clusters.id`), value: 'id',align:'start' },
      { title: this.$t(`clusters.created_at`), value: 'created_at', filterable: true },
      { title: this.$t(`clusters.plan`), value: 'plan', filterable: true },
      { title: this.$t(`clusters.nodes`), value: 'nodes', sortable: true },
      { title: this.$t(`clusters.ip_address`), value: 'public_ip', sortable: true, filterable: true, groupable: true },
      { title: this.$t(`supportHistory.headers.status`), value: 'status_display', align:'start',sortable: true, filterable: true, groupable: true },
      { title: this.$t(`supportHistory.headers.viewMore`), value: 'viewMore', sortable: false },
    ];
  },
  isar() {
    return this.$i18n.locale === 'ar';
  },
  isen() {
    return this.$i18n.locale === 'en';
  },
},
mounted() {
  this.isloading=false,
  this.fetchclusters();
  this.fetchStatistics();
},
watch: {
'$i18n.locale': function() {
  this.fetchclusters();
  this.fetchStatistics();
},
},
methods: {
  formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    const language = this.isar ? 'ar-EG-u-nu-latn' : (this.isen ? 'en-US' : 'fr-FR');
    return new Intl.DateTimeFormat(language, options).format(new Date(dateString));
  },
  getStatusDetails(status) {
    switch (status) {
          case 'Actif':
            return { icon: 'mdi-check-circle', color: 'green' };
          case 'Inactif':
            return { icon: 'mdi-cancel', color: 'red' };
          case 'En attente':
            return { icon: 'mdi-clock-alert', color: 'orange' };
          case 'Suspendu':
            return { icon: 'mdi-alert-circle', color: 'purple' };
          default:
            return { icon: 'mdi-help-circle', color: 'blue' };
        }
      },
  goToclusterDetails(item) {
  if (item && item.id) {
    this.$router.push({
      name: 'clusterNodes',
      params: {
        id: item.id,
      },
    });
  } else {
    console.error('Item or ID is missing:', item);
  }
},
async fetchclusters() {
      const accessToken = localStorage.getItem('accessToken');

      this.isloading=true

      try {

      const response = await axiosInstance.get(`/orders/customer/clusters/?page=${this.currentPage}`,{

                headers: {

                  'Accept-Language': this.$i18n.locale,

                  Authorization: `Bearer ${accessToken}`,

                },

              });

      this.clusters= response.data.results;       

      this.totalPages = Math.ceil(response.data.count / this.itemsPerPage);

      } catch (error) {

      console.error("Error fetching clusters:", error);

      }finally {

        this.isloading = false;

      }

      this.isloading = false;


    },
    async fetchStatistics() {
      this.isloading=true
      const accessToken = localStorage.getItem('accessToken');
      try {
        const response = await axiosInstance.get('/orders/clusters/stat/',{
                headers: {
                  Authorization: `Bearer ${accessToken}`,
                },
              });
        this.sumtab = response.data;                
      } catch (error) {
        console.error('Error fetching ticket statistics:', error);
      }finally {
        this.isloading = false;
      }
    },
}
};
</script>
<style scoped>
.custom-search-input-ar{
  border-style: solid;
  border-radius: 0px;
  border-left-style: none;

}
.custom-search-input-ar:focus{
  border-color: #ffcd39 !important; 
  box-shadow: none !important; 
}
.search-bar .v-input__control {
  height: 75px; 
}

.search-bar input {
  font-size: 16px;
}

.search-bar input::placeholder {
  color: #999;
}

.search-bar .v-input__control {
  border-bottom-color: none;
  border-bottom-style: none; 
  box-shadow: none; 
}

.search-bar .v-input__slot {
  border-bottom: none !important;
}
.search-bar v-text-field {
    width: 350px;
  }

@media (min-width: 600px) {
  .search-bar {
    width: 80%;
  }
}

@media (min-width: 960px) {
  .search-bar {
    width: 60%;
  }
}

@media (min-width: 1280px) {
  .search-bar {
    width: 50%;
  }
}
.stats {
  display: flex;
  flex-wrap: wrap;           
  justify-content: center;   
  gap: 10px;               
  margin: 0 auto;         
  padding: 20px;             
}
@media (max-width: 950px) {
  .stats {
    gap: 10px;          
  }
}


.clickable-row {
  cursor: pointer;
}

.clickable-row:hover {
  background-color: rgba(150, 150, 150, 0.233);
}
.view_more{
  display:flex;
  align-items: center;
  color:#ff7f00;
  padding:10px 0px;
}
.view_more:hover{
  color:rgb(0,0,0,0.8);
}
.container_header_hist{
  display: flex;
  justify-content: space-between; 
  align-items: center; 
}
.support_tab_title h3 {
    font-weight: 600;
    font-family: "Lexend", sans-serif;
    font-size: 25px;
    margin: 0; 
}
.support_tab_title p{
    font-size: 13px; 
    color: gray;
    margin: 0;
    margin-top: 5px; 
    margin-bottom:15px;
  }
  
  .search-icon{

height: 43px;
width: 43px;
float: right;
display: flex;
justify-content: center;
align-items: center;
color: white;
background-color: #ffcd39;

}
.v-card{
  margin-left: 43px;
  margin-right: 43px;
}
.v-card-title{
  font-weight: 600;
  font-family: 'Lexend', sans-serif;
}
.v-data-table th,
.v-data-table td {
  padding: 12px 16px;
}

.v-simple-table th,
.v-simple-table td {
  padding: 12px 16px;
}

.v-data-table {
  width: 100%;
  font-family: 'Lexend', sans-serif;
  font-size: 13.2px;
}

.v-data-table th {
  font-weight: bold;
}

.v-data-table td {
  font-size: 14px;
}

.v-container {
  max-width: 95%;
  max-height: 95%;
  margin: auto;
}

.v-icon {
  margin-right: 10px;
  cursor: pointer;
}

.d-flex {
  display: flex;
  align-items: start
}

.justify-end {
  justify-content: flex-end;
}

.font-weight-bold {
  font-weight: bold;
}
.custom-icon{
  padding-right: 15px;
}
.round-icon {
  width: 36px; 
  height: 36px; 
  border-radius: 50%;
  display: flex; 
  justify-content: center; 
  align-items: center;
  background-color: rgba(0, 0, 0, 0.1); 
  transition: background-color 0.2s ease;
}

.round-icon:hover {
  background-color: rgba(0, 0, 0, 0.2); 
}

.selected-icon {
  color: blue; 
}
.orders-history-container {
  display: flex;
  flex-direction: column; 
  align-items: start;
  margin-left: 21px;
  margin-bottom: 10px;
  margin-top: 5px
}
.justify-end {
  justify-content: flex-end;
}

.mb-2 {
  margin-bottom: 16px; 
}
.btn{
  background-color: white;
  margin-bottom: 0px;
  border-radius: 8px 8px 0 0;
}
.justify-between {
  justify-content: space-between; 
}

.v-btn {
  margin-top: 15px; 
  margin-bottom: 12px;
  margin-right: 10px;
}
.orders-history-text {
  font-weight: bold; 
  font-family: "Lexend", sans-serif;
  font-size: 25px;
  margin: 0;
}
.orders-history-description {
  font-size: 13px;
  color: gray;
  margin: 0;
  margin-top: 5px;
}

.button-18 {
  align-items: center;
  background-color: #ffcd39;
  border: 0;
  border-radius: 100px;
  box-sizing: border-box;
  color: #ffffff;
  cursor: pointer;
  font-family: "Lexend", sans-serif;
   font-size: 14px;
  font-weight: 600;
  max-width: 400px;
  min-height: 40px;
  min-width: 0px;
  overflow: hidden;
  padding: 0px;
  padding-left: 10px;
  padding-right: 10px;
}

.button-18:hover,
.button-18:focus { 
  background-color: black;
  color: #ffffff;
}

.button-18:active {
  background: #09223b;
  color: rgb(255, 255, 255, .7);
}

.button-18:disabled { 
  cursor: not-allowed;
  background: rgba(0, 0, 0, .08);
  color: rgba(0, 0, 0, .3);
}
.payment-icon {
  width: 20px; 
  height: 20px; 
  margin-right: 8px; 
}
</style>  