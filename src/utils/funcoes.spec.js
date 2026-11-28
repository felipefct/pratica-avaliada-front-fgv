import { describe, it, expect } from 'vitest'
import { somar, validarEmail } from './funcoes'

describe('Funções utilitárias', () => {
  it('deve somar dois números corretamente', () => {
    expect(somar(2, 3)).toBe(5)
    expect(somar(-1, 5)).toBe(4)
  })

  it('deve validar e-mails corretamente', () => {
    expect(validarEmail('teste@exemplo.com')).toBe(true)
    expect(validarEmail('email-invalido')).toBe(false)
    expect(validarEmail('sem@dominio')).toBe(false)
  })
})