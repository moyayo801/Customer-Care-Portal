<template>
  <!-- Title Section -->
  <v-card class="mb-3 sup-head">
    <v-card-title class="text-h5">{{ $t('orders.title') }}</v-card-title>
      <!-- Export Button -->
      <v-btn @click="performActionOnSelected" class="button-18 text-none">
        <v-icon small>mdi-arrow-down-bold-circle-outline</v-icon>
        {{ $t('orders.exportButton') }}
      </v-btn>
  </v-card>
  
  <InvoicesCards 
    :totalInvoices="totalInvoices" 
    :paidInvoices="paidInvoices" 
    :unpaidInvoices="unpaidInvoices" 
    :overdueInvoices="overdueInvoices"
  />
  <v-container>
    <div class="d-flex justify-between btn elevation-1 align-center">
        <div class="orders-history-container">
          <span class="orders-history-text">{{ $t('orders.historyTitle') }}</span>
          <p class="orders-history-description">{{ $t('orders.historyDescription') }}</p>
        </div>

        <div class="d-flex align-center">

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
    </div>
    <!-- Show loading spinner when loading -->
    <div v-if="loading" class="text-center my-5">
      <v-progress-circular indeterminate color="warning"></v-progress-circular>
      <p>{{ $t('orders.loadingText') }}</p>
    </div>
    <v-data-table
      v-else
      :headers="headers"
      :items="transformedOrders"
      item-key="id"
      class="elevation-1"
      :mobile="isMobile"
      v-model="selectedOrders"  
      show-select
      hover
      :no-data-text="$t('orders.noDataText')"
      :items-per-page-text="$t('orders.itemsPerPageText')"
      hide-default-footer
      disable-pagination
      :search="searchQuery"
      :sort-by-text="searchQuery"
    >
      <!-- Status Column with Icon and Name -->
      <template v-slot:item.status_display="{ item }">
        <span :style="{ color: getStatusDetails(item.status).color }">
          <v-icon small>{{ getStatusDetails(item.status).icon }}</v-icon>
          {{item.status_display}}
        </span>
      </template>

      <!-- Slot for Action Icons -->
      <template v-slot:item.actions="{ item }">
        <div class="d-flex">
          <!-- Invoice  -->
          <div class="text-center" v-if="item.status == 'Payé'">
            <v-btn
              border="thin" 
              prepend-icon="mdi-file-certificate-outline"
              variant= "outlined"
              rounded  
              color="green"
              @click="viewOrder(item)"
              class="me-2 text-none"
              size="small"
            >
              <template v-slot:prepend>
                <v-icon class="custom-icon" small color="green"></v-icon>
              </template>
              {{ $t('orders.invoice') }}
            </v-btn>
          </div>
          <!-- Refund -->
          <div class="text-center" v-if="item.status != 'Annulé' && item.canCancel">
            <v-btn
              border="thin" 
              variant= "outlined"
              rounded  
              color="gray"
              :disabled="refund_load"
              class="me-2 text-none"
              size="small"
              @click="deleteOrder(item)"
            >
              <template v-slot:prepend>
                <v-icon>
                  <img src="@/assets/cashback.png" class="img-fluid" style="width: 18px; padding-bottom: 2px;" alt="featured" />
                </v-icon>
              </template>
              {{ $t('orders.refund') }}
            </v-btn>
          </div>
          <!-- Pay -->
          <div class="text-center" v-if="(item.status==='En attente' && item.payment_btn)">
            <v-btn
              border="thin" 
              prepend-icon="mdi-cash-plus"
              variant= "outlined"
              rounded  
              color="blue"
              @click="Gotopayment(item)"
              class="me-2 text-none"
              size="small"
            >
              <template v-slot:prepend>
                <v-icon class="custom-icon" small color="blue"></v-icon>
              </template>
              {{ $t('orders.pay') }}
            </v-btn>
          </div>
          <!-- RENEW -->
          <div class="text-center" v-if="(item.status==='Payé' && item.canberenewed)">
            <v-btn
              border="thin" 
              prepend-icon="mdi-refresh"
              variant= "outlined"
              rounded  
              color="purple"
              @click="Renew_saveid(item.id)"
              class="me-2 text-none"
              size="small"
            >
              <template v-slot:prepend>
                <v-icon class="custom-icon" small color="purple"></v-icon>
              </template>
              {{ $t('orders.renew') }}
            </v-btn>
          </div> 
          <!-- Pay an active order -->
          <div class="text-center" v-if="(item.status==='Actif')">
            <v-btn
              border="thin" 
              prepend-icon="mdi-alert"
              variant= "outlined"
              rounded  
              color="red"
              @click="pay_activated=true"
              class="me-2 text-none"
              size="small"
            >
              <template v-slot:prepend>
                <v-icon class="custom-icon" small color="red"></v-icon>
              </template>
              {{ $t('orders.pay') }}
            </v-btn>
          </div> 
        </div>
      </template>

      <!-- Use v-html to render HTML in the items column -->
      <template v-slot:item.items="{ item }">
        <span v-html="item.items"></span>
      </template>

      <!-- Total Amount Column with Bold Weight -->
      <template v-slot:item.total_amount="{ item }">
        <span class="font-weight-bold">{{ item.total_amount }}</span>
      </template>
     
    </v-data-table>
     <v-pagination
          v-model="this.currentPage"
          :length="this.totalPages"
          @update:modelValue="fetchOrders"
      ></v-pagination>
  </v-container>
 <!-- Renew dialog  -->
 <v-locale-provider v-if="isar" rtl>
    <v-dialog v-model="renew" max-width="45%">
    <v-card class="dialog-card">
      <v-card-title class="dialog-title">{{ $t('orders.renew_title') }}</v-card-title>
      <v-card-text class="dialog-content">
        {{$t('orders.renew_text')}}
      </v-card-text>
          <template v-slot:actions>
            <v-spacer></v-spacer>

            <v-btn @click="renew = false" class="button-27">
              {{ $t('fluxticket.cancel') }}
            </v-btn>

            <v-btn @click="Renew()" class="button-28">
              {{ $t('orders.renew') }}
            </v-btn>
          </template>
    </v-card>
    </v-dialog>
