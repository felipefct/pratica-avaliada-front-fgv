<template>
  <div>
    <h1>Página Inicial (Home)</h1>
    <p>Bem-vindo à Prática Avaliada da Semana 7.</p>
    <button @click="irParaProdutos">Ir para Produtos (Navegação Programática)</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function irParaProdutos() {
  router.push('/produtos')
}
</script>