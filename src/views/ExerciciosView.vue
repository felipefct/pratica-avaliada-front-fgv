<template>
  <div>
    <UsuariosCrud />

    <section style="margin-bottom: 30px; padding-bottom: 20px; border-bottom: 1px solid #ddd;">
      <h2>Exercício 3: Contador Compartilhado (Pinia)</h2>
      <ContadorA />
      <ContadorB />
    </section>

    <CalculadoraEmail />
  </div>
</template>

<script setup>
import UsuariosCrud from '../components/UsuariosCrud.vue'
import ContadorA from '../components/ContadorA.vue'
import ContadorB from '../components/ContadorB.vue'
import CalculadoraEmail from '../components/CalculadoraEmail.vue'
</script>