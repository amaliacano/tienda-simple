<script setup>
import { RouterLink } from 'vue-router';

// Recibe los datos de un producto individual desde el componente padre
defineProps({
  producto: Object
});
</script>

<template>
  <div style="border: 1px solid #ccc; padding: 16px; margin: 8px; border-radius: 8px; width: 220px;">
    <h3>{{ producto.nombre }}</h3>
    <p>Precio: ${{ producto.precio }}</p>
    <!-- RouterLink permite cambiar de vista sin recargar la página completa (requisito de SPA) -->
    <RouterLink :to="`/producto/${producto.id}`">Ver detalle</RouterLink>
  </div>
</template>