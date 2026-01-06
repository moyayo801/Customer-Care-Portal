<template>
    <v-card class="pa-4 custom-card" :class="{ rtl: isRtl }" rounded="lg" elevation="2" >
      <v-row no-gutters align="center" class="card-content">
        <!-- Content on the left -->
        <v-col>
          <div class="d-flex flex-column">
            <span class="title">{{ title }}</span>
            <span class="value">{{ value }}</span>
          </div>
        </v-col>
        <!-- Icon on the right -->
        <v-col cols="auto">
          <v-avatar size="40" color="#f5f5f540" class="custom-avatar">
            <v-icon class="custom-icon">{{ icon }}</v-icon>
          </v-avatar>
        </v-col>
      </v-row>
    </v-card>
  </template>
  
  <script>
  export default {
    name: 'CardComponent',
    props: {
      title: {
        type: String,
        required: true
      },
      value: {
        type: String,
        required: true
      },
      icon: {
        type: String,
        required: true
      },
      altText: {
        type: String,
        required: true
      }
    },
    computed: {
    isRtl() {
      return this.$i18n.locale === 'ar'; // Check if the current locale is Arabic
    }
  }
  };
  </script>
  
  <style scoped>
  .custom-card {
    transition: transform 0.3s;
    width: 100%;
    max-width: 350px;
    height: 120px;
  }
  
  .card-content {
    height: 100%; 
    padding:3% 5%;
  }
  
  .custom-card:hover {
    transform: scale(1.02);
  }
  
  .title {
    font-size:15px; 
    font-family: 'Lexend', sans-serif;
    font-weight: 500;
    color: rgb(150, 150, 150); 
    margin: 6px 0px; 
  }
  
  .value {
    font-size: 24px; 
    color: black;
    font-weight: bold;
    margin-top: 4px;
  }
  
  .custom-avatar {
    margin-right: 5px;
  }
  .custom-icon{
    color: #ffcd39;
  }
  
  @media (max-width: 600px) {
    .title {
      font-size: 11px; 
    }
    
    .value {
      font-size: 20px;
    }
  }
  </style>
  