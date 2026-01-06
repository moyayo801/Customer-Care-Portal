<template>
    <div class="invoice-wrapper" id="print-area"  :class="{ rtl: isRtl }">
        <div class="invoice">
            <div class="invoice-container">
                <div class="invoice-head">
                    <div class="invoice-head-top">
                        <div class="invoice-head-top-left text-start">
                            <img src="../assets/kunta_logo.jpeg" />
                        </div>
                        <div class="invoice-head-top-right text-end">
                            <h3>{{ $t('invoices.invoice') }}</h3>
                        </div>
                    </div>
                    <div class="hr"></div>
                    <div class="invoice-head-middle">
                        <div class="invoice-head-middle-left text-start">
                            <p><span class="text-bold">{{ $t('invoices.date') }}</span> : {{ orderDetail.date}}</p>
                        </div>
                        <div class="invoice-head-middle-right text-end">
                            <p><span class="text-bold">{{ $t('invoices.invoiceNo') }}</span> {{ orderDetail.id }}</p>
                        </div>
                    </div>
                    <div class="hr"></div>
                    <div class="invoice-head-bottom">
                        <div class="invoice-head-bottom-left">
                            <ul>
                                <li class="text-bold">{{ $t('invoices.invoicedTo') }}</li>
                                <li>{{ customer.name }}</li>
                                <li>{{ customer.address }}</li>
                                <li>{{ customer.zip }}</li>
                                <li>{{ customer.country }}</li>
                            </ul>
                        </div>
                        <div class="invoice-head-bottom-right">
                            <ul class="text-end">
                                <li class="text-bold">{{ $t('invoices.payTo') }}</li>
                                <li>{{ company.name }}</li>
                                <li>{{ company.address }}</li>
                                <li>{{ company.zip }}</li>
                                <li>{{ company.email }}</li>
                            </ul>
                        </div>
                    </div>
                </div>
                <div class="overflow-view">
                    <div class="invoice-body">
                        <table>
                            <thead>
                                <tr>
                                    <td class="text-bold">{{ $t('invoices.service') }}</td>
                                    <td class="text-bold">{{ $t('invoices.amount') }}</td>
                                </tr>
                            </thead>
                            <tbody>
                                <tr  v-for="(item, index) in formattedItems" :key="index">
                                    <td v-html="item.description"></td>
                                    <td>{{ item.amount }}</td>
                                </tr>
                            </tbody>
                        </table>
                        <div class="invoice-body-bottom">
                            <div class="invoice-body-info-item">
                                <div class="info-item-td text-end text-bold">{{ $t('invoices.total') }}</div>
                                <div class="info-item-td text-end">{{ orderDetail.total_amount }}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="invoice-foot text-center">
                    <p><span class="text-bold text-center">{{ $t('invoices.note') }}&nbsp;</span>{{ $t('invoices.receiptNote') }}</p>

                    <div class="invoice-btns">
                        <button type="button" class="invoice-btn" @click="printInvoice">
                            <span>
                                <i class="fa-solid fa-print"></i>
                            </span>
                            <span style="padding: 3px;">{{ $t('invoices.print') }}</span>
                        </button>
                        <button type="button" class="invoice-btn" @click="downloadPDF">
                            <span>
                                <i class="fa-solid fa-download"></i>
                            </span>
                            <span style="padding: 3px;">{{ $t('invoices.download') }}</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>


