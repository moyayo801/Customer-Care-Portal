import { createRouter, createWebHistory } from 'vue-router';
import Login from '@/views/Login.vue';
import Home from '@/views/Home.vue';
import Dashboard from '@/views/Dashboard.vue';
import Register from '@/views/Register.vue';
import Profil from '@/views/Profil.vue';
import Settings from '@/views/Settings.vue';
import DomainRegistration from '@/views/DomainRegistration.vue';
import DomainTransfer from '@/views/DomainTransfer.vue';
import Hosting from '@/views/Hosting.vue';
import Vps from '@/views/Vps.vue';
import Clusters from '@/views/Clusters.vue';
import ShoppingCart from '@/views/ShoppingCart.vue';
import Support from '@/views/Support.vue';
import Orders from '@/views/Orders.vue';
import Invoices from '@/views/Invoices.vue';
import MesSites from '@/views/MesSites.vue';
import MesServeurs from '@/views/MesServeurs.vue';
import Payment from '@/views/Payment.vue';
import FluxTicket from '@/views/FluxTicket.vue';
import ForgotPassword from '@/views/ForgotPassword.vue';
import PasswordReset from '@/views/PasswordReset.vue';
import NewsCarousel from '@/components/NewsCarousel.vue';
import Sites from '@/views/Sites.vue';
import Domains from '@/views/Domains.vue';
import MesDomains from '@/views/mesDomains.vue';
import MesClusters from '@/views/mesClusters.vue';
import Nodes from '@/views/nodes.vue';
import Terms from '@/views/terms.vue';
import PaymentDetails from '@/views/PaymentDetails.vue';
import QrGenerator from '@/views/QrGenerator.vue';

const routes = [
  { path: '/', redirect: '/home/dashboard' }, 
  { path: '/login', name: 'login', component: Login },
  { path: '/cart', name: 'cart', component: ShoppingCart },
  { path: '/register', name: 'register', component: Register },  // Default route shows Login
  { path: '/invoices/:orderDetail', name: 'invoices', component: Invoices },  // Default route shows Login
  { path: '/reset_password', name: 'reset_password', component: ForgotPassword },  // Default route shows Login
  { path: '/terms', name: 'terms', component: Terms },
  {
    path: '/invoice/:id', 
    name: 'qrcode',
    component: QrGenerator,
    props:true
  },
  {
    path: '/payment/',
    name: 'PaymentDetails',
    component: PaymentDetails,
    beforeEnter: (to, from, next) => {
      const referrer = document.referrer; // Check the referring URL
      const origin = window.location.origin; // Get the origin of the current page
      console.log('Referrer:', referrer);
      console.log('Origin:', origin);
      
      if (referrer.includes('satim') || origin.includes('satim') || origin.includes('kuntacloud')) {
        next(); // Allow access
      } else {
        next('/home/dashboard'); // Redirect to "Not Authorized" page
      }
    },
  }  
  ,
  
  {
    path: '/reset-password',
    name: 'PasswordReset',
    component: PasswordReset,
  },
  { 
    path: '/home', 
    name: 'home', 
    component: Home, 
    children: [
      {
        path: 'dashboard', // Nested route for dashboard
        name: 'dashboard',
        component: Dashboard,
      },
      {
        path: 'profil', // Nested route for dashboard
        name: 'profil',
        component: Profil,
      },
      {
        path: 'settings', // Nested route for dashboard
        name: 'settings',
        component: Settings,
      },
      {
        path: 'domain/registration', // Nested route for dashboard
        name: 'domain/registration',
        component: DomainRegistration,
      },
      {
        path: 'domain/transfer', // Nested route for dashboard
        name: 'domain/transfer',
        component: DomainTransfer,
      },
      {
        path: 'hosting', // Nested route for dashboard
        name: 'hosting',
        component: Hosting,
      },
      {
        path: 'VPS', // Nested route for dashboard
        name: 'VPS',
        component: Vps,
      },
      {
        path: 'Kubernetes', // Nested route for dashboard
        name: 'Kubernetes',
        component: Clusters,
      },
      {
        path: 'Support', // Nested route for dashboard
        name: 'Support',
        component: Support,
        props: route => ({ show_form: route.query.show_form }),
      },
      {
        path: 'Support/ticket/:id',
        name: 'ticket-details',
        component: FluxTicket,
        props: true,
      },
            {
        path: 'orders', // Nested route for dashboard
        name: 'orders',
        component: Orders,
      },
      {
        path: 'sites', // Nested route for dashboard
        name: 'sites',
        component: MesSites,
      },
      {
        path: 'serveurs', // Nested route for dashboard
        name: 'serveurs',
        component: MesServeurs,
      },
      {
        path: 'payment', // Nested route for dashboard
        name: 'payment',
        component: Payment,
      },
      {
        path: 'news', // Nested route for dashboard
        name: 'news',
        component: NewsCarousel,
      },
      {
        path: 'MesSites', // Nested route for dashboard
        name: 'MesSites',
        component: Sites,
      },
      {
        path: 'domains', // Nested route for dashboard
        name: 'domains',
        component: Domains,
      },
      {
        path: 'mesdomains', // Nested route for dashboard
        name: 'mesdomains',
        component: MesDomains,
      },
      {
        path: 'mesclusters', // Nested route for dashboard
        name: 'mesclusters',
        component: MesClusters,
      },
      {
        path: 'mesclusters/nodes/:id',
        name: 'clusterNodes',
        component: Nodes,
        props: true,
      },
    ]
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
