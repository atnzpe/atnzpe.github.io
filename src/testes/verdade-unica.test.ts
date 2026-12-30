// Arquivo: verdade-unica.test.ts
// Para que serve: garante uma verdade só. Compara o currículo (curriculo/curriculo.html) com o portfólio (src/data.ts).
// Se uma data, a vaga ou o número de disciplinas mudar num lugar e não no outro, o teste falha e nada é publicado.
import { describe, expect, it } from 'vitest'
// "?raw" traz o arquivo como texto puro, sem abrir como página.
import html from '../../curriculo/curriculo.html?raw'
import { experiencias, formacao, numeros, perfil } from '../data'

// Texto do currículo sem as marcas do HTML e com os espaços ajeitados, para comparar só as palavras.
const curriculo = html
  .replace(/<!--[\s\S]*?-->/g, '')
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ')

// O currículo escreve "fev. 2026"; o portfólio, "fev/2026". Esta função passa do segundo formato para o primeiro.
const dataDoCurriculo = (data: string) => data.replace('/', '. ')

describe('currículo e portfólio contam a mesma história', () => {
  it('mesmo cargo, mesma vaga procurada e mesmo formato de trabalho', () => {
    expect(curriculo).toContain(perfil.titulo)
    expect(curriculo).toContain(perfil.busca)
    expect(curriculo).toContain(perfil.local)
  })

  it('o currículo público não mostra telefone', () => {
    // O telefone vai só nos currículos enviados direto para as vagas.
    expect(curriculo).not.toMatch(/\(?\d{2}\)?\s?9\d{4}-?\d{4}/)
  })

  it('as datas dos empregos com mês e ano são as mesmas', () => {
    // Fica fora o trabalho de desenvolvedor: no currículo ele aparece separado, projeto por projeto.
    const empregos = experiencias.filter((e) => /^[a-z]{3}\/\d{4} – [a-z]{3}\/\d{4}$/.test(e.periodo))
    expect(empregos.length).toBeGreaterThanOrEqual(4)
    empregos.forEach((e) => {
      const [inicio, fim] = e.periodo.split(' – ').map(dataDoCurriculo)
      expect(curriculo, e.cargo).toContain(`${inicio} – ${fim}`)
    })
  })

  it('o trabalho de desenvolvedor começa em fev/2026, como no LinkedIn', () => {
    const dev = experiencias.find((e) => e.cargo === 'Desenvolvedor Full Stack Júnior')
    expect(dev?.periodo).toBe('fev/2026 – atual')
  })

  it('o número de disciplinas concluídas é o mesmo nos três lugares', () => {
    const disciplinas = numeros.find((n) => n.texto.startsWith('disciplinas'))!.valor
    expect(curriculo).toContain(disciplinas)
    expect(formacao[0].status).toContain(disciplinas)
  })
})