</v-locale-provider>
<v-locale-provider v-else ltr>
    <v-dialog v-model="renew" max-width="45%">
    <v-card class="dialog-card">
      <v-card-title class="dialog-title">{{ $t('orders.renew_title') }}</v-card-title>
      <v-card-text class="dialog-content">
        {{$t('orders.renew_text')}}
      </v-card-text>
          <template v-slot:actions>
            <v-spacer></v-spacer>

            <v-btn @click="renew = false" class="button-27">
              {{ $t('fluxticket.cancel') }}
            </v-btn>

            <v-btn @click="Renew()" class="button-28">
              {{ $t('orders.renew') }}
            </v-btn>
          </template>
    </v-card>
    </v-dialog>
</v-locale-provider>
 <!-- progress circular overlay  -->
<v-overlay
  :model-value="load_renew"
  class="align-center justify-center"
  persistent
>
  <v-progress-circular
    color="warning"
    size="64"
    indeterminate
  ></v-progress-circular>
</v-overlay>
<v-locale-provider v-if="isar" rtl>
<!-- Refund dialog - loading -->
<div class="text-center">
  <v-dialog
    v-model="refund_load"
    max-width="400"
    persistent
  >
    <v-list
      class="py-2"
      elevation="12"
      rounded="lg"
    >
      <v-list-item
        prepend-icon="mdi-credit-card-refund"
        :title="$t('refund.refundingMoney')"
        :subtitle="$t('refund.pleaseWait')"
      >
        <template v-slot:prepend>
          <div class="p-2">
            <v-icon color="green" size="x-large"></v-icon>
          </div>
        </template>

        <template class="p-2" v-slot:append>
          <v-progress-circular
            color="orange"
            indeterminate="disable-shrink"
            size="25"
            width="3"
          ></v-progress-circular>
        </template>
      </v-list-item>
    </v-list>
  </v-dialog>
