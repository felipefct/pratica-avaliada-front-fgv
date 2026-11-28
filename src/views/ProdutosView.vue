<template>
  <div>
    <h1>Lista de Produtos</h1>
    <ul>
      <li v-for="id in 10" :key="id">
        <router-link :to="`/produtos/${id}`">Ver Produto #{{ id }}</router-link>
      </li>
    </ul>

    <hr />
    <p>Testar guarda de rota (ID fora do intervalo 1 a 10):</p>
    <button @click="testarIdInvalido">Tentar acessar Produto #99</button>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

function testarIdInvalido() {
  router.push('/produtos/99')
}
</script>