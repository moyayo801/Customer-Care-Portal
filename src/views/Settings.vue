<template>
    <div class="account-info">
      <h2>Informations du compte</h2>
      <nav>
        <span>🏠 - Profil - Informations du compte</span>
      </nav>
      <section class="data-section">
        <div class="section-header">
          <i class="icon">📄</i>
          <span>Données personnelles</span>
        </div>
        <p>Les informations fournies ci-dessous figureront sur vos factures</p>
        <ul>
          <li>
            <v-row align="center" justify="space-between" class="hover-effect">
    <v-col cols="auto">
      <span class="label">Nom:</span>
    </v-col>
    <v-col cols="auto">
      <span class="name">Mohamed Abadine</span>
    </v-col>
    <v-col cols="auto" class="icon-col">
      <v-icon>
        mdi-account  <!-- Replace this with the desired icon name -->
      </v-icon>
    </v-col>
  </v-row>

          </li>
          <v-divider></v-divider>
          <li>
            <span>Adresse</span>
            <span class="info">DZ</span>
          </li>
          <li>
            <span>Numéro de téléphone</span>
            <span class="info">+213</span>
          </li>
          <li>
            <span>Entreprise</span>
            <span class="info">-</span>
          </li>
        </ul>
      </section>
      <section class="account-settings">
        <div class="section-header">
          <i class="icon">👤</i>
          <span>Paramètres du compte</span>
        </div>
        <ul>
          <li>
            <span>Email</span>
            <span class="info">amohamed@3t-solutions.dz</span>
          </li>
        </ul>
      </section>
    </div>
  </template>
  
  <script>
  export default {
    name: 'AccountInfo',
  };
  </script>
  
  <style scoped>
  .account-info {
    font-family: Arial, sans-serif;
    padding: 20px;
    background-color: #f7f7fc;
  }
  
  h2 {
    margin-bottom: 10px;
  }
  
  nav {
    margin-bottom: 20px;
    color: #666;
  }
  
  .data-section, .account-settings {
    background-color: white;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
  }
  
  .section-header {
    display: flex;
    align-items: center;
    font-weight: bold;
    margin-bottom: 10px;
  }
  
  .icon {
    margin-right: 10px;
  }
  
  ul {
    list-style: none;
    padding: 0;
  }
  .hover-effect {
  cursor: pointer; /* Change cursor to pointer */
  transition: background-color 0.3s ease; /* Smooth transition */
  padding: 10px; /* Add padding for better hover area */
}

.hover-effect:hover {
  background-color: rgba(0, 0, 0, 0.1); /* Light background on hover */
}




.icon-col {
  margin-left: auto; /* Pushes the icon to the end */
}
  li {
    display: flex;
    justify-content: space-between;
    padding: 10px 0;
    border: none;
  }
  
  li:last-child {
    border-bottom: none;
  }
  
  .info {
    color: #666;
  }
  /* Responsive Styles */
.label,
.name {
  white-space: nowrap; /* Prevent text wrapping */
}

.icon-col {
  margin-left: auto; /* Pushes the icon to the end */
}
/* Media Query for Smaller Screens */
@media (max-width: 600px) {
  .hover-effect {
    flex-direction: column; /* Stack items vertically on small screens */
    align-items: flex-start; /* Align items to the start */
  }
  .name {
    margin: 5px 0; /* Add margin for vertical spacing */
  }
}
  </style>