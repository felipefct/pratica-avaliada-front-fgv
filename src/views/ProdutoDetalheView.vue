<template>
  <div>
    <h1>Detalhes do Produto</h1>
    <p>Você está visualizando o produto de ID: <strong>{{ $route.params.id }}</strong></p>
    <button @click="voltar">Voltar para Produtos</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function voltar() {
  router.push('/produtos')
}
</script>