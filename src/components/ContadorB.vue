<template>
  <div class="card">
    <h3>Componente B (Visualização / Getters)</h3>
    <p>Valor compartilhado: <strong>{{ store.valor }}</strong></p>
    <p>Valor dobrado: <strong>{{ store.valorDobrado }}</strong></p>
    <p>Par ou Ímpar: <strong>{{ store.parOuImpar }}</strong></p>
  </div>
</template>

<script setup>
import { useContadorStore } from '../stores/contadorStore'
const store = useContadorStore()
</script>

<style scoped>
.card { border: 1px solid #42b883; padding: 15px; border-radius: 6px; }
</style>