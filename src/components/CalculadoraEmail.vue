<template>
  <section class="bloco">
    <h2>Exercício 4: Funções Utilitárias e Testes</h2>

    <div>
      <input v-model.number="num1" type="number" placeholder="Número 1" />
      +
      <input v-model.number="num2" type="number" placeholder="Número 2" />
      <p data-testid="resultado-soma">Resultado: {{ resultado }}</p>
    </div>

    <div style="margin-top: 15px;">
      <input v-model="email" placeholder="Digite um e-mail" />
      <p data-testid="status-email">
        {{ emailValido ? 'E-mail válido' : 'E-mail inválido' }}
      </p>
    </div>
  </section>
</template>

<script setup>
import { ref, computed } from 'vue'
import { somar, validarEmail } from '../utils/funcoes'

const num1 = ref(2)
const num2 = ref(3)
const email = ref('')

const resultado = computed(() => somar(num1.value, num2.value))
const emailValido = computed(() => validarEmail(email.value))
</script>