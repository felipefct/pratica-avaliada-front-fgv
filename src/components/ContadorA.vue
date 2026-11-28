<template>
  <div class="card">
    <h3>Componente A (Controles)</h3>
    <p>Valor atual: <strong>{{ store.valor }}</strong></p>
    <button @click="store.incrementar">+1</button>
    <button @click="store.decrementar">-1</button>
    <button @click="store.resetar">Resetar</button>
  </div>
</template>

<script setup>
import { useContadorStore } from '../stores/contadorStore'
const store = useContadorStore()
</script>

<style scoped>
.card { border: 1px solid #ccc; padding: 15px; border-radius: 6px; margin-bottom: 10px; }
button { margin-right: 8px; }
</style>