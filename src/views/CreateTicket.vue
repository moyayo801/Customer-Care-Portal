<template>
  <v-container >
    <v-row justify="center">
      <v-col cols="12" md="8">
        <!-- Back Button -->
        <v-btn icon class="back-btn" @click="goBack">
          <v-icon v-if="isRtl" left color="#ffce39">mdi-arrow-right</v-icon>
          <v-icon v-else left color="#ffce39">mdi-arrow-left</v-icon>
          <span :class="{ rtlb: isRtl, 'back-text': !isRtl }">{{ $t('createTicket.back') }}</span>
        </v-btn>

        <v-card class="pa-4 support-ticket-form larger-card">
          <v-form ref="supportTicketForm" class="full-form-container">
            <v-row>
              <!-- Issue Type Dropdown -->
              <v-col cols="12" md="6">
                <p :class="{ rtltitle: isRtl, 'form-title': !isRtl }">{{ $t('createTicket.issueType') }}</p>
                <v-locale-provider v-if="isRtl" rtl>
                        <v-select
                          v-model="form.issueType"
                          :items="issueTypes"
                           item-title="label"
                           item-value="value"
                          :rules="[v => !!v || $t('createTicket.issueTypeRequired')]"
                          :label="form.issueType === null ? $t('createTicket.selectIssueType') : ''"
                          variant="outlined"
                          required
                        ></v-select>
                </v-locale-provider>
                <v-select v-else
                          v-model="form.issueType"
                          :items="issueTypes"
                           item-title="label"
                           item-value="value"
                          :rules="[v => !!v || $t('createTicket.issueTypeRequired')]"
                          :label="form.issueType === null ? $t('createTicket.selectIssueType') : ''"
                          variant="outlined"
                          required
                ></v-select>
                
              </v-col>

              <!-- Service Type Dropdown -->
              <v-col cols="12" md="6">
                <p :class="{ rtltitle: isRtl, 'form-title': !isRtl }">{{ $t('createTicket.serviceType') }}</p>
                <v-locale-provider v-if="isRtl" rtl>
                      <v-select
                        v-model="form.serviceType"
                        :items="this.serviceTypes"
                        item-title="text"
                        item-props="value"
                        :rules="[v => !!v || $t('createTicket.serviceTypeRequired')]"
                        :label="form.serviceType === null ? $t('createTicket.selectServiceType') : ''"
                        variant="outlined"
                        required
                      ></v-select>
                </v-locale-provider>
                <v-select v-else
                  v-model="form.serviceType"
                  :items="this.serviceTypes"
                  item-title="text"
                  item-props="value"
                  :rules="[v => !!v || $t('createTicket.serviceTypeRequired')]"
                  :label="form.serviceType === null ? $t('createTicket.selectServiceType') : ''"
                  variant="outlined"
                  required
                ></v-select>
              </v-col>

              <!-- Title -->
              <v-col cols="12">
                <p :class="{ rtltitle: isRtl, 'form-title': !isRtl }">{{ $t('createTicket.subject') }}</p>
                <v-text-field
                  v-model="form.object"
                  :label="form.object === '' ? $t('createTicket.enterSubject') : ''"
                  :rules="[v => !!v || $t('createTicket.subjectRequired')]"
                  required
                  variant="outlined"
                ></v-text-field>
              </v-col>

              <!-- Body/Description -->
              <v-col cols="12">
                <p :class="{ rtltitle: isRtl, 'form-title': !isRtl }">{{ $t('createTicket.description') }}</p>
                <v-textarea
                  v-model="form.body"
                  :label="form.body === '' ? $t('createTicket.addDescription') : ''"
                  rows="5"
                  :rules="[v => !!v || $t('createTicket.descriptionRequired')]"
                  required
                  variant="outlined"
                ></v-textarea>
              </v-col>

              <!-- File Attachment (Optional) -->
              <v-col cols="12">
                <h4 :class="{ rtltitle: isRtl, 'form-title': !isRtl }">{{ $t('createTicket.attachFile') }}</h4>
                <v-file-input
                  v-model="form.attachment"
                  :label="form.attachment === null ? $t('createTicket.attachFileLabel') : ''"
                  variant="outlined"
                ></v-file-input>
              </v-col>

              <!-- Submit and Cancel Buttons -->
              <v-col cols="12" class="text-right">
                <span :class="{ rtlsbmit: isRtl, 'submit-btn hover-transition': !isRtl }" @click="submitForm" :disabled="!valid">{{ $t('createTicket.submit') }}</span>
                <span :class="{ rtlcancel: isRtl, 'cancel-btn hover-transition ml-2': !isRtl }" @click="cancelForm">
                  {{ $t('createTicket.cancel') }}
                </span>
              </v-col>
            </v-row>
          </v-form>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
  import axiosInstance from '@/plugins/axios';
  export default {
    data() {
      return {
        valid: false,
        form: {
          issueType: null,
          serviceType: null,
          object: "",
          body: "",
          attachment: null,
        },
        issueTypes: [],
        serviceTypes: [],
      };
    },
    watch: {
    '$i18n.locale': 'fetchIssueAndServiceTypes', 
     },
    methods: {  
    cancelForm() {
        this.$emit('form-cancelled');
        this.$refs.supportTicketForm.reset();
    },

    goBack() {
      this.$emit('formback'); 
    },

    async fetchIssueAndServiceTypes() {
      const accessToken = localStorage.getItem('accessToken');
      try {
        const response = await axiosInstance.get("/support/types/",{
                headers: {
                  'Accept-Language': this.$i18n.locale,
                   Authorization: `Bearer ${accessToken}`,
                },
              });
        const data = response.data;        
        this.issueTypes = data.issueTypes;
        this.serviceTypes = data.serviceTypes.map(item => ({
          value: item[0], 
          text: item[1], 
        }));
      } catch (error) {
        console.error("Error fetching types:", error);
      }
    },

    async submitForm() {
      const { valid } = await this.$refs.supportTicketForm.validate()
      if (valid) {
        const formData = new FormData();
        const accessToken = localStorage.getItem('accessToken');
        formData.append("issue_type", this.form.issueType);
        formData.append("service_type", this.form.serviceType);  
        formData.append("object", this.form.object);
        formData.append("body", this.form.body);
        if (this.form.attachment) {
        formData.append("attachment", this.form.attachment);
        }
        try {
          const response = await axiosInstance.post('/support/tickets/', formData, {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'multipart/form-data',
            },
          });

          if (response.status === 201) {
            const message = this.$t('alerts.success');
            this.$emit('form-submitted', message);
          } else {
            console.error("Failed to create ticket", response.data);
          }
          } catch (error) {
            console.error("Error submitting form:", error.response ? error.response.data : error.message);
          }
      }  
    },  
  },

  mounted() {
      this.fetchIssueAndServiceTypes(); 
  },
  computed: {
    isRtl() {
      return this.$i18n.locale === 'ar'; 
    }
  }
};
</script>
  
