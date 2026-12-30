// Pós-build: injeta o HTML renderizado no index.html e gera sitemap.xml, llms.txt,
// llms-full.txt e projetos.json a partir de src/data.ts, para que tudo fique sempre em sincronia.
import { readFileSync, writeFileSync, rmSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'

const URL_SITE = 'https://atnzpe.github.io/'
const ssr = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const { render, dados, projetosPublicos, projetosIncompletos } = ssr
const { perfil, situacao, enderecoRepo, sobre, produtos, instituicoes, codigoAberto, depoimentos, experiencias, formacao, estudosAtuais, certificacoes, stack } = dados

const indexPath = resolve('dist/index.html')
const html = readFileSync(indexPath, 'utf8')
if (!html.includes('<div id="root"></div>')) throw new Error('Marcador <div id="root"></div> não encontrado')
writeFileSync(indexPath, html.replace('<div id="root"></div>', `<div id="root">${render()}</div>`))

const hoje = new Date().toISOString().slice(0, 10)
writeFileSync(
  resolve('dist/sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${URL_SITE}</loc><lastmod>${hoje}</lastmod><priority>1.0</priority></url>
  <url><loc>${URL_SITE}curriculo-gleyson-atanazio.pdf</loc><lastmod>${hoje}</lastmod><priority>0.8</priority></url>
</urlset>
`,
)

const llms = `# ${perfil.nome}

> ${perfil.titulo}. ${perfil.local}. ${perfil.busca} ${perfil.resumo}

Contato: ${perfil.email} · LinkedIn: ${perfil.linkedin} · GitHub: ${perfil.github}
Currículo em PDF: ${URL_SITE}curriculo-gleyson-atanazio.pdf
Versão completa para IAs: ${URL_SITE}llms-full.txt

## Situação atual
${situacao.map((s) => `- ${s.titulo}: ${s.texto}`).join('\n')}

## Produtos próprios
${produtos.map((p) => `- ${p.nome} (${p.status}): ${p.resumo} Stack: ${p.stack.join(', ')}.`).join('\n')}

## Projetos com instituições
${instituicoes.map((i) => `- ${i.sigla} · ${i.nome}: ${i.trabalho}${i.site ? ` Site: ${i.site}` : ''}`).join('\n')}

## Código aberto
${codigoAberto.map((r) => `- [${r.nome}](${enderecoRepo(r.nome)}): ${r.descricao}`).join('\n')}
`
writeFileSync(resolve('dist/llms.txt'), llms)

const llmsFull = `${llms}
## Sobre
${sobre.join('\n\n')}

## Destaques dos produtos
${produtos.map((p) => `### ${p.nome}\n${p.destaques.map((d) => `- ${d}`).join('\n')}`).join('\n\n')}

## Depoimentos (recomendações do LinkedIn)
${depoimentos.map((d) => `- ${d.nome} (${d.cargo}): "${d.texto}"`).join('\n')}

## Experiência
${experiencias.map((e) => `### ${e.cargo} · ${e.empresa} (${e.periodo})\n${e.itens.map((i) => `- ${i}`).join('\n')}`).join('\n\n')}

## Formação
${formacao.map((f) => `- ${f.curso} · ${f.instituicao} (${f.status})`).join('\n')}

## Estudos em andamento
${estudosAtuais.map((e) => `- ${e.nome} · ${e.onde} (${e.fase.toLowerCase()}: ${e.situacao})`).join('\n')}

## Certificações
${certificacoes.map((c) => `- ${c.nome} · ${c.emissor}`).join('\n')}

## Ferramentas
${stack.map((g) => `- ${g.grupo}: ${g.itens.join(', ')}`).join('\n')}
`
writeFileSync(resolve('dist/llms-full.txt'), llmsFull)

// projetos.json: lista que outros sites podem ler. "versao" muda só se o formato das fichas mudar;
// "atualizadoEm" é o dia do build. O "2" deixa o arquivo com recuo, fácil de ler.
writeFileSync(
  resolve('dist/projetos.json'),
  JSON.stringify({ versao: 1, atualizadoEm: hoje, projetos: projetosPublicos }, null, 2) + '\n',
)
console.log(`projetos.json: ${projetosPublicos.length} projetos gravados`)
// perfil.json: a versão única dos dados de carreira. O perfil do GitHub compara o texto dele com este arquivo.
writeFileSync(
  resolve('dist/perfil.json'),
  JSON.stringify(
    {
      versao: 1,
      atualizadoEm: hoje,
      busca: perfil.busca,
      local: perfil.local,
      experiencias: experiencias.map(({ cargo, empresa, periodo }) => ({ cargo, empresa, periodo })),
    },
    null,
    2,
  ) + '\n',
)
// Se alguma ficha está incompleta, avisa quais são; se todas estão completas, não mostra nada.
if (projetosIncompletos.length > 0) console.warn(`projetos.json: falta completar ${projetosIncompletos.join(', ')}`)

rmSync(resolve('dist-ssr'), { recursive: true, force: true })
console.log('prerender: index.html, sitemap.xml, llms.txt, llms-full.txt e projetos.json gerados')
