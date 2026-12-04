<script setup>
import { useRoute } from 'vue-router';
import { productos } from '../data/productos.js';

const route = useRoute();
// Buscamos el producto que coincida con el ID que viene en la URL
const producto = productos.find(p => p.id === parseInt(route.params.id));
</script>

<template>
  <div style="padding: 20px;" v-if="producto">
    <h2>{{ producto.nombre }}</h2>
    <p style="font-size: 24px; font-weight: bold;">Precio: ${{ producto.precio }}</p>
    <p>{{ producto.descripcion }}</p>
    <br />
    <RouterLink to="/">← Volver al catálogo</RouterLink>
  </div>
  <div v-else style="padding: 20px;">
    <h2>Producto no encontrado</h2>
    <RouterLink to="/">← Volver al catálogo</RouterLink>
  </div>
</template>