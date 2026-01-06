<template >
  <div class="card-back text-center"  v-if="!isPrinting">
  <button class="back" @click="this.$router.push({ name: 'payment' })">{{ $t('payment.goHome') }}</button>
  </div>
  <div id="print-area">
  <div class="con" style="display: flex; flex-direction: row;">
  <div class="card p-2">
  <div class="card-image">
  <img src="@/assets/kunta_logo1.png" class="img-fluid" style="width: 500px;" alt="featured" />
  </div>
  <v-locale-provider v-if="isRtl" rtl>
  <div v-if="paymentInfo" class="text-center">
    <div class="card-info text-center" v-if="accept">
      <h1 class="title">{{ paymentInfo.params.respCode_desc }}</h1>
      <div class="payment-info-container text-right">
        <section class="main-details">
          <h2 class="title">{{ $t('payment.details') }}</h2>
          <ul>
            <li class="subtitle"><strong>{{ $t('payment.orderId') }} : </strong> {{ this.orderId }}</li>
            <li class="subtitle"><strong>{{ $t('payment.orderNumber') }} : </strong> {{ paymentInfo.OrderNumber }}</li>
            <li class="subtitle"><strong>{{ $t('payment.approvalCode') }} : </strong> {{ paymentInfo.approvalCode }}</li>
            <li class="subtitle"><strong>{{ $t('payment.dateTime') }} : </strong> {{ formatDate(date) }}</li>
            <li class="subtitle">
              <strong>{{ $t('payment.depositAmount') }}</strong> {{ formatCurrency(paymentInfo.depositAmount, paymentInfo.currency) }}
            </li>
            <li class="subtitle"><strong>{{ $t('payment.paymentMode') }}</strong> {{ $t('payment.cardType') }}</li>
            <li class="subtitle"><strong>{{ $t('fluxticket.service') }} : </strong>{{ paymentInfo.service }}</li>
          </ul>
        </section>
        <!-- if payment was accepted we generate qrcode containing the same data -->
        <qrcode-vue :value="'https://app.kuntacloud.dz/invoice/'+this.orderId" :size="100" level="H" render-as="svg" />
      </div>
      <div class="card-actions" v-if="!isPrinting">
        <button class="update" @click="sendEmail">
          <v-icon left>mdi-email</v-icon> {{ $t('payment.email') }}
        </button>
        <button class="update" @click="downloadPDF">
          <v-icon left>mdi-download</v-icon> {{ $t('payment.download') }}
        </button>
        <button class="update" @click="printPage">
          <v-icon left>mdi-printer</v-icon> {{ $t('payment.print') }}
        </button>
      </div>
    </div>

    <div class="card-info" v-if="reject1">
      <h1 class="title">{{ $t('payment.transactionRejected') }}</h1>
    </div>
    <div class="card-info" v-if="reject2">
      <h1 class="title" v-if="paymentInfo.params.respCode_desc">
        {{ paymentInfo.params.respCode_desc }}
      </h1>
      <h1 class="title" v-else>{{ paymentInfo.actionCodeDescription }}</h1>
    </div>
  </div>
  <div v-else>
    <v-skeleton-loader type="image,image"></v-skeleton-loader>
  </div>
  </v-locale-provider>
  <v-locale-provider v-else ltr>
    <div v-if="paymentInfo" class="text-center">
      <div class="card-info text-center" v-if="accept">
        <h1 class="title">{{ paymentInfo.params.respCode_desc }}</h1>
        <div class="payment-info-container text-left">
          <section class="main-details">
            <h2 class="title">{{ $t('payment.details') }}</h2>
            <ul>
              <li class="subtitle"><strong>{{ $t('payment.orderId') }} : </strong> {{ this.orderId }}</li>
              <li class="subtitle"><strong>{{ $t('payment.orderNumber') }} : </strong> {{ paymentInfo.OrderNumber }}</li>
              <li class="subtitle"><strong>{{ $t('payment.approvalCode') }} : </strong> {{ paymentInfo.approvalCode }}</li>
              <li class="subtitle"><strong>{{ $t('payment.dateTime') }} : </strong> {{ formatDate(date) }}</li>
              <li class="subtitle">
                <strong>{{ $t('payment.depositAmount') }}</strong> {{ formatCurrency(paymentInfo.depositAmount, paymentInfo.currency) }}
              </li>
              <li class="subtitle"><strong>{{ $t('payment.paymentMode') }}</strong> {{ $t('payment.cardType') }}</li>
              <li class="subtitle"><strong>{{ $t('fluxticket.service') }} : </strong>{{ paymentInfo.service }}</li>
            </ul>
          </section> 
          <!-- In case payment was successfull we create a qrcode -->
          <qrcode-vue :value="'https://app.kuntacloud.dz/invoice/'+this.orderId" :size="100" level="H" render-as="svg" />
        </div>
        <div class="card-actions" v-if="!isPrinting">
          <button class="update" @click="sendEmail">
            <v-icon left>mdi-email</v-icon> {{ $t('payment.email') }}
          </button>
          <button class="update" @click="downloadPDF">
            <v-icon left>mdi-download</v-icon> {{ $t('payment.download') }}
          </button>
          <button class="update" @click="printPage">
            <v-icon left>mdi-printer</v-icon> {{ $t('payment.print') }}
          </button>
        </div>
      </div>

      <div class="card-info" v-if="reject1">
        <h1 class="title">{{ $t('payment.transactionRejected') }}</h1>
      </div>
      <div class="card-info" v-if="reject2">
        <h1 class="title" v-if="paymentInfo.params.respCode_desc">
          {{ paymentInfo.params.respCode_desc }}
        </h1>
        <h1 class="title" v-else>{{ paymentInfo.actionCodeDescription }}</h1>
      </div>
    </div>
  <div v-else>
    <v-skeleton-loader type="image,image"></v-skeleton-loader>
  </div>
  </v-locale-provider>
  </div>
  </div>
  <v-locale-provider v-if="isRtl" rtl>
    <div class="prblm">
    <p class="text-center">
      {{ $t('payment.paymentProblem') }}
      <img src="@/assets/3020.png" class="img-fluid" style="width: 50px;" alt="featured" />
    </p>
  </div>
  </v-locale-provider>
  <v-locale-provider v-else ltr>
    <div class="prblm">
    <p class="text-center">
      {{ $t('payment.paymentProblem') }}
      <img src="@/assets/3020.png" class="img-fluid" style="width: 50px;" alt="featured" />
    </p>
  </div>
