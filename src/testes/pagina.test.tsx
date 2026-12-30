// @vitest-environment jsdom
// Arquivo: pagina.test.tsx
// Para que serve: testes AUTOMATIZADOS da página. Um navegador simulado (jsdom) abre o portfólio,
// clica e digita como um visitante. A linha acima, com "@vitest-environment", liga esse navegador.
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import axe from 'axe-core'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import App from '../App'
import { depoimentos, perfil } from '../data'

// A tag <html>, onde os ajustes de acessibilidade são aplicados.
const html = document.documentElement

// Antes de cada teste: começa sem nada guardado e com a página recém-aberta.
beforeEach(() => {
  localStorage.clear()
  html.removeAttribute('style')
  html.removeAttribute('data-contraste')
  render(<App />)
})
// Depois de cada teste: fecha a página, para um teste não atrapalhar o outro.
afterEach(cleanup)

// Abre o painel de acessibilidade e devolve o "usuário" simulado, para continuar clicando.
async function abrirPainel() {
  const usuario = userEvent.setup()
  await usuario.click(screen.getByRole('button', { name: 'Acessibilidade' }))
  return usuario
}

describe('o que o recrutador precisa encontrar', () => {
  it('mostra o nome, a vaga procurada e o currículo', () => {
    expect(screen.getByRole('heading', { level: 1 }).textContent).toBe(perfil.nome)
    expect(screen.getByText(perfil.busca)).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Baixar currículo (PDF)' }).getAttribute('href')).toBe(`/${perfil.curriculo}`)
  })
  it('todo item do menu leva a uma seção que existe', () => {
    const itens = within(screen.getByRole('navigation', { name: 'Principal' })).getAllByRole('link')
    itens.forEach((item) => expect(document.querySelector(item.getAttribute('href')!), item.textContent!).not.toBeNull())
  })
  it('mostra todas as recomendações, somando as visíveis e as que abrem com clique', () => {
    expect(document.querySelectorAll('#depoimentos figure')).toHaveLength(depoimentos.length)
  })
  it('o botão de opinião abre um e-mail que pede autorização', () => {
    const endereco = screen.getByRole('link', { name: 'Deixe sua opinião' }).getAttribute('href')!
    expect(endereco.startsWith(`mailto:${perfil.email}?`)).toBe(true)
    expect(decodeURIComponent(endereco)).toContain('Autoriza publicar')
  })
  it('links que abrem outra aba são protegidos com noopener', () => {
    // Sem "noopener", o site aberto poderia mexer na aba do portfólio.
    document.querySelectorAll('a[target="_blank"]').forEach((a) => expect(a.getAttribute('rel')).toContain('noopener'))
  })
})

describe('painel de acessibilidade', () => {
  it('aumenta o texto e guarda a escolha', async () => {
    const usuario = await abrirPainel()
    await usuario.click(screen.getByRole('button', { name: 'A+ Aumentar o texto' }))
    expect(html.style.fontSize).toBe('115%')
    expect(JSON.parse(localStorage.getItem('acessibilidade')!).tamanho).toBe(115)
  })
  it('liga o alto contraste e "Voltar ao normal" desliga', async () => {
    const usuario = await abrirPainel()
    await usuario.click(screen.getByRole('checkbox', { name: 'Alto contraste' }))
    expect(html.hasAttribute('data-contraste')).toBe(true)
    await usuario.click(screen.getByRole('button', { name: 'Voltar ao normal' }))
    expect(html.hasAttribute('data-contraste')).toBe(false)
  })
  it('Esc fecha o painel e devolve o foco ao botão', async () => {
    const usuario = await abrirPainel()
    await usuario.tab()
    await usuario.keyboard('{Escape}')
    expect(screen.queryByRole('region', { name: 'Ajustes de acessibilidade' })).toBeNull()
    expect(document.activeElement?.textContent).toBe('Acessibilidade')
  })
  it('recupera a escolha da última visita', () => {
    cleanup()
    localStorage.setItem('acessibilidade', '{"tamanho":130,"ligados":["contraste"]}')
    render(<App />)
    expect(html.style.fontSize).toBe('130%')
    expect(html.hasAttribute('data-contraste')).toBe(true)
  })
  it('ignora dado guardado inválido, sem quebrar a página', () => {
    cleanup()
    localStorage.setItem('acessibilidade', '{lixo')
    render(<App />)
    expect(html.style.fontSize).toBe('')
    expect(screen.getByRole('heading', { level: 1 })).toBeTruthy()
  })
})

it('não tem falha de acessibilidade segundo o axe, com o painel e os blocos abertos', async () => {
  await abrirPainel()
  document.querySelectorAll('details').forEach((bloco) => (bloco.open = true))
  // O contraste de cores fica fora: o navegador simulado não desenha cores. Ele é conferido num navegador real.
  const resultado = await axe.run(document.body, { rules: { 'color-contrast': { enabled: false } } })
  expect(resultado.violations.map((v) => v.id)).toEqual([])
}, 30000)
