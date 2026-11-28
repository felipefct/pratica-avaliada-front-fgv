import { defineStore } from 'pinia'

export const useContadorStore = defineStore('contador', {
  state: () => ({
    valor: Number(localStorage.getItem('contador_valor')) || 0
  }),
  getters: {
    valorDobrado: (state) => state.valor * 2,
    parOuImpar: (state) => (state.valor % 2 === 0 ? 'Par' : 'Ímpar')
  },
  actions: {
    salvarNoLocalStorage() {
      localStorage.setItem('contador_valor', String(this.valor))
    },
    incrementar() {
      this.valor++
      this.salvarNoLocalStorage()
    },
    decrementar() {
      this.valor--
      this.salvarNoLocalStorage()
    },
    resetar() {
      this.valor = 0
      this.salvarNoLocalStorage()
    }
  }
})