</div>
<!-- Refund dialog return message -->
<div class="text-center pa-4">
  <v-dialog
    v-model="done"
    width="auto"
  >
    <v-card
      max-width="500"
      prepend-icon="mdi-credit-card-check"
      :text="refund_msg === 'succes' 
              ? $t('refund.viewPaymentHistory') 
              : $t('refund.errorOccurred')"
      :title="refund_msg === 'succes' 
              ? $t('refund.refundSuccess') 
              : $t('refund.refundFailed')"
    >
      <template v-slot:prepend>
        <div>
          <v-icon color="green" size="x-large"></v-icon>
        </div>
      </template>
      <v-card-actions class="d-flex justify-end">
        <v-btn
          class="text-none"
          rounded="xl"
          :text="$t('refund.close')"
          @click="done = false"
        ></v-btn>

        <v-btn
          v-if="refund_msg === 'succes'"
          class="text-none"
          color="#ffcd39"
          rounded="xl"
          variant="flat"
          :text="$t('refund.consult')"
          @click="gotopayment()"
        ></v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</div>
</v-locale-provider>
<v-locale-provider v-else ltr>
<!-- Refund dialog - loading -->
<div class="text-center">
  <v-dialog
    v-model="refund_load"
    max-width="400"
    persistent
  >
    <v-list
      class="py-2"
      elevation="12"
      rounded="lg"
    >
      <v-list-item
        prepend-icon="mdi-credit-card-refund"
        :title="$t('refund.refundingMoney')"
        :subtitle="$t('refund.pleaseWait')"
      >
        <template v-slot:prepend>
          <div class="p-2">
            <v-icon color="green" size="x-large"></v-icon>
          </div>
        </template>

        <template class="p-2" v-slot:append>
          <v-progress-circular
            color="orange"
            indeterminate="disable-shrink"
            size="25"
            width="3"
          ></v-progress-circular>
        </template>
      </v-list-item>
    </v-list>
  </v-dialog>
</div>
<!-- Refund dialog return message -->
<div class="text-center pa-4">
  <v-dialog
    v-model="done"
    width="auto"
  >
    <v-card
      max-width="500"
      prepend-icon="mdi-credit-card-check"
      :text="refund_msg === 'succes' 
              ? $t('refund.viewPaymentHistory') 
              : $t('refund.errorOccurred')"
      :title="refund_msg === 'succes' 
              ? $t('refund.refundSuccess') 
              : $t('refund.refundFailed')"
    >
      <template v-slot:prepend>
        <div>
          <v-icon color="green" size="x-large"></v-icon>
        </div>
      </template>
      <v-card-actions class="d-flex justify-end">
        <v-btn
          class="text-none"
          rounded="xl"
          :text="$t('refund.close')"
          @click="done = false"
        ></v-btn>

        <v-btn
          v-if="refund_msg === 'succes'"
          class="text-none"
          color="#ffcd39"
          rounded="xl"
          variant="flat"
          :text="$t('refund.consult')"
          @click="gotopayment()"
        ></v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
</div>
</v-locale-provider>

<!-- payment alert Dialog -->
<v-locale-provider v-if="isar" rtl>
<v-dialog v-model="pay_activated" max-width="500px">
  <v-card
    prepend-icon="mdi-alert"
    :text="$t('orders.payment_alert_text')+' : '+ support_email "
    :title="$t('orders.payment_alert_title')"
    width="500"
    >     
    <v-card-actions>
      <v-btn color="blue" 
      class="text-none"
      rounded="xl" 
      @click="pay_activated = false">
      {{ $t('refund.close') }}
    </v-btn>
    </v-card-actions>
  </v-card>
</v-dialog>
</v-locale-provider>
<v-locale-provider v-else ltr>
  <v-dialog v-model="pay_activated" max-width="500px">
  <v-card
    prepend-icon="mdi-alert"
    :text="$t('orders.payment_alert_text') +' : '+ support_email "
    :title="$t('orders.payment_alert_title')"
    width="500"
    >
     
    <v-card-actions>
      <v-btn color="blue" 
      class="text-none"
      rounded="xl" 
      @click="pay_activated = false">
      {{ $t('refund.close') }}
    </v-btn>
    </v-card-actions>
  </v-card>
</v-dialog>

</v-locale-provider>

</template>

