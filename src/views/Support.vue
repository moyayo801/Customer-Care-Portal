<template>

  <v-card class="sup-head mb-3">
    <v-card-title class="sup_title">
      {{ $t('supportTickets.title') }}
    </v-card-title>
    <div class="add">
      <div class="add_new_btn" @click="toggleForm" v-if="show_his">
        <button>
          {{ $t('supportTickets.addButton') }}
        </button>
      </div>
    </div>
  </v-card>
  
  <div v-if="show_his">
    <SupportHistory></SupportHistory>
  </div>
   
  <div v-else>
    <CreateTicket @form-submitted="handleFormSubmission"
      @form-cancelled="handleFormCancel" @formback="handleFormCancel"></CreateTicket>
  </div>
    <!-- Notification -->
  <v-snackbar v-model="showNotification" timeout="3000">
    {{ notificationMessage }}
  </v-snackbar>
</template>

<script>
import SupportHistory from '@/views/SupportHistory.vue';
import CreateTicket from './CreateTicket.vue';

export default {

      components: { SupportHistory,CreateTicket},
      data() {

        return {

          show_his:true,
          notificationMessage: '',
          showNotification: false
          
        };
      },
      computed: {
        showForm() {
          // Access the show_form query parameter from the route
          return this.$route.query.show_form === 'true'; // This will be a string, so compare with 'true'
        },
      },
      created() {
        if (this.showForm) {
          this.toggleForm();
        }
      },
      methods: {
        toggleForm() {
          this.show_his = false;
        },
        handleFormSubmission(message) {
          // Hide the form
          this.show_his = true;
          // Show the notification with the message passed from the child
          this.notificationMessage = message;
          this.showNotification = true;
        },
        handleFormCancel() {
          // Hide the form when cancelled
          this.show_his = true;
        }
      }
};
</script>

<style>


.sup-head {
  display: flex;
  flex-wrap: wrap;    
  justify-content: space-between; 
  align-items: center; 
  gap: 16px;               
  margin-left: 43px;
  margin-right: 43px;      
  padding:10px; 
}

/* Button styling */
.add_new_btn button {
  padding: 5px 15px; 
  font-size: 18px; 
  font-weight: bold;
  text-align: center; 
  border: none;
  background-color: #ffce39; 
  color: rgb(0, 0, 0,0.9);
  border-radius: 20px; 
  cursor: pointer;
  height: 40px; 
  margin: 5px;
}

.add_new_btn button:hover {
  background-color: #ffce3978; 
  transform: scale(1.02);
}

.sup_title{
    font-weight: 600;
    font-family: "Lexend", sans-serif;
    font-size: 25px;
    margin: 0; 
}


@media (max-width: 950px) {
  .sup.head {
  display: block;
  justify-content: space-evenly; 
  align-items: center; 
  padding-right: 10px; 
  margin-right: 43px;
}
.sup_title h2{

  margin-bottom: 20px;
}}

</style>
