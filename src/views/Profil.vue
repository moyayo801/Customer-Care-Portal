<template>
  <v-card class="container rounded mt-5 mb-5">
    <v-card-title>{{ $t('profil.accountInfo') }}</v-card-title>
  </v-card>

  <v-card elevation="3" class="container rounded mt-5 mb-5">
      <v-container  class="container rounded mt-5 mb-5">
    <v-row>
      <v-col cols="12" md="5" class="border-right">
        <div class="d-flex flex-column align-items-center text-center p-3 py-5">
          <v-icon class="rounded-circle" style="width: 50%;" size="200">mdi-card-account-details-outline</v-icon>
          <span class="name font-weight-bold">{{ firstName }} {{ lastName }}</span>
          <span class="text-black-50">{{ email }}</span>
          <span class="text-black-50">{{ phone_number }}</span>
        </div>
      </v-col>
      <v-col cols="12" md="6" class="border-right">
        <div class="p-3 py-5">
          <h4 class="text-center">
            {{ $t('profil.profileSettings') }}
          </h4>
          <div class="d-flex justify-content-between align-items-center mb-3 profile-btns">
            <v-btn @click="toggleEdit" class="button-18 text-none text-left">
               <v-icon small>mdi-pencil</v-icon>{{ isEditing ? $t('profil.cancelEdit') : $t('profil.editProfile') }}
            </v-btn>
            <v-btn @click="showContacts" class="button-18 text-none text-left">
              <v-icon small>mdi-account-box-outline</v-icon>{{ $t('profil.contacts') }}
            </v-btn>
            <v-btn v-if="!customerInfo" @click="openAddInfoDialog" class="button-18 text-none text-left">
              <v-icon small>mdi-plus-circle</v-icon> {{ $t('profil.addInfo') }}
            </v-btn>
          </div>

          <!-- Profile Form Fields -->
          <v-row class="mt-2">
            <v-col cols="12" md="6">
              <label class="labels">{{ $t('profil.firstName') }}</label>
              <v-text-field
                v-model="form.firstName"
                :placeholder="firstName || $t('profil.firstName')"
                :readonly="!isEditing"
                variant="solo"
              />
            </v-col>
            <v-col cols="12" md="6">
              <label class="labels">{{ $t('profil.lastName') }}</label>
              <v-text-field
                v-model="form.surname"
                :placeholder="lastName || $t('profil.lastName')"
                :readonly="!isEditing"
                outlined
                variant="solo"
                
              />
            </v-col>
          </v-row>
          <v-row class="mt-3">
            <v-col cols="12">
              <label class="labels">{{ $t('profil.email') }}</label>
              <v-text-field
                v-model="form.email"
                :placeholder="email || $t('profil.email')"
                :readonly="!isEditing"
                outlined
                variant="solo"
                append-inner-icon="mdi-email-outline"
              />
            </v-col>
          </v-row>
          <!-- phone number  -->
          <v-row class="mt-3">
            <v-col cols="12">
              <label class="labels">{{ $t('register.phone') }}</label>
              <v-text-field
                v-model="form.phone"
                :placeholder="phone_number|| $t('register.phone')"
                :readonly="!isEditing"
                outlined
                variant="solo"
                append-inner-icon="mdi-email-outline"
              />
            </v-col>
          </v-row>
          <!-- ------ -->
          <v-locale-provider v-if="isRtl" rtl>
          <!-- Additional Information Section -->
          <div class="additional-info mt-5" v-if="customerInfo">
            <h5>{{ $t('profil.additionalInfo') }}</h5>
            <v-row>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.company') }}</label>
                <v-text-field
                  :value="customerInfo.is_company ? 'Oui' : 'Non'"
                  readonly
                  outlined
                />
              </v-col>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.address') }}</label>
                <v-text-field :value="customerInfo.address" readonly outlined />
              </v-col>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.city') }}</label>
                <v-text-field :value="customerInfo.city" readonly outlined />
              </v-col>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.wilaya') }}</label>
                <v-text-field :value="customerInfo.wilaya" readonly outlined />
              </v-col>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.rcNumber') }}</label>
                <v-text-field :value="customerInfo.rc_number" readonly outlined />
              </v-col>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.nifNumber') }}</label>
                <v-text-field :value="customerInfo.nif_number" readonly outlined />
              </v-col>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.nisNumber') }}</label>
                <v-text-field :value="customerInfo.nis_number" readonly outlined />
              </v-col>
              <v-col cols="12">
                <label class="labels">{{ $t('profil.description') }}</label>
                <v-textarea :value="customerInfo.description" readonly outlined />
              </v-col>
            </v-row>
          </div>

          <!-- Save Button -->
          <div class="mt-5 text-center">
            <v-btn @click="openPasswordDialog" class="button-28" :readonly="!isEditing">
              {{ $t('profil.saveProfile') }}
            </v-btn>
          </div>

            
            <!-- Password Confirmation Dialog -->
            <v-dialog v-model="dialog" persistent max-width="400px">
              <v-card>
                <v-card-title>{{ $t('profil.passwordConfirmation') }}</v-card-title>
                <v-card-text>
                  <v-text-field
                    v-model="password"
                    :label="$t('profil.enterPasswordToConfirm')"
                    type="password"
                    required
                    :error-messages="errorMessages"
                  />
                  <!-- Display the error message if present -->
                  <v-alert v-if="successMessage" type="success" dense>{{ successMessage }}</v-alert>
                  <!-- Display the error message if present -->
                  <v-alert v-if="errorMessage" type="error" dense>{{ errorMessage }}</v-alert>
                </v-card-text>
                <v-card-actions>
                  <v-spacer></v-spacer>
                  <v-btn color="blue darken-1" text @click="dialog = false">{{ $t('profil.cancel') }}</v-btn>
                  <v-btn color="blue darken-1" text @click="confirmPassword">{{ $t('profil.confirm') }}</v-btn>
                </v-card-actions>
              </v-card>
            </v-dialog>
                           
            <!-- Add Additional Information Dialog -->
            <v-dialog v-model="addInfoDialog" max-width="500">
              <v-card>
                <v-card-title>{{ $t('profil.addAdditionalInfo') }}</v-card-title>
                <v-card-text>
                  <v-form ref="form">
                    <v-row>
                      <v-col cols="12" md="12">
                        <v-text-field 
                          v-model="additionalInfo.fullname" 
                          :label="$t('profil.fullname')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="additionalInfo.address" 
                          :label="$t('profil.address')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="additionalInfo.city" 
                          :label="$t('profil.city')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="additionalInfo.wilaya" 
                          :label="$t('profil.wilaya')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="additionalInfo.rc_number" 
                          :label="$t('profil.rcNumber')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="additionalInfo.nif_number" 
                          :label="$t('profil.nifNumber')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="additionalInfo.nis_number" 
                          :label="$t('profil.nisNumber')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                    </v-row>
                    <v-textarea 
                      v-model="additionalInfo.description" 
                      :label="$t('profil.description')" 
                      :rules="[(value) => !!value || $t('profil.requiredField')]"
                      required 
                    />
                  </v-form>
                </v-card-text>
                <v-card-actions>
                  <v-btn @click="addInfoDialog = false">{{ $t('profil.cancel') }}</v-btn>
                  <v-btn color="primary" @click="validateAndSave">{{ $t('profil.saveProfile') }}</v-btn>
                </v-card-actions>
              </v-card>
            </v-dialog>

          </v-locale-provider>
          <v-locale-provider v-else ltr>
          <!-- Additional Information Section -->
          <div class="additional-info mt-5" v-if="customerInfo">
            <h5>{{ $t('profil.additionalInfo') }}</h5>
            <v-row>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.company') }}</label>
                <v-text-field
                  :value="customerInfo.is_company ? 'Oui' : 'Non'"
                  readonly
                  outlined
                />
              </v-col>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.address') }}</label>
                <v-text-field :value="customerInfo.address" readonly outlined />
              </v-col>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.city') }}</label>
                <v-text-field :value="customerInfo.city" readonly outlined />
              </v-col>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.wilaya') }}</label>
                <v-text-field :value="customerInfo.wilaya" readonly outlined />
              </v-col>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.rcNumber') }}</label>
                <v-text-field :value="customerInfo.rc_number" readonly outlined />
              </v-col>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.nifNumber') }}</label>
                <v-text-field :value="customerInfo.nif_number" readonly outlined />
              </v-col>
              <v-col cols="12" md="6">
                <label class="labels">{{ $t('profil.nisNumber') }}</label>
                <v-text-field :value="customerInfo.nis_number" readonly outlined />
              </v-col>
              <v-col cols="12">
                <label class="labels">{{ $t('profil.description') }}</label>
                <v-textarea :value="customerInfo.description" readonly outlined />
              </v-col>
            </v-row>
          </div>

          <!-- Save Button -->
          <div class="mt-5 text-center">
            <v-btn @click="openPasswordDialog" class="button-28" :readonly="!isEditing">
              {{ $t('profil.saveProfile') }}
            </v-btn>
          </div>

            
            <!-- Password Confirmation Dialog -->
            <v-dialog v-model="dialog" persistent max-width="400px">
              <v-card>
                <v-card-title>{{ $t('profil.passwordConfirmation') }}</v-card-title>
                <v-card-text>
                  <v-text-field
                    v-model="password"
                    :label="$t('profil.enterPasswordToConfirm')"
                    type="password"
                    required
                    :error-messages="errorMessages"
                  />
                  <!-- Display the error message if present -->
                  <v-alert v-if="successMessage" type="success" dense>{{ successMessage }}</v-alert>
                  <!-- Display the error message if present -->
                  <v-alert v-if="errorMessage" type="error" dense>{{ errorMessage }}</v-alert>
                </v-card-text>
                <v-card-actions>
                  <v-spacer></v-spacer>
                  <v-btn color="blue darken-1" text @click="dialog = false">{{ $t('profil.cancel') }}</v-btn>
                  <v-btn color="blue darken-1" text @click="confirmPassword">{{ $t('profil.confirm') }}</v-btn>
                </v-card-actions>
              </v-card>
            </v-dialog>
                           
            <!-- Add Additional Information Dialog -->
            <v-dialog v-model="addInfoDialog" max-width="500">
              <v-card>
                <v-card-title>{{ $t('profil.addAdditionalInfo') }}</v-card-title>
                <v-card-text>
                  <v-form ref="form">
                    <v-row>
                      <v-col cols="12" md="12">
                        <v-text-field 
                          v-model="additionalInfo.fullname" 
                          :label="$t('profil.fullname')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="additionalInfo.address" 
                          :label="$t('profil.address')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="additionalInfo.city" 
                          :label="$t('profil.city')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="additionalInfo.wilaya" 
                          :label="$t('profil.wilaya')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="additionalInfo.rc_number" 
                          :label="$t('profil.rcNumber')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="additionalInfo.nif_number" 
                          :label="$t('profil.nifNumber')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                      <v-col cols="12" md="6">
                        <v-text-field 
                          v-model="additionalInfo.nis_number" 
                          :label="$t('profil.nisNumber')" 
                          :rules="[(value) => !!value || $t('profil.requiredField')]"
                          required 
                        />
                      </v-col>
                    </v-row>
                    <v-textarea 
                      v-model="additionalInfo.description" 
                      :label="$t('profil.description')" 
                      :rules="[(value) => !!value || $t('profil.requiredField')]"
                      required 
                    />
                  </v-form>
                </v-card-text>
                <v-card-actions>
                  <v-btn @click="addInfoDialog = false">{{ $t('profil.cancel') }}</v-btn>
                  <v-btn color="primary" @click="validateAndSave">{{ $t('profil.saveProfile') }}</v-btn>
                </v-card-actions>
              </v-card>
            </v-dialog>

          </v-locale-provider>
        </div>
      </v-col>
    </v-row>
  </v-container>
  </v-card>


  <!-- Contacts Dialog -->
  <v-locale-provider v-if="isRtl" rtl>
    <v-dialog v-model="contactDialog" max-width="500">
      <v-card>
        <v-card-title>{{ $t('profil.contacts') }}</v-card-title>
        <v-card-text>
          <v-list>
            <v-list-item  v-for="contact in contacts" :key="contact.id" color="primary"
          rounded="shaped">
            
              <v-list-item-title>{{ contact.firstname }} {{ contact.lastname }}</v-list-item-title>
              <template v-slot:append>
            
            <!-- Delete Button -->
              <v-icon small @click="deleteContact(contact.id)" color="red">mdi-delete</v-icon>
              </template>
            

          </v-list-item>
          </v-list>
        </v-card-text>
        <v-card-actions>
          <v-btn text @click="contactDialog = false">{{ $t('profil.close') }}</v-btn>
          <v-btn text @click="openAddContactDialog">{{ $t('profil.addNewContact') }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Add Contact Dialog -->
    <v-dialog v-model="addContactDialog" max-width="500">
      <v-card>
        <v-card-title>{{ $t('profil.addContact') }}</v-card-title>
        <v-card-text>
          <v-form ref="addContactForm" v-model="valid">
            <v-text-field
              v-model="newContact.firstname"
              :rules="[(v) => !!v || $t('profil.firstNameRequired')]"
              :label="$t('profil.firstName')"
              required
            />
            <v-text-field
              v-model="newContact.lastname"
              :rules="[(v) => !!v || $t('profil.lastNameRequired')]"
              :label="$t('profil.lastName')"
              required
            />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-btn text @click="addContact">{{ $t('profil.addContact') }}</v-btn>
          <v-btn text @click="addContactDialog = false">{{ $t('profil.cancel') }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-locale-provider>
  <v-locale-provider v-else ltr>
    <v-dialog v-model="contactDialog" max-width="500">
      <v-card>
        <v-card-title>{{ $t('profil.contacts') }}</v-card-title>
        <v-card-text>
          <v-list>
            <v-list-item  v-for="contact in contacts" :key="contact.id" color="primary"
          rounded="shaped">
            
              <v-list-item-title>{{ contact.firstname }} {{ contact.lastname }}</v-list-item-title>
              <template v-slot:append>
            
            <!-- Delete Button -->
              <v-icon small @click="deleteContact(contact.id)" color="red">mdi-delete</v-icon>
              </template>
            

          </v-list-item>
          </v-list>
        </v-card-text>
        <v-card-actions>
          <v-btn text @click="contactDialog = false">{{ $t('profil.close') }}</v-btn>
          <v-btn text @click="openAddContactDialog">{{ $t('profil.addNewContact') }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Add Contact Dialog -->
    <v-dialog v-model="addContactDialog" max-width="500">
      <v-card>
        <v-card-title>{{ $t('profil.addContact') }}</v-card-title>
        <v-card-text>
          <v-form ref="addContactForm" v-model="valid">
            <v-text-field
              v-model="newContact.firstname"
              :rules="[(v) => !!v || $t('profil.firstNameRequired')]"
              :label="$t('profil.firstName')"
              required
            />
            <v-text-field
              v-model="newContact.lastname"
              :rules="[(v) => !!v || $t('profil.lastNameRequired')]"
              :label="$t('profil.lastName')"
              required
            />
          </v-form>
        </v-card-text>
        <v-card-actions>
          <v-btn text @click="addContact">{{ $t('profil.addContact') }}</v-btn>
          <v-btn text @click="addContactDialog = false">{{ $t('profil.cancel') }}</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-locale-provider>
</template>

<script>
import axiosInstance from '../plugins/axios';
import { mapState, mapMutations } from "vuex";
import { toast } from 'vue3-toastify';
import 'vue3-toastify/dist/index.css';

export default {
  data() {
    return {
      valid: false,
      form: {
        firstName: this.firstName || "",
        surname: this.lastName || "",
        email: this.email || "",
        phone:this.phone_number || "",
      },
      isEditing: false,
      dialog: false,
      password: "",
      errorMessage: "",
      successMessage: "",
      customerInfo: null, 
      contactDialog: false,
      addContactDialog:false,
      contacts: [],
      newContact: {
        firstname: '',
        lastname: '',
      },
      editContactDialog: false,
      currentContact: {
        id: null,
        firstname: '',
        lastname: '',
      },
      addInfoDialog: false,
      additionalInfo: {
        fullname: '',
        address: '',
        city: '',
        wilaya: '',
        rc_number: '',
        nif_number: '',
        nis_number: '',
        description: '',
      },
    };
  },
  computed: {
    ...mapState('user', ['firstName', 'lastName', 'email','phone_number']),
    isRtl() {
      return this.$i18n.locale === 'ar'; 
    }
  },
  created() {
    this.fetchCustomerInfo();
  },
  methods: {
    ...mapMutations('tokens', ['setTokens']),
    ...mapMutations('user', ['setUserInfo']),
    toggleEdit() {
      this.isEditing = !this.isEditing;
      if (this.isEditing) {
        this.form = {
          firstName: this.firstName,
          surname: this.lastName,
          email: this.email,
          phone:this.phone_number,
        };
      }else{
        this.form = {
          firstName: "",
          surname: "",
          email: "",
          phone:"",
        };
      }
      },
    openPasswordDialog() {
      if (this.isEditing) {
        this.dialog = true;
      }
    },
    openAddInfoDialog() {
      this.addInfoDialog = true;
    },
    async validateAndSave() {
      const { valid } = await this.$refs.form.validate();

      if (valid) {
        this.saveAdditionalInfo();
      }
      

    },
    async saveAdditionalInfo() {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const response = await axiosInstance.post('/orders/customer/create/', this.additionalInfo, {
          headers: { Authorization: `Bearer ${accessToken}` },
        });
        if (response.status === 201) {
            toast.success(`Your informations has been updated!`, {
              autoClose: 3000
            });
        this.customerInfo = response.data;
        this.addInfoDialog = false;
            }

      } catch (error) {
        console.error("Error saving additional information:", error);
      }
    },
    async confirmPassword() {
        this.errorMessage = "";
        this.successMessage = "";
        try {
          const refreshToken = localStorage.getItem('refreshToken');
          const accessToken = localStorage.getItem('accessToken');
          // Check if tokens are present
          if (!refreshToken || !accessToken) {
            this.clearTokens(); 
            this.clearUserInfo();
            this.clearCart();
            this.$router.push({ name: 'login' });
            this.errorMessage = "Authentication tokens are missing.";
            return;

          }
          // Prepare the payload
          const payload = {
            first_name: this.form.firstName || this.firstName,
            last_name: this.form.surname || this.lastName,
            email: this.form.email || this.email,
            phone_number:this.form.phone || this.phone_number,
            password: this.password,
          };
          // Make the API request
          const response = await axiosInstance.put(
            '/accounts/profile/update/',
            payload,
            {
              headers: {
                Authorization: `Bearer ${accessToken}`,
              },
            }
          );
          // Handle success
          if (response.status === 200) {
            this.successMessage = "Profile updated successfully!";
            this.setUserInfo({
              firstName: this.form.firstName || this.firstName,
              lastName: this.form.surname || this.lastName,
              email: this.form.email || this.email,
              phone_number:this.form.phone || this.phone_number,
            });
            this.isEditing = false;
            this.password = "";
            this.dialog = false;
          } else {
            this.errorMessage = "Failed to update profile. Please try again.";
          }
        } catch (error) {
          // Handle error responses
          this.errorMessage = error.response?.data?.message ||
            "An unexpected error occurred. Please try again.";
        }
        }   ,
    async fetchCustomerInfo() {
      try {
        const accessToken = localStorage.getItem('accessToken');
        const response = await axiosInstance.get('/orders/customer/', {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        });
        this.customerInfo = response.data;
               
      } catch (error) {
        console.error("Error fetching customer information:", error);
      }
    },
    async showContacts() {
      try {
        const response = await axiosInstance.get('/orders/customer/container/', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
          },
        });
        this.contacts = response.data;
        this.contactDialog = true;
      } catch (error) {
        console.error("Error fetching contacts:", error);
      }
    },
    openAddContactDialog() {
      this.contactDialog = false;
      this.addContactDialog = true;
    },

    async addContact() {
      const { valid } = await this.$refs.addContactForm.validate()
      if (valid) {
      try {
        const response = await axiosInstance.post('/orders/contact/add', this.newContact, {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('accessToken')}`,
          },
        });
        this.contacts.push(response.data); // Add the new contact to the contacts list
        this.addContactDialog = false;     // Close the add contact dialog
        this.newContact = { firstname: '', lastname: '' }; // Reset form fields
      } catch (error) {
        console.error("Error adding contact:", error);
      }
     }
  },
  openEditContactDialog(contact) {
      this.currentContact = { ...contact }; // Copy the contact data
      this.editContactDialog = true;
    },
    async updateContact() {
      try {
        const response = await axiosInstance.put(
          `/orders/contact/${this.currentContact.id}/update`, 
          this.currentContact, 
          {
            headers: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` },
          }
        );
        
        // Update contact in the list
        const index = this.contacts.findIndex(c => c.id === this.currentContact.id);
        if (index !== -1) {
          this.contacts.splice(index, 1, response.data); // Replace with updated contact data
        }
        
        this.editContactDialog = false;
      } catch (error) {
        console.error("Error updating contact:", error);
      }
    },
    async deleteContact(contactId) {
      try {
      const response =  await axiosInstance.delete(`/orders/contact/remove/${contactId}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem('accessToken')}` },
        });
        if (response.status === 200) {
            toast.success(`Contact has been deleted!`, {
              autoClose: 3000
            });
this.contacts = this.contacts.filter(contact => contact.id !== contactId);
            }
        
      } catch (error) {
        console.error("Error deleting contact:", error);
      }
    },
  },
};
</script>