<script>
import axiosInstance from '@/plugins/axios';
import InvoicesCards from '@/components/invoicesCards.vue';
import * as XLSX from 'xlsx';
import { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';
import { SUPPORT_EMAIL } from '../config/config';

export default {
  components: {
    InvoicesCards,
  },
  data() {
    return {
      loading: false, 
      orders: [],
      transformedOrders: [],
      selectedOrders: [],
      searchQuery:"", 
      isMobile: false,
      totalInvoices: 0,
      paidInvoices: 0,
      unpaidInvoices: 0,
      overdueInvoices: 0,
      currentPage: 1,
      totalPages: 0,
      itemsPerPage: 5,
      sumtab:[],
      refund_load:false,
      done:false,
      refund_msg:"echec",
      payment_method:"En ligne",
      renew:false,
      load_renew:false,
      stored_id:null,
      pay_activated:false,
      support_email:SUPPORT_EMAIL,

    };
  },
  computed: {
    headers() {
      return [
        { title: this.$t('orders.orderId'), value: 'id', align: 'start', sortable: true ,width:'10%'},
        { title: this.$t('orders.date'), value: 'date', sortable: true,width:'15%' },
        { title: this.$t('orders.totalAmount'), value: 'total_amount', sortable: true,width:'15%' },
        { title: this.$t('orders.services'), value: 'items', align: 'start' ,width:'40%'},
        { title: this.$t('orders.status'), value: 'status_display', align: 'start', sortable: true ,width:'15%'},
        { title: this.$t('orders.actions'), value: 'actions', align: 'start', sortable: false,width:'5%' },
      ];
    },
    isar() {
      return this.$i18n.locale === 'ar';
    },
    isen() {
      return this.$i18n.locale === 'en';
    },
  },
  created() {
    this.fetchOrders();
    this.fetchStatistics();
    this.checkIfMobile();
    window.addEventListener('resize', this.checkIfMobile);

  },
  beforeDestroy() {
    window.removeEventListener('resize', this.checkIfMobile);
  },
  watch: {
  '$i18n.locale': function() {
    this.fetchOrders();
    this.fetchStatistics();
  },
  },

  methods: {

    Renew_saveid(id){
      this.renew=true;
      this.stored_id=id;
    },
    async Renew(){
      this.renew=false;
      this.load_renew=true;
      const id=this.stored_id;
      console.log(id);
      
      const accessToken = localStorage.getItem('accessToken');
      try {
      const Response = await axiosInstance.post(`/orders/order/renew/${id}/`, {
          headers: {
              Authorization: `Bearer ${accessToken}`,
          },
      });
      this.load_renew=false;
      this.fetchOrders();
      }catch (error) {
            console.error('Error renewing the order');
        }finally{
          this.load_renew=false;
        }
    },
    async Gotopayment(item){
      const accessToken = localStorage.getItem('accessToken');
      let plan;
      try {
      const planResponse = await axiosInstance.get(`/orders/plan/edit/${item.plan}`, {
          headers: {
              Authorization: `Bearer ${accessToken}`,
          },
      });
      plan= planResponse.data;
      this.$store.commit('cart/addRemoveCart', { product: plan, toAdd: true, orderid:item.id,qty:parseInt(item.qty) });
      this.$router.push({ name: 'cart' });
      }catch (error) {
            console.error('Error fetching the plan');
      }
    },
    async fetchStatistics() {
      this.isloading=true
      const accessToken = localStorage.getItem('accessToken');
      try {
        const response = await axiosInstance.get('/orders/customer/stats/',{
                headers: {
                  Authorization: `Bearer ${accessToken}`,
                },
              });
        this.sumtab = response.data; 
        this.calculateInvoiceStats();      
      } catch (error) {
        console.error('Error fetching statistics');
      }finally {
        this.isloading = false;
      }
    },
    toggleSelect(item) {
      const index = this.selectedOrders.indexOf(item);
      if (index > -1) {
        this.selectedOrders.splice(index, 1);
      } else {
        this.selectedOrders.push(item);
      }
    },
    performActionOnSelected() {
      if (this.selectedOrders.length === 0) {
        const messageorders = this.$t('alerts.noSelection');
        alert(messageorders);
        return;
      }
      // Generate Excel file for selected orders
      this.downloadExcel(this.selectedOrders);
    },

    downloadExcel(selectedOrderIds) {
  
      const selectedOrdersDetails = this.orders.filter(order => selectedOrderIds.includes(order.id));
      const worksheet = XLSX.utils.json_to_sheet(selectedOrdersDetails.map(order => {
  
        const itemsString = order.items.map(item => {
          if (this.isar) {
            return `• ${item.service.description_ar} (x${item.quantity}) - ${this.formatCurrency(item.amount)}`;
          } else if (this.isen) {
            return `• ${item.service.description_en} (x${item.quantity}) - ${this.formatCurrency(item.amount)}`;
          }else{
            return `• ${item.service.description} (x${item.quantity}) - ${this.formatCurrency(item.amount)}`;
          }
          
        }).join('\n');

        return {
          'Order ID': order.id,
          'Date': this.formatDate(order.date), 
          'Total Amount': this.formatCurrency(order.total_amount),
          'Status': order.status_display,
          'Items': itemsString, 
        };
      }));

      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, 'Orders');
      // Export to Excel file
      XLSX.writeFile(workbook, 'orders.xlsx');
    },

    formatDate(dateString) {
      const options = { year: 'numeric', month: 'long', day: 'numeric' };
      const language = this.isar ? 'ar-EG-u-nu-latn' : (this.isen ? 'en-US' : 'fr-FR');
      return new Intl.DateTimeFormat(language, options).format(new Date(dateString));
    },
    async checkOrderCancellation(id) {
      const accessToken = localStorage.getItem("accessToken");
      try {
        const response = await axiosInstance.get(`/orders/orders/can-cancel/${id}/`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        return response.data.can_cancel;
      } catch (error) {
        console.error("Error checking order cancellation:", error);
        return false;
      }
    },
    async check_renewable(id) {
      const accessToken = localStorage.getItem("accessToken");
      try {
        const response = await axiosInstance.get(`/orders/can-be-renewed/${id}/`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });        
        return response.data.can_be_renewed;
      } catch (error) {
        console.error("Error checking order renewable:", error);
        return false;
      }
    },

    calculateInvoiceStats() {
      this.totalInvoices = this.sumtab.orders.total;
      this.paidInvoices = this.sumtab.orders.Payé;
      this.unpaidInvoices = this.sumtab.orders['En attente'];
      this.overdueInvoices = this.sumtab.orders['Annulé']+this.sumtab.orders['Rejeté'];
    },

    getStatusDetails(status ) {
      switch (status) {
        case 'Actif':
          return { icon: 'mdi-checkbox-blank-circle', color: '#007FFF' };
        case 'En attente':
          return { icon: 'mdi-clock-alert', color: 'orange'};
        case 'Payé':
          return { icon: 'mdi-check-circle', color: 'green'  };
        case 'Rejeté':
          return { icon: 'mdi-cancel', color: 'red' };
        case 'Annulé':
          return { icon: 'mdi-close-circle', color: 'gray' };
        default:
          return { icon: 'mdi-help-circle', color: 'blue'};
      }
    },

    async fetchOrders() {

      this.loading = true; 
      const accessToken = localStorage.getItem('accessToken');
      await axiosInstance
        .get(`/orders/orders/?page=${this.currentPage}`, {
          headers: {
            'Accept-Language': this.$i18n.locale,
            Authorization: `Bearer ${accessToken}`,
          },
        })
        .then(async (response) => {
          this.orders = response.data.results;

          // Sort orders by date (most recent first)
          this.orders.sort((a, b) => new Date(b.date) - new Date(a.date));

          this.totalPages = Math.ceil(response.data.count / this.itemsPerPage);
           // Fetch cancellation status for each order
          const canCancelPromises = this.orders.map(async (order) => {
            const canCancel = await this.checkOrderCancellation(order.id);
            const canberenewed = await this.check_renewable(order.id);
            return { ...order, canCancel,canberenewed }; 
          });

          this.orders = await Promise.all(canCancelPromises);   
          console.log(this.orders);
                 
          this.transformOrders();
          this.calculateInvoiceStats();
        })
        .catch((error) => {
          console.error('Error fetching orders');
        })
        .finally(() => {
          this.loading = false; 
        });
    },


    transformOrders() {
      this.transformedOrders = this.orders.map(order => {
        const services = order.items.map(item => {
          if (this.isar) {
            return {
                serviceName: item.service.description_ar,
                quantity: item.quantity,
                unitPrice: this.formatCurrency(item.unit_price),
                amount: this.formatCurrency(item.amount),
               };
          } else if(this.isen) {
            return {
                serviceName: item.service.description_en,
                quantity: item.quantity,
                unitPrice: this.formatCurrency(item.unit_price),
                amount: this.formatCurrency(item.amount),
              };
          }else{
            return {
                serviceName: item.service.description,
                quantity: item.quantity,
                unitPrice: this.formatCurrency(item.unit_price),
                amount: this.formatCurrency(item.amount),
              };
            }

        });

         const itemsString = services.map(s => {
          const quantityStr = `x${s.quantity}`;
          const priceStr = `${s.unitPrice}`;
          const amountStr = `${s.amount}`;
          
          return `• ${s.serviceName.padEnd(30)} ${quantityStr.padEnd(10)}  ${priceStr.padEnd(10)} - ${amountStr}`;
        }).join('<br>');
       
        return {
          id: order.id,
          date: this.formatDate(order.date), 
          total_amount: this.formatCurrency(order.total_amount),
          status:order.status,
          status_display: order.status_display,
          items: itemsString, 
          canCancel:order.canCancel,
          canberenewed:order.canberenewed,
          payment_btn:order.payment_btn,
          plan: order.items[0].service.plan,
          qty:order.items[0].quantity,
        };
      });
    },

    checkIfMobile() {
    this.isMobile = window.innerWidth < 600; // Adjust this value as needed
    },
    viewOrder(order) {
      const orderString = JSON.stringify(order);
      this.$router.push({ name: 'invoices', params: { orderDetail: orderString } });
    },

    editOrder(order) {
      console.log('Editing order:', order);
    },
    async deleteOrder(order) {

      const accessToken = localStorage.getItem('accessToken');
      const messagedelete = this.$t('alerts.delete_order');

      if (confirm(messagedelete)) {  
          this.refund_load = true          
          // Annuler le payment pour faire un rembourcement
          try {
              const order_data={
                id:order.id,
              };
              const refund_response = await axiosInstance.post('/orders/payment/Refunded/', order_data,
                {
                  headers:{
                    Authorization:`Bearer ${accessToken}`
                  }
                }
              );
    
              if (refund_response.data.errorCode === 0) {
                
                  //si le rembourcement a été éféctué avec succès
                    this.refund_load=false
                    this.done=true
                    this.refund_msg="succes"
                    this.fetchOrders(); // Fetch orders again to update the list  
              } else {
                this.refund_load=false
                this.done=true
                this.refund_msg=refund_response.data.errorMessage          
              }
          } catch (error) {
            this.refund_load=false
            this.done=true
            this.refund_msg=error
          }      
      }
    },

    formatCurrency(value) {
      return new Intl.NumberFormat('fr-DZ', {
        style: 'currency',
        currency: 'DZD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(value);
    },
    gotopayment(){
      this.done=false;
      this.$router.push('/home/payment')
    }
  },
};
</script>


<style scoped>
.dialog-card {
  border-radius: 10px;
  /*box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);*/
  background-color: #fff;
  padding: 20px; /* Padding inside the card */
}

.dialog-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #333;
}

.dialog-content {
  margin-top: 10px;
}
  .custom-search-input:focus {
  border-color: #ffcd39 !important; /* Change border color */
  box-shadow: none !important; /* Remove glow */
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
.input-group{
  display: flex;
  justify-content: space-around;
}
.sup-head{
  display: flex;
  flex-wrap: wrap;    
  justify-content: space-between; 
  align-items: center; 
  gap: 16px;               
  margin-left: 43px;
  margin-right: 43px;      
  padding:2px 15px; 
}
.search:hover>.search-icon{
    background:#1A237E;
    color:#fff;
}
.search-icon{

    height: 43px;
    width: 43px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: white;
    background-color: #ffcd39;

}
.v-card{
  margin-left: 55px;
  margin-right: 55px;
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
  margin-right: 2px;
  cursor: pointer;
}

.d-flex {
  display: flex;
}

.justify-end {
  justify-content: flex-end;
}

.font-weight-bold {
  font-weight: bold;
}
.custom-icon{
  padding-right: 1px;
}
.round-icon {
  width: 36px; /* Adjust size as needed */
  height: 36px; /* Adjust size as needed */
  border-radius: 50%; /* Makes it round */
  display: flex; /* Centers the icon */
  justify-content: center; /* Centers the icon */
  align-items: center; /* Centers the icon */
  background-color: rgba(0, 0, 0, 0.1); /* Optional: add a background color */
  transition: background-color 0.2s ease; /* Smooth transition for hover effect */
}

.round-icon:hover {
  background-color: rgba(0, 0, 0, 0.2); /* Darker background on hover */
}

.selected-icon {
  color: blue; /* Change this to your desired color */
}
.orders-history-container {
  display: flex;
  flex-direction: column; /* Stack items vertically */
  align-items: start;
  margin-left: 21px;
  margin-bottom: 10px;
  margin-top: 5px
}
.justify-end {
  justify-content: flex-end;
}

.mb-2 {
  margin-bottom: 16px; /* Adjust this value as needed */
}
.btn{
  background-color: white;
  margin-bottom: 0px;
  border-radius: 8px 8px 0 0;
}
.justify-between {
  justify-content: space-between; /* Space between the text and button */
}
/* Ensure the button is visually cohesive with the table */
.v-btn {
  margin-top: 15px; /* Adjust if needed to align with table header */
  margin-bottom: 12px;
  margin-right: 10px;
}
.orders-history-text {
  font-weight: bold; /* Example styling */
  font-family: "Lexend", sans-serif;
  font-size: 25px;
  margin: 0; /* Remove any default margin */
}
.orders-history-description {
  font-size: 13px; /* Smaller font size for description */
  color: gray; /* Color for the description */
  margin: 0; /* Remove any default margin */
  margin-top: 5px; /* Space between title and description */
}
/* CSS */
.button-18 {
  align-items: center;
  background-color: #ffcd39;
  border: 0;
  border-radius: 100px;
  box-sizing: border-box;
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
/* CSS */
.button-27 {
  appearance: none;
  background-color: transparent;
  border-radius: 15px;
  box-sizing: border-box;
  color: #3B3B3B;
  cursor: pointer;
  display: flex; /* Change from inline-block to flex */
  justify-content: center; /* Center horizontally */
  align-items: center; /* Center vertically */
  font-family: "lexend",sans-serif;
  font-size: 15px;
  font-weight: 500;
  line-height: normal;
  margin: 0;
  min-height: 40px;
  min-width: 0;
  outline: none;
  padding: 16px 24px;
  text-align: center;
  text-decoration: none;
  transition: all 300ms cubic-bezier(.23, 1, 0.32, 1);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  will-change: transform;
  margin-top: 20px; /* Add top margin */
}

.button-27:disabled {
  pointer-events: none;
}

.button-27:hover {
  color: #fff;
  background-color: black;
  box-shadow: rgba(0, 0, 0, 0.25) 0 8px 15px;
  transform: translateY(-2px);
}

/* CSS */
.button-28 {
  appearance: none;
  background-color: transparent;
  border: 2px solid #1A1A1A;
  border-radius: 15px;
  box-sizing: border-box;
  color: #3B3B3B;
  cursor: pointer;
  display: flex; /* Change from inline-block to flex */
  justify-content: center; /* Center horizontally */
  align-items: center; /* Center vertically */
  font-family: "lexend",sans-serif;
  font-size: 15px;
  font-weight: 500;
  line-height: normal;
  margin: 0;
  min-height: 40px;
  min-width: 0;
  outline: none;
  padding: 16px 24px;
  text-align: center;
  text-decoration: none;
  transition: all 300ms cubic-bezier(.23, 1, 0.32, 1);
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  will-change: transform;
  margin-top: 20px; /* Add top margin */
}

.button-28:disabled {
  pointer-events: none;
}

.button-28:hover {
  color: #fff;
  background-color: #ffcd39;
  box-shadow: rgba(0, 0, 0, 0.25) 0 8px 15px;
  transform: translateY(-2px);
}
</style>
