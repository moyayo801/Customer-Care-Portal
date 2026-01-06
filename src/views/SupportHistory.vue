<template>

  <!-- Support history table  -->

    <div class="tab"  :class="{'rtl': currentLanguage === 'ar'}">

    <v-container> 
    <!-- Statistical cards -->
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
      <!-- Table title and search bar -->

      <div class="container_header_hist">
        <div class="support_tab_title">
            <h3>{{ $t('supportHistory.tabTitle') }}</h3>
            <p>{{ $t('supportHistory.tabDescription') }}</p>
          </div>
          <!-- <div class="search-bar">
            <v-text-field
              v-model="searchQuery"
              :placeholder="searchQuery === '' ? $t('domains.searchButton') : ''"
              :prepend-inner-icon="searchQuery === '' ? 'mdi-magnify' : ''"
              single-line
              hide-details
              solo
              flat            
            >
            </v-text-field>
          </div> -->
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
        :items="supportTickets"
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
        <tr @click="goToTicketDetails(item)" class="clickable-row" style="cursor: pointer;">
          <td>{{ item.object }}</td>
          <td>{{ item.issue_type_display}}</td>
          <td>
            <span v-if="isar">{{item.service_type.description_ar}}</span>
            <span v-else-if="isen">{{item.service_type.description_en}}</span>
            <span v-else>{{item.service_type.description}}</span>
          </td>
          <td>{{ this.formatDate(item.date) }}</td>
          <td>
            <span :style="{ color: getStatusDetails(item.status).color }">
            <v-icon small>{{ getStatusDetails(item.status).icon }}</v-icon>
            {{item.status_display}}
        </span>
          </td>
          <td>
              <v-icon v-if="isar" @click="goToTicketDetails(item)" class="view_more">
                mdi-arrow-left-box
              </v-icon>
              <v-icon v-else @click="goToTicketDetails(item)" class="view_more">
                mdi-arrow-right-box
              </v-icon>
        
          </td>
        </tr>
      </template>

      </v-data-table>

      <v-pagination
          v-model="this.currentPage"
          :length="this.totalPages"
          @update:modelValue="fetchTickets"
      ></v-pagination>

    </v-container>

    </div>

</template>

<script>

import StoreStatComponent from '../components/StoreStatComponent.vue';
import axiosInstance from '@/plugins/axios';

export default {

  components: { StoreStatComponent},
  data() {
        return { 
          isloading:true,
          searchQuery:"",
          supportTickets: [],
          currentPage: 1,
          totalPages: 0,
          itemsPerPage: 5,
          sumtab:[],
        };
      },
  computed: {
    headers() {
      const currentLang = this.$i18n.locale; // Assuming you're using Vue I18n
      return [
        { title: this.$t(`supportHistory.headers.subject`), value: 'object' },
        { title: this.$t(`supportHistory.headers.type`), value: 'issue_type_display', filterable: true },
        { title: this.$t(`supportHistory.headers.service`), value: 'service_type.description', filterable: true ,width:'40%'},
        { title: this.$t(`supportHistory.headers.date`), value: 'date', sortable: true },
        { title: this.$t(`supportHistory.headers.status`), value: 'status_display', sortable: true, filterable: true, groupable: true },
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
    this.fetchTickets(),
    this.fetchTicketStatistics();
  },
  watch: {
  '$i18n.locale': function() {
    this.fetchTickets();
    this.fetchTicketStatistics();
  },
},
  methods: {
    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };

      // Define locales with 'nu-latn' to force Latin numerals
      const language = this.isar ? 'ar-EG-u-nu-latn' : (this.isen ? 'en-US' : 'fr-FR');

      return new Intl.DateTimeFormat(language, options).format(new Date(dateString));
    },

    async fetchTickets() {
      const accessToken = localStorage.getItem('accessToken');
      this.isloading=true
      try {
      const response = await axiosInstance.get(`/support/get_tickets/?page=${this.currentPage}`,{
                headers: {
                  'Accept-Language': this.$i18n.locale,
                  Authorization: `Bearer ${accessToken}`,
                },
              });
      this.supportTickets = response.data.results;         
      this.totalPages = Math.ceil(response.data.count / this.itemsPerPage);
    } catch (error) {
      console.error("Error fetching tickets:", error);
    }finally {
        this.isloading = false; 
      }
    },
    async fetchTicketStatistics() {
      this.isloading=true
      const accessToken = localStorage.getItem('accessToken');
      try {
        const response = await axiosInstance.get('/support/tickets/statistics/',{
                headers: {
                  'Accept-Language': this.$i18n.locale,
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
    goToTicketDetails(item) {
      if (item && item.id) {
        this.$router.push({
          name: 'ticket-details',
          params: {
            id: item.id,
          },
        });
      } else {
        console.error('Item or ID is missing:', item);
      }
    },
    toggleSearch(value) {
      this.isSearchInputVisible = value; 
    },
    getStatusDetails(status) {
        switch (status) {
          case 'En attente':
            return { icon: 'mdi-clock-alert', color: '#ffce39' };
          case 'Résolu':
            return { icon: 'mdi-check-circle', color: '#01b401c7'};
          case 'En cours de traitement':
            return { icon: 'mdi-ticket-confirmation', color: '#007FFF' };
        }
      },
    }
};
</script>

<style scoped>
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
.custom-search-input-ar{
  border-style: solid;
  border-radius: 0px;
  border-left-style: none;

}
.custom-search-input-ar:focus{
  border-color: #ffcd39 !important; /* Change border color */
  box-shadow: none !important; /* Remove glow */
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
.sup.head {
  display: flex;
  justify-content: space-between; 
  align-items: center; 
  padding-right: 10px; 
  margin-right: 43px;
}

.add_new_btn button {
  padding: 5px 20px; 
  font-size: 18px; 
  font-weight: bold;
  text-align: center; 
  border: none;
  background-color: #ffce39; 
  color: rgb(0, 0, 0,0.9);
  border-radius: 20px; 
  cursor: pointer;
  height: 50px; 
}

.add_new_btn button:hover {
  background-color: #ffce3978; 
  transform: scale(1.02);
}

.sup_title h2{
  margin-top: 20px;
  margin-left: 43px; 
  margin-bottom: 50px;
  font-weight: bold;
  font-family: "Lexend", sans-serif;
}


.stats {
  display: flex;
  flex-wrap: wrap;           
  justify-content: center;   
  gap: 16px;               
  margin: 0 auto;         
  padding: 20px;             
}
@media (max-width: 950px) {
  .stats {
    gap: 10px;          
  }
  .sup.head {
  display: block;
  justify-content: space-evenly; 
  align-items: center; 
  padding-right: 10px; 
  margin-right: 43px;
}}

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
 
.tab {
  margin-top: 20px;
}
.container_header_hist{
  display: flex;
  justify-content: space-between; 
  align-items: center; 
}
.rtl {
  direction: rtl;
  text-align: right;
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

  .v-data-table th,
  .v-data-table td {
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
</style>