<style scoped>
.custom-placeholer-color input::placeholder {
  color: red!important;
  opacity: 1;
}
.name{
  color: #ffcd39;
}
.v-card-title{
  font-weight: 600;
  font-size: 25px;
  font-family: 'Lexend', sans-serif;
}
h4{
  margin-bottom: 40px;
}
.custom-text-field.v-input.v-input--is-readonly {
  opacity: 1 !important; /* Remove default opacity */
  background-color: #f0f0f0 !important; /* Light gray background */
  color: #333 !important; /* Text color */
  pointer-events: none; /* Prevent interaction */
  border-color: #ddd !important; /* Light border */
}
h5{
  color: #ffcd39;
  margin-bottom: 40px;
}
body {
  background: rgb(99, 39, 120);
}
.container{
  font-family: 'Lexend', sans-serif;
}

.form-control:focus {
  box-shadow: none;
  border-color: #ba68c8;
}

.profile-button {
  background: rgb(214, 200, 5);
  box-shadow: none;
  border: none;
}

.profile-button:hover {
  background: #682773;
}

.profile-button:focus {
  background: #682773;
  box-shadow: none;
}

.yellow-button {
  background-color: rgb(255, 239, 15);
  color: black;
  box-shadow: none; /* Remove any box-shadow */
}