<style scoped>
  .full-form-container{
    padding:15px;
  }
  
  .form-title {
    font-size: 15px;
    margin-bottom:15px;
  }
  .rtltitle{
    font-size: 15px;
    font-weight: 550;
  }

  
  .submit-btn {
    padding:10px;
    background-color: #ffce39; 
    font-weight: bold;
    color: rgb(0, 0, 0,0.9);
    border-radius: 15px; 
    cursor: pointer;
  }
  
  .cancel-btn {
    color: rgba(255, 0, 0, 0.748);
    font-weight: 600;
    cursor: pointer;  
    margin: 15px;
  }
  .rtlcancel{
    color: rgba(255, 0, 0, 0.748);
    font-weight: 600;
    cursor: pointer;  
    margin: 15px;
    font-size: 18px;
  }
  .rtlsbmit{
    font-size: 18px;
    padding:10px;
    background-color: #ffce39; 
    font-weight: 600;
    color: rgb(0, 0, 0,0.9);
    border-radius: 15px; 
    cursor: pointer;
  }
  .rtlcancel:hover{
    color: #ff7f00;
  }
  .rtlsbmit:hover{
    transition: all 0.3s ease;
    background-color: #ff7f00;
  }
  .submit-btn:hover{
    transition: all 0.3s ease;
    background-color: #ff7f00;
  }
  
  .hover-transition {
    transition: all 0.3s ease;
   
  }
  
  .hover-transition:hover {
    transform: scale(1.05);
    color: #000000; 
  }
  
  .back-btn {
    margin-top: 6%;
    box-shadow: none;
    margin-bottom: 1rem;
    padding:0px 70px;
    border-radius: 10px;
    background-color: transparent;
  }
  
  .back-text {
    margin-left: 0.5rem;
    font-weight: 600;
    font-family: "Lexend", 'Arial',sans-serif;
    color:#ffce39;
    font-size: 15px;
  }
.rtlb{
  margin-left: 0.5rem;
    font-weight: 600;
    color:#ffce39;
    font-size: 20px;
}
  </style>
  