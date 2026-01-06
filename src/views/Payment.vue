<template>

  <!-- Title Section -->

  <v-card class="mb-5 sup-head">

    <v-card-title class="text-h5">{{ $t('payment.title') }}</v-card-title>

    <v-btn @click="performActionOnSelected" class="button-18 text-none">

      <v-icon small>mdi-arrow-down-bold-circle-outline</v-icon>{{ $t('orders.exportButton') }}

    </v-btn>

  </v-card>

  <v-container fluid>

    <v-row class="d-flex">

      <v-col cols="12" sm="6" md="3" >

        <CardComponent

          :title="this.$t('payment.total')"

          :value="total"

          icon="mdi-wallet-bifold"

        />

      </v-col>

      <v-col cols="12" sm="6" md="3">

        <CardComponent

          :title="this.$t('payment.pending')"

          :value="attente"

          icon="mdi-clock-alert"

        />

      </v-col>

      <v-col cols="12" sm="6" md="3">

        <CardComponent

          :title="this.$t('payment.completed')"

          :value="terminé"

          icon="mdi-check-circle"

        />

      </v-col>

      <v-col cols="12" sm="6" md="3" >

        <CardComponent

          :title="this.$t('payment.failed')"

          :value="échoué"

          icon="mdi-cancel"

        />

      </v-col>

      <v-col cols="12" sm="6" md="3">

        <CardComponent

          :title="this.$t('payment.refunded')"

          :value="remboursé"

          icon="mdi-close-circle"

        />

      </v-col>

    </v-row>

  </v-container>

  <v-container>

    <div class="d-flex justify-between btn elevation-1">

      <div class="orders-history-container">

        <span class="orders-history-text">{{ $t('payment.historyTitle') }}</span>

        <p class="orders-history-description">{{ $t('payment.historyDescription') }}</p> <!-- Description -->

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

      <v-data-table

        :headers="headers"

        :items="transformedpayment"

        item-key="id"

        class="elevation-1"

        :mobile="isMobile"

        v-model="selectedpayment"  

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

            {{ item.status_display}}

          </span>

        </template>

 

 

        <!-- Use v-html to render HTML in the items column -->

        <template v-slot:item.items="{ item }">

          <span v-html="item.items"></span>

        </template>

 

        <!-- Total Amount Column with Bold Weight -->

        <template v-slot:item.total_amount="{ item }">

          <span class="font-weight-bold">{{ item.total_amount }}</span>

        </template>

 

        <!-- Payment Method Column with Image and Text -->

        <template v-slot:item.method="{ item }">

            <div class="d-flex">

                <img :src="getPaymentMethodImage(item.method)" alt="" class="payment-icon" />

                <span>{{item.method_display}}</span>

            </div>

        </template>

 

      <!-- Slot for Action Icons -->

      <template v-slot:item.actions="{ item }">

        <div class="d-flex ">
          <!-- Invoice  -->
          <div class="text-center" v-if="item.method === 'En ligne' && item.status!='En attente'">
            <v-btn
              border="thin" 
              prepend-icon="mdi-file-certificate-outline"
              variant= "outlined"
              rounded  
              color="green"
              @click="viewpayment(item)"
              class="me-2 text-none"
              size="small"
            >
              <template v-slot:prepend>
                <v-icon class="custom-icon" small color="green"></v-icon>
              </template>
              {{ $t('orders.invoice') }}
            </v-btn>
          </div>
        </div>

      </template>

      </v-data-table>

      <v-pagination

          v-model="this.currentPage"

          :length="this.totalPages"

          @update:modelValue="fetchpayment"

      ></v-pagination>

       <!-- Side Card Drawer -->
       <v-locale-provider v-if="isar" rtl>
          <v-dialog

            v-model="showSideCard"

            location="right"

            temporary

            :width="520"

            color="#f8f9fa"

          > 

            <body>

              <!-- Payment Success Section -->

              <div v-if="paymentInfo.order_status==2 && payremb==0" class="container d-flex flex-column align-items-center">

          

                <!-- Payment Details Card -->

                <div class="card w-100 mt-4" style="max-width: 520px;">

                  <div class="card-body">

                          <!-- Success Icon -->

                <div class="success-icon">

                  <img src="@/assets/success.png" class="img-fluid" style="width: 900px;" alt="featured" />

                </div>

          

                <!-- Payment Success Text -->

                <h4 class="text-center mb-1">{{ $t('payment.paymentSuccessful') }}</h4>

                <p class="text-center text-muted mb-3">

                  {{ $t('payment.successfullyPaid') }} {{ paymentInfo.amount }}

                </p>

                    <table class="table table-borderless">

                      <tbody>

                        <tr>

                          <td class="text-muted">{{ $t('payment.orderId') }}</td>

                          <td class="text-end">{{ paymentInfo.orderId_sat }}</td>

                        </tr>

                        <tr>

                          <td class="text-muted">{{ $t('payment.orderNumber') }}</td>

                          <td class="text-end">{{ paymentInfo.order_number }}</td>

                        </tr>

                        <tr>

                          <td class="text-muted">{{ $t('payment.approvalCode') }}</td>

                          <td class="text-end">{{ paymentInfo.approval_code }}</td>

                        </tr>

                        <tr>

                          <td class="text-muted">{{ $t('payment.dateTime') }}</td>

                          <td class="text-end">{{formatDate(paymentInfo.created_at)  }}</td>

                        </tr>

                        <tr>

                          <td class="text-muted">{{ $t('payment.depositAmount') }}</td>

                          <td class="text-end">{{formatCurrency((paymentInfo.deposit_amount/ 100).toFixed(2))}}</td>

                        </tr>

                        <tr>

                          <td class="text-muted">{{ $t('payment.modeOfPayment') }}</td>

                          <td class="text-end">{{ $t('payment.carteCIBEdhahabia') }}</td>

                        </tr>

                        <tr>

                          <td class="text-muted">{{ $t('payment.status') }}</td>

                          <td class="text-end">

                            <span class="badge bg-success">

                              {{ $t('payment.success') }}

                            </span>

                          </td>

                        </tr>

                      </tbody>

                    </table>

                  </div>

          

                  <!-- Total Section -->

                  <div class="total-section">

                    <span>{{ $t('payment.total2') }}</span>

                    <span>{{ formatCurrency((paymentInfo.amount / 100).toFixed(2)) }}</span>

                  </div>

                </div>

              </div>

          
              <!-- Payment failed -->
              <div v-if="paymentInfo.order_status!=2 && payremb==0" class="container d-flex flex-column align-items-center mt-12">

          

                <!-- Payment Details Card -->

                <div class="card w-100 mt-4" style="max-width: 400px;">

                  <div class="card-body">

                          <!-- Failure Icon -->

                <div class="success-icon">

                  <img src="@/assets/unsuccess.png" class="img-fluid" style="width: 500px;" alt="featured" />

                </div>

          

                <!-- Payment Failed Text -->

                <h4 class="text-center mb-3">{{ $t('payment.paymentFailed') }}</h4>

                    <h6 class="mb-3">{{ paymentInfo.resp_code_desc }}</h6>
                    <!-- <h6 class="mb-3">{{ $t('refund.fail') }}</h6> -->
                    <table class="table table-borderless">

                      <tbody>

                        <tr>

                          <td class="text-muted">{{ $t('payment.status') }}</td>

                          <td class="text-end">

                            <span class="badge bg-danger">

                              {{ $t('payment.fail') }}

                            </span>

                          </td>

                        </tr>

                      </tbody>

                    </table>

                  </div>

          

                  <!-- Total Section -->

                  <div class="total-section">

                    <span>{{ $t('payment.total2') }}</span>

                    <span>{{ formatCurrency(0) }}</span>

                  </div>

                </div>

              </div>
              
              <!-- Payment refunded -->
              <div v-if="payremb==1" class="container d-flex flex-column align-items-center mt-12">

              <div class="card w-100 mt-4" style="max-width: 400px;">

                <div class="card-body">
              <div class="success-icon">

                <img src="@/assets/refunded.png" class="img-fluid" style="width: 500px;" alt="featured" />

              </div>

              <h4 class="text-center mb-3">{{ $t('refund.refundSuccess')  }}</h4>

                  <table class="table table-borderless">

                    <tbody>

                      <tr>

                        <td class="text-muted">{{ $t('payment.status') }}</td>

                        <td class="text-end">

                          <span class="badge bg-light" style="color: #6c757d;">

                            {{ $t('refund.refunded') }}

                          </span>

                        </td>

                      </tr>

                    </tbody>

                  </table>

                </div>



                <!-- Total Section -->

                <div class="total-section">

                  <span>{{ $t('payment.total2') }}</span>

                  <span>{{ formatCurrency((paymentInfo.amount / 100).toFixed(2)) }}</span>

                </div>

              </div>

              </div>
                      

            </body>

          </v-dialog>
       </v-locale-provider>
       <v-locale-provider v-else ltr>
        <v-dialog

            v-model="showSideCard"

            location="right"

            temporary

            :width="520"

            color="#f8f9fa"

            > 

            <body>

              <!-- Payment Success Section -->

              <div v-if="paymentInfo.order_status==2 && payremb==0" class="container d-flex flex-column align-items-center">



                <!-- Payment Details Card -->

                <div class="card w-100 mt-4" style="max-width: 520px;">

                  <div class="card-body">

                          <!-- Success Icon -->

                <div class="success-icon">

                  <img src="@/assets/success.png" class="img-fluid" style="width: 900px;" alt="featured" />

                </div>



                <!-- Payment Success Text -->

                <h4 class="text-center mb-1">{{ $t('payment.paymentSuccessful') }}</h4>

                <p class="text-center text-muted mb-3">

                  {{ $t('payment.successfullyPaid') }} {{ paymentInfo.amount }}

                </p>

                    <table class="table table-borderless">

                      <tbody>

                        <tr>

                          <td class="text-muted">{{ $t('payment.orderId') }}</td>

                          <td class="text-end">{{ paymentInfo.orderId_sat }}</td>

                        </tr>

                        <tr>

                          <td class="text-muted">{{ $t('payment.orderNumber') }}</td>

                          <td class="text-end">{{ paymentInfo.order_number }}</td>

                        </tr>

                        <tr>

                          <td class="text-muted">{{ $t('payment.approvalCode') }}</td>

                          <td class="text-end">{{ paymentInfo.approval_code }}</td>

                        </tr>

                        <tr>

                          <td class="text-muted">{{ $t('payment.dateTime') }}</td>

                          <td class="text-end">{{formatDate(paymentInfo.created_at)  }}</td>

                        </tr>

                        <tr>

                          <td class="text-muted">{{ $t('payment.depositAmount') }}</td>

                          <td class="text-end">{{formatCurrency((paymentInfo.deposit_amount / 100).toFixed(2)) }}</td>

                        </tr>

                        <tr>

                          <td class="text-muted">{{ $t('payment.modeOfPayment') }}</td>

                          <td class="text-end">{{ $t('payment.carteCIBEdhahabia') }}</td>

                        </tr>

                        <tr>

                          <td class="text-muted">{{ $t('payment.status') }}</td>

                          <td class="text-end">

                            <span class="badge bg-success">

                              {{ $t('payment.success') }}

                            </span>

                          </td>

                        </tr>

                      </tbody>

                    </table>

                  </div>



                  <!-- Total Section -->

                  <div class="total-section">

                    <span>{{ $t('payment.total2') }}</span>

                    <span>{{formatCurrency((paymentInfo.amount / 100).toFixed(2)) }}</span>

                  </div>

                </div>

              </div>


              <!-- Payment failed -->
              <div v-if="paymentInfo.order_status!=2 && payremb==0" class="container d-flex flex-column align-items-center mt-12">



                <!-- Payment Details Card -->

                <div class="card w-100 mt-4" style="max-width: 400px;">

                  <div class="card-body">

                          <!-- Failure Icon -->

                <div class="success-icon">

                  <img src="@/assets/unsuccess.png" class="img-fluid" style="width: 500px;" alt="featured" />

                </div>



                <!-- Payment Failed Text -->

                <h4 class="text-center mb-3">{{ $t('payment.paymentFailed') }}</h4>

                    <h6 class="mb-3">{{ paymentInfo.resp_code_desc }}</h6>
                    <!-- <h6 class="mb-3">{{ $t('refund.fail') }}</h6> -->
                    <table class="table table-borderless">

                      <tbody>

                        <tr>

                          <td class="text-muted">{{ $t('payment.status') }}</td>

                          <td class="text-end">

                            <span class="badge bg-danger">

                              {{ $t('payment.fail') }}

                            </span>

                          </td>

                        </tr>

                      </tbody>

                    </table>

                  </div>



                  <!-- Total Section -->

                  <div class="total-section">

                    <span>{{ $t('payment.total2') }}</span>

                    <!-- <span>{{ formatCurrency(paymentInfo.amount, paymentInfo.currency) }}</span> -->
                    <span>{{ formatCurrency(0) }}</span>
                  </div>

                </div>

              </div>
              
              <!-- Payment refunded -->
              <div v-if="payremb==1" class="container d-flex flex-column align-items-center mt-12">

                <div class="card w-100 mt-4" style="max-width: 400px;">

                  <div class="card-body">
                <div class="success-icon">

                  <img src="@/assets/refunded.png" class="img-fluid" style="width: 500px;" alt="featured" />

                </div>

                <h4 class="text-center mb-3">{{ $t('refund.refundSuccess')  }}</h4>

                    <table class="table table-borderless">

                      <tbody>

                        <tr>

                          <td class="text-muted">{{ $t('payment.status') }}</td>

                          <td class="text-end">

                            <span class="badge bg-light" style="color: #6c757d;">

                              {{ $t('refund.refunded') }}

                            </span>

                          </td>

                        </tr>

                      </tbody>

                    </table>

                  </div>



                  <!-- Total Section -->

                  <div class="total-section">

                    <span>{{ $t('payment.total2') }}</span>

                    <span>{{ formatCurrency((paymentInfo.amount / 100).toFixed(2)) }}</span>

                  </div>

                </div>

              </div>

            </body>

            </v-dialog>
       </v-locale-provider>