</v-locale-provider>
</div>
</template>

<script>
import axiosInstance from "@/plugins/axios";
import html2pdf from "html2pdf.js";
import QrcodeVue from 'qrcode.vue';
export default {
  components: {QrcodeVue},
data() {
return {
paymentInfo: null,
date: null,
orderId: "",
accept: false,
reject1: false,
reject2: false,
isPrinting: false,
};
},
computed: {
    isRtl() {
      return this.$i18n.locale === 'ar'; 
    },
    isen() {
      return this.$i18n.locale === 'en';
    },
    },
methods: {
  formatDate(dateString) {
    const options = { year: 'numeric', month: 'long', day: 'numeric' , hour: '2-digit',minute: '2-digit',second: '2-digit'};
    const language = this.isRtl ? 'ar-EG-u-nu-latn' : (this.isen ? 'en-US' : 'fr-FR');
    return new Intl.DateTimeFormat(language, options).format(new Date(dateString));
  },
  async fetchPaymentDetails(orderId) {
        const accessToken = localStorage.getItem('accessToken');
        try {
        const payload = {
        orderId: orderId,
        language: this.$store.getters['user/language'],
        };
        const response = await axiosInstance.post(`/orders/confirm-order/`, payload, {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        });
        this.paymentInfo = response.data;
        const satim = await axiosInstance.get(`/orders/payment/${this.paymentInfo.OrderNumber}/`, {
        headers: {
          "Accept-Language": this.$i18n.locale,
          Authorization: `Bearer ${accessToken}`,
        },
        });
        this.date = satim.data[0].created_at;
        if (
        this.paymentInfo.params.respCode == "00" &&
        this.paymentInfo.ErrorCode == "0" &&
        this.paymentInfo.OrderStatus == "2"
        ) {
        this.accept = true;
        } else {
        if (
          this.paymentInfo.params.respCode == "00" &&
          this.paymentInfo.ErrorCode == "0" &&
          this.paymentInfo.OrderStatus == "3"
        ) {
          this.reject1 = true;
        } else {
          this.reject2 = true;
        }
        }
        } catch (error) {
        console.error("Failed to fetch payment details:", error);
        }
  },
  formatCurrency(amount, currencyCode) {
  return `${(amount / 100).toFixed(2)} (${currencyCode=="012"?"DZD":currencyCode})`;
  },
  
  printPage() {
  this.isPrinting = true;

  setTimeout(() => {
  window.print();
  this.isPrinting = false;
  }, 100);
  },
  sendEmail() {
  const subject = encodeURIComponent("Payment Details");
  const body = encodeURIComponent(
  `Order ID: ${this.orderId}
  Order Number: ${this.paymentInfo?.OrderNumber}
  Approval Code: ${this.paymentInfo?.approvalCode}
  Date/Time: ${this.date}
  Deposit Amount: ${this.formatCurrency(this.paymentInfo?.depositAmount, this.paymentInfo?.currency)}
  Payment Mode: carte CIB/Edhahabia`
  );
  const mailtoLink = `mailto:?subject=${subject}&body=${body}`;
  window.location.href = mailtoLink;
  },
  downloadPDF() {
  const buttons = document.querySelector(".card-actions");
  const backButton = document.querySelector(".card-back");

  // Hide buttons before generating the PDF
  buttons.style.display = "none";
  backButton.style.display = "none";

  // Target the invoice wrapper
  const invoiceElement = document.getElementById("print-area");
  const options = {
  margin: 0.2,
  filename: `invoice_${this.orderId}.pdf`,
  image: { type: "jpeg", quality: 0.98 },
  html2canvas: { scale: 2 },
  jsPDF: { unit: "in", format: "letter", orientation: "portrait" },
  };

  // Generate the PDF
  html2pdf()
  .from(invoiceElement)
  .set(options)
  .save()
  .then(() => {
  // Show the buttons again after the PDF is generated
  buttons.style.display = "flex";
  backButton.style.display = "block";
  })
  .catch((error) => {
  console.error("PDF generation failed:", error);
  // Show the buttons again in case of an error
  buttons.style.display = "flex";
  backButton.style.display = "block";
  });
  },
},
mounted() {
const orderId = this.$route.query.orderId;
this.orderId = orderId;
this.$i18n.locale=this.$store.getters['user/language'];
this.fetchPaymentDetails(orderId);
},

};
</script>

