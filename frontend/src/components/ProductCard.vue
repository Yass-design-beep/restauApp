<template>
  <div>
    <h3>{{ product.name }}</h3>
    <p>{{ product.price }} FCFA</p>
    <button @click="$emit('add',{product:product, qty:1})">Ajouter</button>
  </div>
</template>
<script>
export default { props:['product'] }
</script>
