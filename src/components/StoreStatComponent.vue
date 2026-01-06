<template>
    <v-card class="pa-4 stat_container" :class="{ rtl: isRtl }" rounded="lg" elevation="2" >
        <v-row class="status">
            <slot name="status"></slot>
        </v-row>
        <v-row class="num">
            <div class="nb">
                <slot name="info"></slot>
            </div>
            <slot name="icon"></slot> 
        </v-row>
    </v-card>
</template>
<script>
export default{
  computed: {
    isRtl() {
      return this.$i18n.locale === 'ar';
    }
  }
}
</script>

<style scoped>

.status{
    font-size:15px; 
    font-family: 'Lexend', sans-serif;
    font-weight: 500;
    color: rgb(150, 150, 150); 
}
 .stat_container {
  flex: 1 1 300px;     
  max-width: 350px;         
  min-width: 200px;                       
  height: 120px;
  margin:20px 0px;
}
.stat_container:hover{
  transform: translateY(-5px);
}
.status, .num {
  display: flex;
  justify-content: space-between; 
  align-items: center; 
  padding: 3% 10%;            
}

.nb {
    color: black;
    font-size: 24px;  
    font-weight: bold;
    margin-top: 4px;
}

.nb:hover{
  transform: scale(1.02);
}

@media (max-width: 950px) {
  .stat_container {
    min-width: 180px;     
  }
}

@media (max-width: 600px) {
  .stat_container {
    flex: 1 1 100%;    
  }}
</style>