import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import CalculadoraEmail from './CalculadoraEmail.vue'

describe('Componente CalculadoraEmail', () => {
  it('exibe a soma inicial corretamente', () => {
    const wrapper = mount(CalculadoraEmail)
    expect(wrapper.find('[data-testid="resultado-soma"]').text()).toContain('5')
  })

  it('valida o e-mail digitado pelo usuário', async () => {
    const wrapper = mount(CalculadoraEmail)
    const inputEmail = wrapper.find('input[placeholder="Digite um e-mail"]')

    await inputEmail.setValue('usuario@dominio.com')
    expect(wrapper.find('[data-testid="status-email"]').text()).toBe('E-mail válido')

    await inputEmail.setValue('invalido')
    expect(wrapper.find('[data-testid="status-email"]').text()).toBe('E-mail inválido')
  })
})