.yellow-button:hover {
  background-color: #e6e600; /* Darken slightly on hover */
}


.profile-button:active {
  background: rgb(214, 200, 5);
  box-shadow: none;
}

.back:hover {
  color: #682773;
  cursor: pointer;
}

.v-text-field::placeholder {
  color: #ff9900; /* Example: Orange */
  opacity: 1;
}
.labels {
  font-size: 11px;
  color: #1A1A1A;
}

.add-experience:hover {
  background: #ba68c8;
  color: #fff;
  cursor: pointer;
  border: solid 1px #ba68c8;
}
.edit-icon {
  margin-left: 10px;
  cursor: pointer;
  color: black;
  font-size: 23px;
}

.edit-icon:hover {
  color: rgb(255, 239, 15);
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

.v-text-field{
  color: #1A1A1A;
  font-weight: bold;
}
.button-28:disabled {
  pointer-events: none;
  background-color: #22211f;
  color: #ffcd39;

}
.custom-placeholder ::placeholder {
  color: #ff9900; /* Example: Orange */
  opacity: 1; /* Ensure the placeholder is fully visible */
}
.button-28:hover {
  color: #fff;
  background-color: #ffcd39;
  box-shadow: rgba(0, 0, 0, 0.25) 0 8px 15px;
  transform: translateY(-2px);
}
.profile-btns{
  gap: 8px;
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
  max-width: 40%;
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
</style>
