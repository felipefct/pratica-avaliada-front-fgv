<template>
  <section class="bloco">
    <h2>Exercício 2: Usuários (Axios + JSON Server)</h2>

    <form @submit.prevent="adicionarUsuario" class="form">
      <input v-model="nome" placeholder="Nome do usuário" required />
      <input v-model="email" type="email" placeholder="E-mail" required />
      <button type="submit" :disabled="carregando">Adicionar</button>
    </form>

    <p v-if="carregando">Carregando dados...</p>
    <p v-if="erro" class="erro">{{ erro }}</p>

    <ul v-if="!carregando && usuarios.length">
      <li v-for="u in usuarios" :key="u.id">
        <strong>{{ u.nome }}</strong> — {{ u.email }}
      </li>
    </ul>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import usuarioService from '../services/usuarioService'

const usuarios = ref([])
const nome = ref('')
const email = ref('')
const carregando = ref(false)
const erro = ref('')

async function carregarUsuarios() {
  carregando.value = true
  erro.value = ''
  try {
    const resposta = await usuarioService.listar()
    usuarios.value = resposta.data
  } catch (e) {
    erro.value = 'Erro ao carregar usuários. Verifique se o json-server está rodando.'
  } finally {
    carregando.value = false
  }
}

async function adicionarUsuario() {
  carregando.value = true
  erro.value = ''
  try {
    await usuarioService.adicionar({ nome: nome.value, email: email.value })
    nome.value = ''
    email.value = ''
    await carregarUsuarios()
  } catch (e) {
    erro.value = 'Erro ao adicionar usuário.'
  } finally {
    carregando.value = false
  }
}

onMounted(carregarUsuarios)
</script>

<style scoped>
.bloco { margin-bottom: 30px; padding-bottom: 20px; border-bottom: 1px solid #ddd; }
.form { display: flex; gap: 10px; margin-bottom: 15px; }
.erro { color: red; font-weight: bold; }
</style>