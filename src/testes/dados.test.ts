// Arquivo: dados.test.ts
// Para que serve: testes UNITÁRIOS, que conferem uma função ou um dado por vez, sem abrir a página.
// É como conferir cada peça na bancada antes de montar a moto.
// Como ler: "it" diz o que deve acontecer; "expect" compara o que veio com o que era esperado.
import { describe, expect, it } from 'vitest'
import * as dados from '../data'
import { converterInstituicao, converterProduto, criarId, projetosIncompletos, projetosPublicos } from '../projetosPublicos'

describe('enderecoRepo: monta o endereço do repositório', () => {
  it('leva os repositórios da empresa para a organização 3DroneAssú', () => {
    expect(dados.enderecoRepo('dose-certa')).toBe('https://github.com/3droneassu/dose-certa')
  })
  // Lacuna do Gleyson: "todo" marca um teste que ainda será escrito; ele aparece no resultado, mas não falha.
  it.todo('mantém os outros repositórios na conta pessoal (ex.: quiz_sfpc)')
})

describe('criarId: transforma nome em código', () => {
  // Cada linha é um caso: o nome que entra e o código que deve sair.
  it.each([
    ['SoFi OS', 'sofi-os'],
    ['3DroneAssú', '3droneassu'],
    [' Dojo  Manager! ', 'dojo-manager'],
  ])('"%s" vira "%s"', (nome, esperado) => {
    expect(criarId(nome)).toBe(esperado)
  })
})

describe('lista pública de projetos (projetos.json)', () => {
  it('copia a frase simples e a situação do produto', () => {
    const produto = dados.produtos[0]
    expect(converterProduto(produto)).toMatchObject({ tipo: 'produto', descricao: produto.frase, situacao: produto.status })
  })
  it('instituição sem site fica "Em andamento"; com site, "No ar"', () => {
    const base = { ...dados.instituicoes[0], site: undefined }
    expect(converterInstituicao(base).situacao).toBe('Em andamento')
    expect(converterInstituicao({ ...base, site: 'https://exemplo.com' }).situacao).toBe('No ar')
  })
  it('não tem ficha incompleta nem código repetido', () => {
    expect(projetosIncompletos).toEqual([])
    const ids = projetosPublicos.map((p) => p.id)
    // Set é uma lista que não aceita repetidos: se o tamanho for igual, não havia repetição.
    expect(new Set(ids).size).toBe(ids.length)
  })
})

describe('privacidade do conteúdo', () => {
  // Todo o conteúdo do site num texto só, para procurar o que não pode aparecer.
  const tudo = JSON.stringify(dados)
  it('não mostra CPF', () => {
    expect(tudo).not.toMatch(/\d{3}\.\d{3}\.\d{3}-\d{2}/)
  })
  it('não mostra número de telefone', () => {
    expect(tudo).not.toMatch(/\(?\d{2}\)?\s?9\d{4}-?\d{4}/)
  })
  it('não cita o IBTO, que saiu do portfólio', () => {
    expect(tudo).not.toMatch(/ibto/i)
  })
  it('projeto privado nunca tem link', () => {
    const privadosComLink = dados.mapaProjetos.flatMap((g) => g.projetos).filter((p) => p.privado && p.repo)
    expect(privadosComLink).toEqual([])
  })
})
