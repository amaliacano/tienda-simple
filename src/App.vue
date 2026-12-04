<script setup>
import { RouterView } from 'vue-router';
</script>

<template>
  <div style="padding: 20px; font-family: sans-serif;">
    <h1>TiendaSimple</h1>
    <!-- Aquí el Router inyecta el Catálogo o el Detalle sin recargar la página -->
    <RouterView />
  </div>
</template>