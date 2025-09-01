<template>
  <div>
    <h2>Menu</h2>
    <ProductCard v-for="p in products" :key="p.id" :product="p" @add="$emit('add',$event)" />
  </div>
</template>
<script>
import axios from 'axios'
import ProductCard from './ProductCard.vue'
export default {
  components:{ProductCard},
  data(){ return { products: [] } },
  mounted(){ axios.get('/products').then(r=>this.products=r.data) }
}
</script>
