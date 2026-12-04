<script setup>
import { ref, onMounted } from 'vue';
import ProductoCard from '../components/ProductoCard.vue';

const productos = ref([]);
const cargando = ref(true);
const error = ref(null);

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/productos';

onMounted(async () => {
  try {
    const respuesta = await fetch(API_URL);
    if (!respuesta.ok) {
      throw new Error('No se pudieron cargar los productos');
    }
    productos.value = await respuesta.json();
  } catch (err) {
    error.value = err.message;
  } finally {
    cargando.value = false;
  }
});
</script>

<template>
  <div>
    <h2>Catálogo de Productos</h2>

    <p v-if="cargando">Cargando productos...</p>
    <p v-else-if="error">Error: {{ error }}</p>

    <div v-else style="display: flex; flex-wrap: wrap;">
      <ProductoCard v-for="prod in productos" :key="prod.id" :producto="prod" />
    </div>
  </div>
</template>