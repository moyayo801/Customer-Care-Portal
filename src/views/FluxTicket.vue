<template>
  <v-card class="sup-head mb-3">
    <v-card-title class="sup_title">
      {{ $t('fluxticket.supportTickets') }}
    </v-card-title>
    <div class="add">
      <div class="add_new_btn" @click="SwitchToForm">
        <button>
        {{ $t('fluxticket.addTicket') }}
        </button>
      </div>
    </div>
  </v-card>


  <div class="ticket_flux">
    <v-row v-if="this.isloading" justify="center">
      <v-progress-circular indeterminate color="rgb(0,0,0,0.8)"></v-progress-circular>
    </v-row>

    <v-container v-else>

      <!-- Go back and mark as resolved btns  -->
       
      <div class="change_status">
        <v-btn icon class="back-btn" @click="goBackprevious">
          <v-icon v-if="isar" left color="black" size="20">mdi-arrow-right</v-icon>
          <v-icon v-else left color="black" size="20">mdi-arrow-left</v-icon>
          <span :class="{ rtlb: isar ,  'back-text': !isar }">{{ $t('fluxticket.back') }}</span>
        </v-btn>

      </div>

      <!-- Display Support Ticket -->

      <v-card class="mb-5 support-details-card">
        <v-card-title class="support-details-title">
          <div class="support-object">
            {{ this.supportTicket.object.charAt(0).toUpperCase() + this.supportTicket.object.slice(1) }} 
            <span class="pipe"> | </span>
            <span :style="{ color: ticketStatusColor }" class="status-support-details">{{ this.supportTicket.status_display }}</span>
          </div>
          <div>
            <v-btn v-if="supportTicket.status !== 'Résolu'" @click="markAsResolved" class="resolu_btn">
               {{ $t('fluxticket.markResolved') }}
            </v-btn>
          </div>
        </v-card-title>
        <v-card-subtitle>
          <span class="ml-2 date-support-details" style="font-weight: lighter;">
            {{ $t('fluxticket.on') }} {{ this.supportTicket.date }} {{ $t('fluxticket.at') }} {{ this.supportTicket.time.substring(0, 5) }}
          </span>
        </v-card-subtitle>
        <v-card-text>
          <div>
            <div class="type-serv">
              <p class="mini-titles">{{ $t('fluxticket.type') }}   :</p>
              <p >{{ this.supportTicket.issue_type_display }}</p>
            </div>
            <div class="type-serv">
              <p class="mini-titles">{{ $t('fluxticket.service') }}  :</p>
              <p v-if="isar">{{ this.supportTicket.service_type.description_ar }}</p>
              <p v-else-if="isen">{{ this.supportTicket.service_type.description_en }}</p>
              <p v-else>{{ this.supportTicket.service_type.description }}</p>
            </div>
          </div>
          <div class="support-details-body">
            <p class="mini-titles">{{ $t('fluxticket.description') }}</p>
            <p >{{ this.supportTicket.body }}</p>
          </div>
        </v-card-text>
        <v-card v-if="this.supportTicket.attachment" class="attachment-box" @click="downloadAttachment(getFileName(this.supportTicket.attachment))">
          <span>{{ $t('fluxticket.file') }}   : {{ getFileName(this.supportTicket.attachment) }}</span>
        </v-card>
        <v-card-actions class="download-support-details"> 
          <div v-if="supportTicket.status !== 'Résolu'">
          <v-btn  @click="scrollToSection" target="_blank" color="rgba(0, 0, 0, 0.748)">
              <v-icon color="rgba(0, 0, 0, 0.748)" class="mr-2">mdi-reply</v-icon>
              <span>{{ $t('fluxticket.reply') }}</span>
          </v-btn>
          <span class="pipe">|</span>
          </div>
          <div v-if="this.supportTicket.attachment">
          <v-btn @click="downloadAttachment(getFileName(this.supportTicket.attachment))" target="_blank" color="rgba(0, 0, 0, 0.748)">
              <v-icon color="rgba(0, 0, 0, 0.748)" class="mr-2">mdi-download</v-icon> 
              <span>{{ $t('fluxticket.download') }}</span>  
          </v-btn>
          <span class="pipe">|</span>
          </div>
          <v-btn  @click="deleteItem" target="_blank" color="rgba(0, 0, 0, 0.748)">
            <v-icon color="rgba(0, 0, 0, 0.748)" class="mr-2">mdi-delete</v-icon> 
            <span>{{ $t('fluxticket.delete') }}</span>
          </v-btn>
        </v-card-actions>
        
      </v-card>

      <!-- Delete Confirmation Dialog -->
      <v-dialog v-model="deleteDialog" max-width="400">
        <v-card>
          <v-card-title class="headline">{{ $t('fluxticket.confirmDelete') }}</v-card-title>
          <v-card-text>{{ $t('fluxticket.confirmDeleteText') }}</v-card-text>

          <v-card-actions>
            <v-spacer></v-spacer>
            <v-btn color="grey" text @click="deleteDialog = false">{{ $t('fluxticket.no') }}</v-btn>
            <v-btn color="#ff7f00" text @click="deleteSupportTicket">{{ $t('fluxticket.yes') }}</v-btn>
          </v-card-actions>
        </v-card>
      </v-dialog>

      <!-- Display Comments (Answers/Discussions) -->
      <v-list class="comment-group">
        <v-card-title v-if="isar">{{ $t('fluxticket.responses') }}  {{ comments.length }} </v-card-title>
        <v-card-title v-else>{{ comments.length }}  {{ $t('fluxticket.responses') }}</v-card-title>
        <v-list-item-group>
          <v-list-item v-for="(comment, index) in comments" :key="index">
            <v-list-item-content>
              <div class="comment-box">
                <v-list-item-title>{{ comment.user.first_name }} {{ comment.user.last_name }}</v-list-item-title>
                <v-list-item-subtitle>
                  <span style="font-weight: lighter;">
                    {{ $t('fluxticket.on') }} {{ comment.date }} {{ $t('fluxticket.at') }} {{ comment.time.substring(0, 5) }}
                  </span>
                </v-list-item-subtitle>
                <div class="comment-body">{{ comment.message }}</div>
                 <v-card v-if="comment.attachment" class="attachment-box" @click="downloadAttachment(getFileName(comment.attachment))">
                    <span>{{ $t('fluxticket.file') }}: {{ getFileName(comment.attachment) }}</span>
                  </v-card>
                  <v-card-actions class="download-support-details">
                    <div v-if="supportTicket.status !== 'Résolu'">
                      <v-btn  @click="scrollToSection" target="_blank" color="rgba(0, 0, 0, 0.748)">
                          <v-icon color="rgba(0, 0, 0, 0.748)" class="mr-2">mdi-reply</v-icon>
                          <span>{{ $t('fluxticket.reply') }}</span>
                          
                      </v-btn>
                    </div>
                    <span v-if="(supportTicket.status !== 'Résolu')&&(comment.attachment)" class="pipe">|</span>
                    <div  v-if="comment.attachment">
                    <v-btn @click="downloadAttachment(getFileName(comment.attachment))" target="_blank" color="rgba(0, 0, 0, 0.748)">
                      <v-icon color="rgba(0, 0, 0, 0.748)" class="mr-2">mdi-download</v-icon>
                      <span>{{ $t('fluxticket.download') }}</span>
                    </v-btn>
                    </div>
                  </v-card-actions>
              </div>
            </v-list-item-content>
          </v-list-item>
        </v-list-item-group>
      </v-list>

      <!-- Submit Comment Form -->
      <v-card id="target-section" class="pa-4 comment_box_title" v-if="supportTicket.status !== 'Résolu'">
        <h4>{{ $t('fluxticket.addResponse') }}</h4>
        <v-form ref="commentForm">
          <v-row class="comment_box">
            <v-col cols="10">
              <p>{{ $t('fluxticket.response') }} *</p>
              <v-textarea
                v-model="commentform.body"
                variant="outlined"
                :label="$t('fluxticket.addResponse')"
                rows="4"
                :rules="[v => !!v || $t('fluxticket.responseRequired')]"
                required
              ></v-textarea>
            </v-col>
            <v-col cols="10">
              <p>{{ $t('fluxticket.attachFile') }}</p>
              <v-file-input
                variant="outlined"
                v-model="commentform.attachment"
                :label="commentform.attachment === null ? $t('fluxticket.attachFile') : ''"
              ></v-file-input>
            </v-col>
            <v-col cols="10" class="submit_comment_btn">
              <v-btn @click="submitComment" color="#ffce39" class="envoyer_comment_btn">
                {{ $t('fluxticket.send') }}
              </v-btn>
              <span class="ml-2 cancel-btn" @click="resetForm()">
                {{ $t('fluxticket.cancel') }}
              </span>
            </v-col>
          </v-row>
        </v-form>
      </v-card>
      <v-btn icon class="back-btn" @click="goBackprevious">
        <v-icon v-if="isar" left color="black" size="20">mdi-arrow-right</v-icon>
        <v-icon v-else left color="black" size="20">mdi-arrow-left</v-icon>
        <span :class="{ rtlb: isar, 'back-text': !isar }">{{ $t('fluxticket.back') }}</span>
      </v-btn>
    </v-container>
  </div>
