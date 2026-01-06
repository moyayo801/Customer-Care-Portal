<template>
        <TopbarCart  @changeLanguage="updateLanguage" :language="currentLanguage" :isLoggedIn="isLoggedIn"/>
    <div class="wrapper flex_align_justify">
      <div class="terms_service">
        <!-- Header Section -->
        <div class="tc_item tc_head flex_align_justify">
          <div class="icon flex_align_justify">
            <v-img
                  :width="35"
                  :height="35"
                  class="payment-icon"
                    :src="klogo2"
                ></v-img>
          </div>
          <div class="text">
            <h2>TERMS OF SERVICE</h2>
            <p>Last updated on November 2024</p>
          </div>
        </div>
        
        <!-- Body Section -->
        <div class="tc_item tc_body">
          <ol>
            <li>
              <h3>Terms of use</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur, quidem doloribus cumque vero, culpa voluptates dolorum reprehenderit nihil nisi odit necessitatibus voluptate voluptatibus magni ducimus sed accusamus illo nobis veniam.</p>
            </li>
            <li>
              <h3>Intellectual property rights</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur, quidem doloribus cumque vero, culpa voluptates dolorum reprehenderit nihil nisi odit necessitatibus voluptate voluptatibus magni ducimus sed accusamus illo nobis veniam.</p>
            </li>
            <li>
              <h3>Prohibited activities</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur, quidem doloribus cumque vero, culpa voluptates dolorum reprehenderit nihil nisi odit necessitatibus voluptate voluptatibus magni ducimus sed accusamus illo nobis veniam.</p>
            </li>
            <li>
              <h3>Termination clause</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur, quidem doloribus cumque vero, culpa voluptates dolorum reprehenderit nihil nisi odit necessitatibus voluptate voluptatibus magni ducimus sed accusamus illo nobis veniam.</p>
            </li>
            <li>
              <h3>Governing law</h3>
              <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Tenetur, quidem doloribus cumque vero, culpa voluptates dolorum reprehenderit nihil nisi odit necessitatibus voluptate voluptatibus magni ducimus sed accusamus illo nobis veniam.</p>
            </li>
          </ol>
        </div>
        
        <!-- Footer Section with Buttons -->
        <div class="tc_item tc_foot flex_align">
          <button class="accept_btn" @click="handleAccept">Retour</button>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  import TopbarCart from '../components/TopbarCart.vue';
  import klogo2 from '@/assets/kuntalo.jpeg';
  export default {
    
    name: "Terms",
    data() {
    return {
      klogo2, 
      };
  },
    components: {
    TopbarCart
  },
    methods: {
      handleDecline() {
        // Handle Decline action (e.g., close the modal, redirect user, etc.)
        this.$router.push({ name: 'cart' });
      },
      handleAccept() {
        // Handle Accept action (e.g., proceed to next page, store acceptance, etc.)
        this.$router.go(-1);
      }
    }
  }
  </script>
  
  <style scoped>
  @import url("https://fonts.googleapis.com/css2?family=Open+Sans:wght@400;600&display=swap");
  
  :root {
    --bg-clr: #ffcd39;
    --white: #fff;
    --primary-text-clr: #212121;
    --secondary-text-clr: #8c8c8c;
    --bg-hvr: #5803c7;
  }
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: "Open Sans", sans-serif;
  }
  
  body {
    background: #ffcd39;
    font-size: 12px;
  }
  
  .flex_align_justify {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  
  .flex_align {
    display: flex;
    align-items: center;
  }
  
  .wrapper {
    background: #ebebeb;
    min-height: 100vh;
    margin-top: 40px;
    padding: 0 20px;
    font-family: 'Lexend', sans-serif;
  }
  
  .terms_service {
    width: 600px;
    max-width: 100%;
    height: 850px;
    background: #fff;
    border-radius: 3px;
    box-shadow: 0px 0px 3px rgba(0, 0, 0, 0.15);
    font-family: 'Lexend', sans-serif;
  }
  
  .terms_service .tc_item {
    padding: 20px 40px;
    font-family: 'Lexend', sans-serif;
  }
  
  .terms_service .tc_head {
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.15);
    height: 90px;
    font-family: 'Lexend', sans-serif;
  }
  
  .terms_service .tc_head .icon {
    width: 50px;
    height: 50px;
    margin-right: 20px;
    border-radius: 50%;
    font-size: 18px;
    color: white;
    font-family: 'Lexend', sans-serif;
  }
  
  .terms_service .tc_body {
    height: calc(100% - 170px);
    overflow: auto;
    padding-right: 20px;
  }
  
  .terms_service .tc_body ol li {
    margin-bottom: 15px;
    font-family: 'Lexend', sans-serif;
  }
  
  .terms_service .tc_body ol li h3 {
    margin-bottom: 5px;
    font-size: 1.5rem;
  }
  
  .terms_service .tc_foot {
    box-shadow: 0 -1px 2px rgba(0, 0, 0, 0.15);
    justify-content: space-between;
    height: 80px;
    font-size: 1rem;
  }
  
  .terms_service .tc_foot button {
    width: 100%;
    border: 1px solid #ffcd39;
    padding: 10px 20px;
    border-radius: 3px;
    cursor: pointer;
    transition: all 0.5s ease;
  }
  
  .terms_service .tc_foot button.decline_btn {
    margin-right: 20px;
    background: white;
    color: #ffcd39;
  }
  
  .terms_service .tc_foot button.accept_btn {
    background: #ffcd39;
    color: white;
  }
  
  .terms_service .tc_foot button.decline_btn:hover {
    background: #ffcd39;
    color: white;
  }
  
  .terms_service .tc_foot button.accept_btn:hover {
    background: #daaf2f;
    color: white;
  }
  </style>
  