<script>
import { mapState } from 'vuex';
import html2pdf from 'html2pdf.js'; 
export default {
    data() {
        return {
            orderDetail: null,
            customer: {
                name: '', 
                address: 'address',
                zip: 'zip',
                country: 'country',
            },
            company: {
                name: 'Kunta Cloud',
                address: 'Cyber, Parc Sidi Abdellah, Rahmania',
                zip: 'CA-E1-12',
                email: 'info@kuntacloud.com ',
            },
        };
    },
    created() {
  const orderDetailString = this.$route.params.orderDetail;
  
  if (orderDetailString) {
    try {
      this.orderDetail = JSON.parse(orderDetailString);
    } catch (e) {
      console.error("Failed to parse order details:", e);
      this.orderDetail = {}; // Provide a fallback if parsing fails
    }
  } else {
    this.orderDetail = {}; // Provide a fallback if there's no order detail
  }

  if (this.userName) {
    this.customer.name = this.userName.toUpperCase();
  }
},

    computed: {
        formattedItems() {
            return this.orderDetail.items.split('<br>').map(item => {
                const [description, amount] = item.split(' - ');
                return { description, amount };
            });
        },
        userName() {
            return `${this.firstName} ${this.lastName}`.trim();
        },
        ...mapState('user', ['firstName', 'lastName', 'email']),
     
        isRtl() {
        return this.$i18n.locale === 'ar';
        },
    },
    methods: {
        printInvoice() {
            window.print();
        },
        downloadPDF() {
        // Get the buttons element
        const buttons = document.querySelector('.invoice-btns');
        
        // Hide the buttons before generating the PDF
        buttons.style.display = 'none';

        // Target the invoice wrapper
        const invoiceElement = document.getElementById('print-area');
        const options = {
            margin: 0.2,
            filename: `invoice_${this.orderDetail.id}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };

        // Generate the PDF
        html2pdf().from(invoiceElement).set(options).save().then(() => {
            // Show the buttons again after the PDF is generated
            buttons.style.display = 'flex';
        });
    }
    },
};
</script>




<style scoped>

:root {
    --blue-color: #0c2f54;
    --dark-color: #535b61;
    --white-color: #fff;
}

ul {
    list-style-type: none;
}
ul li {
    margin: 2px 0;
}

.text-dark {
    color: var(--dark-color);
}
.text-blue {
    color: var(--blue-color);
}
.text-end {
    text-align: right;
}
.text-center {
    text-align: center;
}
.text-start {
    text-align: left;
}
.text-bold {
    font-weight: 700;
}

.hr {
    height: 1px;
    background-color: rgba(0, 0, 0, 0.1);
}

.border-bottom {
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.invoice-wrapper {
    min-height: 100vh;
    padding-top: 20px;
    padding-bottom: 20px;
}
.invoice {
    max-width: 850px;
    margin-right: auto;
    margin-left: auto;
    background-color: var(--white-color);
    padding: 70px;
    border: 1px solid rgba(0, 0, 0, 0.2);
    border-radius: 5px;
    min-height: 920px;
}
.invoice-head-top-left img {
    width: 170px;
}
.invoice-head-top-right h3 {
    font-weight: 500;
    font-size: 27px;
    color: var(--blue-color);
}
.invoice-head-middle,
.invoice-head-bottom {
    padding: 16px 0;
}
.invoice-body {
    border: 1px solid rgba(0, 0, 0, 0.1);
    border-radius: 4px;
    overflow: hidden;
}
.invoice-body table {
    border-collapse: collapse;
    border-radius: 4px;
    width: 100%;
}
.invoice-body table td,
.invoice-body table th {
    padding: 12px;
}
.invoice-body table tr {
    border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}
.invoice-body table thead {
    background-color: rgba(0, 0, 0, 0.02);
}
.invoice-body-info-item {
    display: grid;
    grid-template-columns: 80% 20%;
}
.invoice-body-info-item .info-item-td {
    padding: 12px;
    background-color: rgba(0, 0, 0, 0.02);
}
.invoice-foot {
    padding: 30px 0;
}
.invoice-foot p {
    font-size: 12px;
}
.invoice-btns {
    margin-top: 20px;
    display: flex;
    justify-content: center;
}
.invoice-btn {
    padding: 3px 9px;
    color: var(--dark-color);
    font-family: inherit;
    border: 1px solid rgba(0, 0, 0, 0.1);
    cursor: pointer;
}

.invoice-head-top,
.invoice-head-middle,
.invoice-head-bottom,
.invoice-body-info-item {
    display: flex;
    justify-content: space-between;
}
</style>