</template>

  
<script>
import axiosInstance from '@/plugins/axios';

  export default {
    props: {
      id: {
        type: Number,
        required: true,
      },
    },
    data() {
    return {
      deleteDialog: false,
      commentform:{"body":"",attachment:null},
      isloading:true,
      supportTicket: {
            "id": 0,
            "user": {
                "id": 0,
                "email": "undefined",
                "first_name": "undefined",
                "last_name": "undefined",
                "is_active": true
            },
            "issue_type": "undefined",
            "service_type": {
                "id": 0,
                "name": "undefined",
                "description": "undefined",
                "description_html": "<p>undefined</p>",
                "price": "undefined",
                "duration": null,
                "plan": 0,
                "unit": 0
            },
            "date": "undefined",
            "time": "undefined",
            "status": "undefined",
            "object": "undefined",
            "body": "undefined",
            "attachment": null
        },
      ticketId:this.$route.params.id,
      comment: {"id": 0,
        "ticket":0,
        "user": {
            "id": 0,
            "email": "undefined",
            "first_name": "undefined",
            "last_name": "undefined",
            "is_active": true
        },
        "message": "undefined",
        "date": "undefined",
        "time": "undefined",
        "attachment": null},
      comments: [{"id": 0,
        "ticket":0,
        "user": {
            "id": 0,
            "email": "undefined",
            "first_name": "undefined",
            "last_name": "undefined",
            "is_active": true
        },
        "message": "undefined",
        "date": "undefined",
        "time": "undefined",
        "attachment": null}],   
    };},
    computed:{
      ticketStatusColor() {
      switch (this.supportTicket.status) {
        case 'En attente':
          return '#ffce39';
        case 'En cours de traitement':
          return '#007FFF';
        case 'Résolu':
          return '#01b401c7';
        default:
          return 'black';
      }
    },
    isar() {
      return this.$i18n.locale === 'ar';
    },
    isen() {
      return this.$i18n.locale === 'en';
    },
    },
    mounted(){
      this.fetchSupportTicketbyId() 
      this.fetchComments()
    },
    watch: {
    '$i18n.locale': function() {
      this.fetchSupportTicketbyId();
      this.fetchComments();
    },},
    methods: {
    async fetchSupportTicketbyId() {        
            const accessToken = localStorage.getItem('accessToken');
            try {
              const response = await axiosInstance.get(`support/tickets/${this.ticketId}/`, {
                headers: {
                  'Accept-Language': this.$i18n.locale,
                  Authorization: `Bearer ${accessToken}`,
                },
              });
              this.supportTicket= response.data;              
            } catch (error) {
              console.error("Error fetching support ticket:", error);          
              if (error.response) {
                return { error: error.response.data.error };
              } else {
                return { error: "Network error. Please try again later." };
              }
            }finally{
              this.isloading=false
            }
    }, 
    async deleteSupportTicket() {
          const accessToken = localStorage.getItem('accessToken');
          try {
            await axiosInstance.delete(`/support/tickets/delete/${this.ticketId}/`, {
                headers: {
                  Authorization: `Bearer ${accessToken}`,
                },
              });
            const message = this.$t('alerts.success');
            alert(message);
            this.deleteDialog = false; 
            this.$router.go(-1)
          } catch (error) {
            console.error("Error deleting support ticket:", error);
            const messagerror = this.$t('alerts.error');
            alert(messagerror);
          }
    },
    async markAsResolved() {
    const accessToken = localStorage.getItem('accessToken');
    try {
      const response = await axiosInstance.patch(`support/change_status/${this.ticketId}/`, {
        status: 'Résolu'
      }, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
      this.fetchSupportTicketbyId();
      } catch (error) {
        console.error("Erreur lors de la mise à jour du statut :", error);
     }
    },
    async fetchComments() {
      const accessToken = localStorage.getItem('accessToken');
      try {
          const response = await axiosInstance.get(`support/messages/${this.ticketId}/`, {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
          this.comments = response.data;
      } catch (error) {
          console.error('Error fetching comments:', error);
      }finally{
              this.isloading=false
      }
    },
    async submitComment() {
        const { valid } = await this.$refs.commentForm.validate()
        if (valid) {
        const formData = new FormData();
        const accessToken = localStorage.getItem('accessToken');
        formData.append("message", this.commentform.body);
        if (this.commentform.attachment) {
        formData.append("attachment", this.commentform.attachment);
        }        
        try {
          const response = await axiosInstance.post(`/support/messages/create/${this.ticketId}/`, formData, {
            headers: {
              Authorization: `Bearer ${accessToken}`,
              'Content-Type': 'multipart/form-data',
            },
          });
          if (response.status === 201) {
            const message = this.$t('alerts.success');
            alert(message);
            this.$refs.commentForm.reset();
            this.fetchSupportTicketbyId();
            this.fetchComments();
          } else {
            console.error("Failed to create comment", response.data);
          }
          } catch (error) {
            console.error("Error submitting form:", error.response ? error.response.data : error.message);
          }
        }
    },   
    async downloadAttachment(fileName) {
    const accessToken = localStorage.getItem('accessToken');
    try {
        const response = await axiosInstance.get(`support/attachments/${fileName}/`, {
            responseType: 'blob',
            headers: {
                'Authorization': `Bearer ${accessToken}` 
            }
        });
        const fileType = response.headers['content-type'];
                const blob = new Blob([response.data], { type: fileType });

                // Create a URL for the blob
                this.attachmentUrl = URL.createObjectURL(blob);

                // Check if it's a PDF or PNG
                if (fileType === 'application/pdf' || fileType === 'image/png') {
                    // Open in a new tab
                    window.open(this.attachmentUrl, '_blank');
                } else {
                    // Provide download link
                    const link = document.createElement('a');
                    link.href = this.attachmentUrl;
                    link.download = `attachment.${fileType.split('/')[1]}`; // Use the appropriate extension
                    document.body.appendChild(link);
                    link.click();
                    document.body.removeChild(link);
                }
            } catch (error) {
                console.error("Error fetching attachment:", error);
            }
    },
    deleteItem() {
      this.deleteDialog = true;
    },   
    resetForm() {
      this.$refs.commentForm.reset();
    },
    getFileName(fileUrl) {
      return fileUrl.split('/').pop();
    },
    SwitchToForm(){
        this.$router.push({ name: 'Support', query: { show_form: true } });
    },
    goBackprevious(){
       // this.$router.go(-1)
       this.$router.push({ name: 'Support'});
    },
    scrollToSection() {
      const section = document.getElementById("target-section");
      if (section) {
        section.scrollIntoView({ behavior: "smooth" });
      }
    }
    },
  };
</script>
<style scoped>
.submit_comment_btn{
  display:flex;
  align-items: center;
  justify-content: flex-end;
 
}
.envoyer_comment_btn{
   border-radius: 10px;
   font-weight: bold;
}
.cancel-btn{
  font-weight: bold;
}
.cancel-btn:hover{
  cursor:pointer;
  color: #ff7f00;
}
.comment_box_title h4{
  color: #ff7f00;
  padding:10px;
}
.comment_box{
 align-items: center;
 justify-content: center;
}
.change_status{
  margin-top: 6%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding:0px 5px;
}
.resolu_btn{
  background-color: transparent; 
  border: 1px solid #01b401c7; 
  color: #01b401c7;
  border-radius: 10px;
  white-space: normal;
}
.resolu_btn:hover{
  background-color: rgba(1, 180, 1, 0.1);
}
.support-details-card{
  flex: 1 1 280px;             
  margin: 10px;              
  padding: 20px;
  border-radius: 10px;
  box-shadow: 0 6px 20px 0 rgba(0, 0, 0, 0.19);
  background-color: #f9f9f9;
}
.support-details-title{
  justify-content: space-between;
  padding:5px
}
.support-object{
  font-weight: 550;
  align-items: center;
}
.status-support-details{
font-weight: 500px;
font-size: 18px;
}
.ticket_flux {
  margin: 20px;
}
.pipe{
  color:rgba(0, 0, 0, 0.748);
}
.v-card {
  transition: box-shadow 0.2s;
}

.v-card:hover {
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.v-card-title {
  font-size: 1.3rem;
  font-weight: 600;
  display: flex;
  align-items: center;
}

.v-icon {
  cursor: pointer;
  margin-right: 10px;
  color:rgba(0, 0, 0, 0.748);
}
.v-icon:hover{
  color:rgba(255, 0, 0, 0.748);
}
.v-card-subtitle {
  color: #555;
  font-weight: 300;
  margin:0px;
  padding:0px;
}
.date-support-details{
  margin:0;
  padding:0;
}
.v-card-text {
  margin: 15px 0;
}
.mini-titles{
  font-weight: 600;
  font-size: 13px;
  margin-bottom: 15px;
  padding: 4px;

}
.type-serv{
  display: flex;
  align-items: baseline;
  gap: 5px;
}
.support-details-body{
  font-weight: 300;
  font-size: 13px;
}
.comment-body{
  margin:15px 0px ;
  font-weight: 500;
  font-size: 13px;
  color:rgba(0, 0, 0, 0.863);
}

.rtlb{
  font-weight: 500;
  font-size: 16px;
}
.v-btn {
  margin: 5px;
}

.v-textarea {
  background-color: #f9f9f9;
}

.v-list-item-title {
  font-weight: 600;
}

.v-list-item-subtitle {
  
  color: rgba(0, 0, 0,0.7);
}

.v-btn.primary {
  background-color: #3f51b5;
  color: white;
}

.v-btn.primary:hover {
  background-color: #303f9f;
}

.v-btn.red {
  background-color: #f44336;
  color: white;
}

.v-btn.red:hover {
  background-color: #d32f2f;
}

.v-row {
  margin: 0;
}

.download-support-details{
  display: flex;
  justify-content: flex-end
}
.attachment-box {
  margin: 15px;
  padding: 15px;
  border: 1px solid #e0e0e0;
  background-color: #f5f5f5;
  border-radius: 10px;
  max-height: 150px;
}
.attachment-box span{
  font-weight: 500;
  font-size: 13px;
}
.v-img {
  margin: 15px;
  max-height: 400px;
  max-width: 600px;
}
.comment-group{
  margin-bottom: 15px;
  background-color: rgba(0, 0, 0, 0);
}
.comment-box{
  border-bottom: 1px solid #e0e0e0;
  background-color: #f5f5f5;
  padding:15px;
  color:#ff7f00;
  gap:5px;

}
.back-btn {
    box-shadow: none;
    margin-bottom: 0.5rem;
    margin-top: 0.5rem;
    text-align: center;
    padding:0px 70px;
    border-radius: 10px;
    background-color:rgba(0, 0, 0, 0.05) ;
  }
  
  .back-text {
    font-weight: 450;
    font-family: "Lexend", 'Arial',sans-serif;
    font-size: 13px;
  }
@media (max-width: 950px) {
  .support-details-title{
  display:block;
  justify-content: center;
}
.envoyer_comment_btn{ 
  width:50%;
}
.change_status{
  display:block;
  justify-content:flex-start
}
}
  </style>