<style scoped>
* {
margin: 0;
padding: 0;
box-sizing: border-box;
font-family: "Poppins", sans-serif;
}

.con {
display: flex;
justify-content: center;
align-items: center;
padding: 20px;
height: 100%;
background-color: #f7f8fc;
}

.prblm {
background-color: #f7f8fc;
text-align: center;
padding-bottom: 5px;
}

.card {
width: 100%;
max-width: 600px;
padding: 15px;
border-radius: 5px;
box-shadow: 0 15px 70px -12px rgb(30 0 29 / 58%);
display: flex;
flex-direction: column;
row-gap: 20px;
height: 680px;
}

.card-image img {
width: 100%;
max-width: 300px;
margin: 0 auto;
display: block;
}

.card-info {
text-align: center;
color: #10182b;
}

.card-info .title {
font-size: 1.5rem;
margin-bottom: 1rem;
}

.payment-info-container {
max-width: 100%;
margin: 0 auto;
margin-left: 20px;
margin-right: 20px;
padding: 20px;
border: 1px solid #ccc;
border-radius: 8px;
background-color: #f9f9f9;
}

.payment-info-container ul {
list-style-type: none;
padding: 0;
}

.payment-info-container li {
margin: 5px 0;
}

.card-actions {
display: flex;
justify-content: center;
align-items: center;
flex-wrap: wrap;
gap: 20px;
margin-left: 10px;
margin-right: 10px;
margin-top: 10px;
}

.card-back {
background-color: #f9f9f9;
align-items: center;
padding-top: 60px
}
.card-actions button {
flex: 1;
min-width: 150px;
padding: 10px;
font-size: 1rem;
border-radius: 6px;
cursor: pointer;
}
.card-back button {
flex: 1;
min-width: 150px;
width: 200px;
padding: 10px;
font-size: 1rem;
border-radius: 6px;
cursor: pointer;
}

.card-actions .update {
color: #ffcd39;
background-color: #fff;
border: 1px solid #ffcd39;
}
.card-actions .update:hover {
color: #000000;
background-color: #fff;
border: 1px solid #000000;
}
.card-back .back {
color: #fff;
background-color: #10182b;
width: 32%;
border: 0;
}

@media screen and (max-width: 768px) {
.card-info .title {
font-size: 1.25rem;
}

.payment-info-container {
padding: 15px;
}
.card {
  height: 820px;
}
}
</style>