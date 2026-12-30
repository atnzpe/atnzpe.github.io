// Arquivo: projetosPublicos.ts
// Para que serve: transforma os projetos do portfólio (src/data.ts) numa lista simples, que vira o
// arquivo projetos.json no site. Assim, outro site (como o da 3DroneAssú) lê a mesma lista.
// É como o cadastro de produtos no PDV: cadastra uma vez, e todos os caixas leem o mesmo preço.
// Só entra aqui o que já aparece para todo mundo no portfólio.

// As duas listas do portfólio e o formato (type) de cada item delas.
import { produtos, instituicoes, type Produto, type Instituicao } from './data'

// Formato de cada projeto no projetos.json, como os campos de uma ficha de cadastro.
export type ProjetoPublico = {
  id: string // código sem espaço nem acento, por exemplo "dojo-manager"
  tipo: 'produto' | 'instituicao' // produto próprio ou trabalho com uma instituição
  nome: string // nome que aparece no cartão, por exemplo "Dojo Manager"
  descricao: string // texto que explica o projeto
  situacao: string // onde o projeto está hoje, por exemplo "No ar"
  stack: string[] // tecnologias usadas, por exemplo ["React", "TypeScript"]
  site?: string // endereço do projeto; o "?" quer dizer que pode não existir
}

// criarId: transforma um nome em código. Recebe "SoFi OS" e devolve "sofi-os".
function criarId(nome: string): string {
  return nome
    .normalize('NFD') // separa a letra do acento: "ú" vira "u" + "´"
    .replace(/[\u0300-\u036f]/g, '') // apaga os acentos que foram separados
    .toLowerCase() // passa tudo para minúsculas
    .replace(/[^a-z0-9]+/g, '-') // troca espaço e símbolo por hífen
    .replace(/^-|-$/g, '') // tira o hífen que sobrar no começo ou no fim
}

// EXEMPLO RESOLVIDO
// converterProduto: recebe um produto do data.ts e devolve a ficha no formato do projetos.json.
function converterProduto(produto: Produto): ProjetoPublico {
  return {
    id: criarId(produto.nome), // código criado a partir do nome
    tipo: 'produto', // fixo: tudo que passa por esta função é produto próprio
    nome: produto.nome, // copia o nome
    descricao: produto.resumo, // no data.ts o campo se chama "resumo"; aqui, "descricao"
    situacao: produto.status, // no data.ts o campo se chama "status"; aqui, "situacao"
    stack: produto.stack, // copia a lista de tecnologias
  }
}

// EXERCÍCIO DO GLEYSON
// converterInstituicao: recebe uma instituição do data.ts e devolve a ficha no mesmo formato.
// Campos que a instituição tem: sigla, nome, trabalho, stack e site (o site pode não existir).
function converterInstituicao(instituicao: Instituicao): ProjetoPublico {
  return {
    id: criarId(instituicao.sigla), // código criado a partir da sigla
    tipo: 'instituicao', // fixo: tudo que passa por esta função é trabalho com instituição
    nome: '', // LACUNA 1: a sigla da instituição
    descricao: '', // LACUNA 2: o que foi feito (qual campo conta isso?)
    situacao: '', // LACUNA 3: se tem site, 'No ar'; se não tem, 'Em andamento'
    stack: [], // LACUNA 4: a lista de tecnologias
    site: undefined, // LACUNA 5: o endereço do site
  }
}

// Junta as duas listas já convertidas. O "map" passa cada item pela função e devolve a lista nova;
// os três pontos (...) despejam os itens de cada lista dentro de uma lista só.
const todos: ProjetoPublico[] = [...produtos.map(converterProduto), ...instituicoes.map(converterInstituicao)]

// estaCompleto: confere se a ficha tem os campos obrigatórios. Devolve true (sim) ou false (não).
function estaCompleto(projeto: ProjetoPublico): boolean {
  return projeto.nome !== '' && projeto.descricao !== '' && projeto.situacao !== '' && projeto.stack.length > 0
}

// Fichas completas: são as que vão para o projetos.json.
export const projetosPublicos = todos.filter(estaCompleto)

// Códigos das fichas incompletas: ficam fora do arquivo e aparecem num aviso no final do build.
export const projetosIncompletos = todos.filter((projeto) => !estaCompleto(projeto)).map((projeto) => projeto.id)