</v-container>

</template>

 

  <script>

  import axiosInstance from '@/plugins/axios';

  import cib from '@/assets/cib3.png';

  import upon from '@/assets/cash.png';

  import { toast } from 'vue3-toastify';

  import 'vue3-toastify/dist/index.css';

  import * as XLSX from 'xlsx';

  import CardComponent from '@/components/Card.vue';

 

  export default {

    components: {

    CardComponent,

    },

    data() {

      return {

        payment: [],

        transformedpayment: [],

        selectedpayment: [],

        isMobile: false,

        currentPage: 1,

        totalPages: 0,

        itemsPerPage: 5,

        searchQuery:"",

        attente:0,

        total:0,

        terminé:0,

        échoué:0,

        remboursé:0,

        showSideCard: false,

        paymentInfo:[],

        payremb:0

      };

    },

    computed: {

    headers() {

      return [

        { title: this.$t('payment.paymentId'), value: 'id', align: 'start', sortable: true },

        { title: this.$t('payment.date'), value: 'date', sortable: true },

        { title: this.$t('payment.order'), value: 'order', align: 'start' },

        { title: this.$t('payment.totalAmount'), value: 'total_amount', sortable: true },

        { title: this.$t('payment.paymentMethod'), value: 'method', align: 'start',sortable: true }, // Updated header

        { title: this.$t('payment.status'), value: 'status_display', align: 'start', sortable: true },

        { title: this.$t('payment.actions'), value: 'actions',align: 'start', sortable: false },

      ]

    },

    isar() {

      return this.$i18n.locale === 'ar';

    },

    isen() {

      return this.$i18n.locale === 'en';

    },

    },

    created() {

      this.fetchStatistics();

      this.fetchpayment();

      this.checkIfMobile();

      window.addEventListener('resize', this.checkIfMobile);

    },

    beforeDestroy() {

      window.removeEventListener('resize', this.checkIfMobile);

    },

    watch: {

        '$i18n.locale': function() {

          this.fetchpayment();

        },

      },

    methods: {
      formatDate(dateString) {
        const options = { year: 'numeric', month: 'long', day: 'numeric' , hour: '2-digit',minute: '2-digit',second: '2-digit'};
        const language = this.isar ? 'ar-EG-u-nu-latn' : (this.isen ? 'en-US' : 'fr-FR');
        return new Intl.DateTimeFormat(language, options).format(new Date(dateString));
      },
      getStatusDetails(status) {

        switch (status) {

          case 'En attente':

            return { icon: 'mdi-clock-alert', color: 'orange' };

          case 'Terminé':

            return { icon: 'mdi-check-circle', color: 'green'};

          case 'Échoué':

            return { icon: 'mdi-cancel', color: 'red' };

          case 'Remboursé':

            return { icon: 'mdi-close-circle', color: 'gray' };

          default:

            return { icon: 'mdi-help-circle', color: 'blue'};

        }

      },

      async fetchpayment() {

        const accessToken = localStorage.getItem('accessToken');

        await axiosInstance

          .get(`/orders/payments/customer/?page=${this.currentPage}`, {

            headers: {

              'Accept-Language': this.$i18n.locale,

              Authorization: `Bearer ${accessToken}`,

            },

          })

          .then((response) => {

            this.payment = response.data.results;  

           

            // Sort orders by date (most recent first)

            this.payment.sort((a, b) => new Date(b.payment_date) - new Date(a.payment_date));    

            this.totalPages = Math.ceil(response.data.count / this.itemsPerPage);            

            //this.payment.sort((a, b) => new Date(b.payment_date) - new Date(a.payment_date));

            this.transformpayment();

          })

          .catch((error) => {

            console.error('Error fetching payment:', error);

          });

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

        this.total=response.data.payments.total;  

        this.attente=response.data.payments['En attente'];

        this.échoué=response.data.payments.Échoué;

        this.remboursé=response.data.payments.Remboursé;

        this.terminé=response.data.payments.Terminé;                    

      } catch (error) {

        console.error('Error fetching ticket statistics:', error);

      }finally {

        this.isloading = false;

      }

      },

      transformpayment() {

        this.transformedpayment = this.payment.map(pay => {

          return {

            id: pay.id,

            date: this.formatDate(pay.payment_date), // Format the date here

            total_amount: this.formatCurrency(pay.amount),

            status: pay.status,

            status_display:pay.status_display,

            order: pay.order,

            method: pay.payment_method,

            method_display:pay.payment_method_display

          };

        });

      },

      performActionOnSelected() {

      if (this.selectedpayment.length === 0) {

        const messagerror = this.$t('alerts.paymenterror');

        alert(messagerror);

        return;

      }

 

      // Generate Excel file for selected orders

      this.downloadExcel(this.selectedpayment);

      },

      downloadExcel(selectedpaymentIds) {

        // Filter orders to get the full details of selected orders

        const selectedpaymentDetails = this.payment.filter(pay => selectedpaymentIds.includes(pay.id));

 

        // Prepare the data for Excel

        const worksheet = XLSX.utils.json_to_sheet(selectedpaymentDetails.map(pay => {

          return {

            'Payment ID': pay.id,

            'Date': this.formatDate(pay.payment_date), // Ensure the date is formatted correctly

            'Total Amount': this.formatCurrency(pay.amount),

            'Status': pay.status_display,

            'Order': pay.order,

            'Payment Method': pay.payment_method_display
          };

        }));
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Payments');
        // Export to Excel file
        XLSX.writeFile(workbook, 'Payments.xlsx');
      },
      
      formatCurrency(value) {
        return new Intl.NumberFormat('fr-DZ', {
          style: 'currency',
          currency: 'DZD',
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }).format(value);
      },

      checkIfMobile() {
        this.isMobile = window.innerWidth < 600; // Adjust this value as needed
      },      

      deletePayment(Payment) {
        const accessToken = localStorage.getItem('accessToken');
        const messagesupp=this.$t('alerts.paymentsup') ;
        if (confirm(messagesupp)) {
          axiosInstance
            .delete(`/orders/payments/${Payment.id}/delete/`, {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            })
            .then((response) => {
              const messagesuccess = this.$t('alerts.success');
              toast.success(messagesuccess, {
                autoClose: 3000
              });
              this.fetchpayment(); // Fetch payment again to update the list
            })
            .catch((error) => {
              console.error('Error deleting Payment:', error);
            });
        }
      },

      getPaymentMethodImage(method) {
        const images = {
          'Paiement à l’activation du service': upon, // Replace with actual image path
          'En ligne': cib, // Replace with actual image path
        };
        return images[method] || 'path/to/default_payment_image.png'; // Fallback image
      },

      async viewpayment(item) {
      this.selectedPayment = item; // Set the selected payment details
      if (item.status=="Remboursé") {
        this.payremb=1;
      }else{
        this.payremb=0;
      }
      const accessToken = localStorage.getItem('accessToken');
      try {
        const response = await axiosInstance.get(`/orders/payment/${item.order}/`,{
               headers: {
                  'Accept-Language': this.$i18n.locale,
                  Authorization: `Bearer ${accessToken}`,
                },
                });
          this.paymentInfo = response.data[0];
          this.showSideCard = true; // Open the drawer    

        } catch (error) {
          console.error("Failed to fetch payment details:", error);
        }
    },

    closeSideCard() {
      this.showSideCard = false; // Close the drawer
      this.selectedPayment = null; // Clear the selected payment
    },
    },

  };

  </script>

 

  <style scoped>

  .sup-head{

    display: flex;

    flex-wrap: wrap;    

    justify-content: space-between;

    align-items: center;

    gap: 16px;              

    margin-left: 43px;

    margin-right: 43px;      

    padding:2px 15px ;

  }

    .custom-search-input:focus {

    border-color: #ffcd39 !important; /* Change border color */

    box-shadow: none !important; /* Remove glow */

  }

 

 

  .search{

      height: 70px;

      background-color: #fff;

      padding: 10px;

  }

 

  .search-input{

 

      color: white;

      border:0;

      outline: 0;

      background: none;

      width: 0;

      margin-top:5px;

      caret-color:transparent;

      line-height: 40px;

      transition: width 0.4s linear;

 

  }

 

  .search .search-input{

      padding: 0 10px;

      width: 550px;

      caret-color: #536bf6;

      font-size: 21px;

      font-weight: 300;

      color: black;

      transition: width 0.4s linear;

  }

 

  .search:hover>.search-icon{

      background:#1A237E;

      color:#fff;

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

  a:link{

      text-decoration: none;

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

      align-items: center;

      justify-content: center;

      flex-wrap: wrap;    

     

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

    .payment-icon {

      width: 20px; /* Adjust size as needed */

      height: 20px; /* Adjust size as needed */

      margin-right: 8px; /* Space between image and text */

    }

    body {

        font-family: 'Arial', sans-serif;

        background-color: transparent;

        padding: 20px;

      }

 

      .success-icon {

        width: 100px;

        height: 100px;

        background-color: transparent;

        border-radius: 50%;

        display: flex;

        justify-content: center;

        align-items: center;

        margin: 0 auto 20px;

      }

 

      .success-icon img {

        width: 100px;

        height: 100px;

        color: transparent;

      }

 

      .card {

        border: none;

        border-radius: 15px;

        box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);

      }

 

      .table {

        margin-bottom: 0;

      }

 

      .total-section {

        background-color: black;

        color: white;

        border-radius: 0 0 15px 15px;

        padding: 15px;

        font-size: 18px;

        font-weight: bold;

        display: flex;

        justify-content: space-between;

      }

    </style>