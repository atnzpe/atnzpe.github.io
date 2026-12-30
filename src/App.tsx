import { useState, type ReactNode } from 'react'
import { Acessibilidade } from './Acessibilidade'
import {
  certificacoes,
  codigoAberto,
  depoimentos,
  enderecoRepo,
  estudos,
  estudosAtuais,
  experiencias,
  formacao,
  instituicoes,
  mapaProjetos,
  numeros,
  perfil,
  produtos,
  situacao,
  sobre,
  sobreCurto,
  stack,
  type Depoimento,
  type Experiencia,
} from './data'

// Itens do menu, na mesma ordem das seções da página.
const navegacao = [
  { id: 'sobre', rotulo: 'Sobre' },
  // Experiência vem logo depois do Sobre porque é o que o recrutador procura primeiro.
  { id: 'experiencia', rotulo: 'Experiência' },
  { id: 'produtos', rotulo: 'Projetos' },
  { id: 'depoimentos', rotulo: 'Recomendações' },
  { id: 'formacao', rotulo: 'Formação' },
  { id: 'contato', rotulo: 'Contato' },
]

function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 text-xs text-[var(--muted)]">
      {children}
    </span>
  )
}

function Secao({ id, titulo, children }: { id: string; titulo: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className="scroll-mt-20 py-14">
      <h2 id={`${id}-titulo`} className="mb-8 text-2xl font-bold tracking-tight sm:text-3xl">
        {titulo}
      </h2>
      {children}
    </section>
  )
}

function Cartao({ children }: { children: ReactNode }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
      {children}
    </article>
  )
}

function iniciais(nome: string) {
  const partes = nome.split(' ').filter(Boolean)
  return (partes[0][0] + (partes.length > 1 ? partes[partes.length - 1][0] : '')).toUpperCase()
}

function LinkExterno({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="font-medium text-[var(--accent)] underline-offset-4 hover:underline"
    >
      {children}
    </a>
  )
}

const base = import.meta.env.BASE_URL

// Assunto do e-mail que o botão "Deixe sua opinião" já deixa preenchido.
const assuntoOpiniao = 'Minha opinião sobre o seu trabalho'
// Modelo do e-mail. A última pergunta pede autorização: sem um "sim", a opinião não é publicada (LGPD).
const modeloOpiniao = [
  'Olá, Gleyson!',
  '',
  'Minha opinião:',
  '',
  'Meu nome e cargo ou empresa:',
  'De onde nos conhecemos:',
  'Autoriza publicar esta opinião, com o seu nome, no portfólio? (sim ou não):',
].join('\r\n')
// Endereço "mailto:" abre o programa de e-mail do visitante. encodeURIComponent troca espaços e acentos
// por códigos que cabem num endereço. Nada é guardado no site.
const linkOpiniao = `mailto:${perfil.email}?subject=${encodeURIComponent(assuntoOpiniao)}&body=${encodeURIComponent(modeloOpiniao)}`

// Quantas recomendações aparecem sem precisar clicar.
const DEPOIMENTOS_A_VISTA = 2
// Quantos trabalhos aparecem sem clicar; os mais antigos ficam num bloco que abre.
const EXPERIENCIAS_A_VISTA = 3

// Cartão de uma recomendação. Argumento: d = a recomendação (nome, cargo, relação, texto e, se houver, foto e link).
function CartaoDepoimento({ d }: { d: Depoimento }) {
  return (
    <figure
      className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
    >
      <blockquote className="leading-relaxed">
        <p>
          <span aria-hidden="true" className="mr-1 text-2xl font-bold text-[var(--accent)]">
            “
          </span>
          {d.texto}
        </p>
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3 pt-5">
        {d.foto ? (
          <img
            src={`${base}${d.foto}`}
            alt=""
            width={48}
            height={48}
            loading="lazy"
            className="h-12 w-12 shrink-0 rounded-full object-cover"
          />
        ) : (
          <span
            aria-hidden="true"
            className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] font-bold text-[var(--accent)]"
          >
            {iniciais(d.nome)}
          </span>
        )}
        <span>
          <span className="block font-semibold">
            {d.linkedin ? (
              <LinkExterno href={d.linkedin}>
                {d.nome}
                <span className="sr-only"> no LinkedIn</span>
              </LinkExterno>
            ) : (
              d.nome
            )}
          </span>
          <span className="block text-sm text-[var(--muted)]">{d.cargo}</span>
          <span className="block text-sm text-[var(--muted)]">{d.relacao}</span>
        </span>
      </figcaption>
    </figure>
  )
}

// Um trabalho na linha do tempo. Argumento: exp = o trabalho (cargo, empresa, período e o que foi feito).
function ItemExperiencia({ exp }: { exp: Experiencia }) {
  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-[var(--accent)] bg-[var(--bg)]"
      />
      <p className="text-sm text-[var(--muted)]">{exp.periodo}</p>
      <h3 className="text-lg font-bold">{exp.cargo}</h3>
      <p className="text-[var(--muted)]">{exp.empresa}</p>
      <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed">
        {exp.itens.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </li>
  )
}

export default function App() {
  const [menuAberto, setMenuAberto] = useState(false)

  return (
    <>
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-[var(--surface)] focus:px-4 focus:py-2"
      >
        Pular para o conteúdo
      </a>

      <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--bg)]/90 backdrop-blur">
        <nav aria-label="Principal" className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-4 gap-y-2 px-4 py-3">
          <a href="#topo" className="font-bold">
            Gleyson<span className="text-[var(--accent)]">.</span>
          </a>
          <ul className="hidden flex-1 justify-end gap-5 text-sm text-[var(--muted)] lg:flex">
            {navegacao.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="hover:text-[var(--text)]">
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
          {/* Botões à direita: Acessibilidade sempre; Menu só em telas menores. */}
          <div className="flex flex-wrap items-center gap-2">
          <Acessibilidade />
          <button
            type="button"
            className="min-h-11 rounded-lg border border-[var(--border)] px-3 text-sm font-semibold lg:hidden"
            aria-expanded={menuAberto}
            aria-controls="menu-celular"
            onClick={() => setMenuAberto((aberto) => !aberto)}
          >
            {menuAberto ? 'Fechar' : 'Menu'}
          </button>
          </div>
        </nav>
        {menuAberto && (
          <ul id="menu-celular" className="border-t border-[var(--border)] px-4 py-2 lg:hidden">
            {navegacao.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} className="block py-3 text-base" onClick={() => setMenuAberto(false)}>
                  {item.rotulo}
                </a>
              </li>
            ))}
          </ul>
        )}
      </header>

      <main id="conteudo" className="mx-auto max-w-5xl px-4">
        <section id="topo" className="flex flex-col-reverse gap-8 py-16 sm:flex-row sm:items-center sm:justify-between sm:py-24">
          <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[var(--accent)]">{perfil.local}</p>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">{perfil.nome}</h1>
          <p className="mt-3 text-xl text-[var(--muted)] sm:text-2xl">{perfil.titulo}</p>
          {/* Frase do que eu busco: fica em destaque, com uma barra laranja ao lado. */}
          <p className="mt-6 max-w-2xl border-l-4 border-[var(--accent)] pl-4 text-lg font-semibold leading-relaxed sm:text-xl">
            {perfil.busca}
          </p>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed">{perfil.resumo}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`${base}${perfil.curriculo}`}
              download
              className="rounded-lg bg-[var(--accent)] px-5 py-2.5 font-semibold text-[var(--on-accent)] hover:opacity-90"
            >
              Baixar currículo (PDF)
            </a>
            <a
              href={perfil.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 font-semibold hover:border-[var(--accent)]"
            >
              LinkedIn
            </a>
            <a
              href={perfil.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 font-semibold hover:border-[var(--accent)]"
            >
              GitHub
            </a>
            <a
              href={`mailto:${perfil.email}`}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 font-semibold hover:border-[var(--accent)]"
            >
              E-mail
            </a>
          </div>
          </div>
          {perfil.foto && (
            <img
              src={`${base}${perfil.foto}`}
              alt={`Foto de ${perfil.nome}`}
              width={224}
              height={224}
              className="h-40 w-40 shrink-0 rounded-full border-4 border-[var(--surface)] object-cover shadow-lg sm:h-56 sm:w-56"
            />
          )}
        </section>

        {/* Três números em destaque: no celular um embaixo do outro; em telas maiores, lado a lado. */}
        <ul aria-label="Minha trajetória em números" className="grid gap-4 sm:grid-cols-3">
          {numeros.map((n) => (
            <li key={n.valor} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <p className="text-3xl font-extrabold tracking-tight text-[var(--accent)]">{n.valor}</p>
              <p className="mt-1 text-sm leading-relaxed text-[var(--muted)]">{n.texto}</p>
            </li>
          ))}
        </ul>

        <Secao id="sobre" titulo="Sobre">
          {/* Resumo curto, sempre visível. */}
          <div className="max-w-3xl space-y-4 text-lg leading-relaxed">
            {sobreCurto.map((paragrafo) => (
              <p key={paragrafo}>{paragrafo}</p>
            ))}
          </div>

          {/* Quadro com a situação atual: onde estou, o que já entrego e o que ainda desenvolvo. */}
          <h3 className="mb-4 mt-10 text-xl font-bold">Minha situação hoje</h3>
          <ul className="grid gap-4 md:grid-cols-3">
            {situacao.map((s) => (
              <li key={s.titulo} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <p className="font-semibold text-[var(--accent)]">{s.titulo}</p>
                <p className="mt-2 leading-relaxed">{s.texto}</p>
              </li>
            ))}
          </ul>

          {/* Texto completo: fechado por padrão, abre com um clique e funciona sem JavaScript. */}
          <details className="mt-6 max-w-3xl">
            <summary className="cursor-pointer py-2 font-semibold text-[var(--accent)]">Ler a história completa</summary>
            <div className="mt-3 space-y-4 leading-relaxed text-[var(--muted)]">
              {sobre.map((paragrafo) => (
                <p key={paragrafo}>{paragrafo}</p>
              ))}
            </div>
          </details>
        </Secao>

        {/* Experiência: do trabalho mais recente ao mais antigo. */}
        <Secao id="experiencia" titulo="Experiência">
          <ol className="relative space-y-8 border-l border-[var(--border)] pl-6">
            {experiencias.slice(0, EXPERIENCIAS_A_VISTA).map((exp) => (
              <ItemExperiencia key={exp.cargo + exp.periodo} exp={exp} />
            ))}
          </ol>
          {/* Trabalhos mais antigos: continuam na página, mas só abrem com um clique. */}
          <details className="mt-8">
            <summary className="cursor-pointer py-2 font-semibold text-[var(--accent)]">Ver trabalhos anteriores</summary>
            <ol className="relative mt-4 space-y-8 border-l border-[var(--border)] pl-6">
              {experiencias.slice(EXPERIENCIAS_A_VISTA).map((exp) => (
                <ItemExperiencia key={exp.cargo + exp.periodo} exp={exp} />
              ))}
            </ol>
          </details>
        </Secao>

        <Secao id="produtos" titulo="Produtos próprios">
          <div className="grid gap-6 md:grid-cols-2">
            {produtos.map((produto) => (
              <Cartao key={produto.nome}>
                <h3 className="text-xl font-bold">
                  <span aria-hidden="true">{produto.emoji} </span>
                  {produto.nome}
                </h3>
                <p className="mt-1 text-sm font-medium text-[var(--accent)]">{produto.status}</p>
                {/* À vista, só a frase simples; a parte técnica abre com um clique. */}
                <p className="mt-4 text-lg leading-relaxed">{produto.frase}</p>
                <details className="mt-4">
                  <summary className="cursor-pointer py-1 font-semibold text-[var(--accent)]">
                    Ver detalhes técnicos<span className="sr-only"> do {produto.nome}</span>
                  </summary>
                  <p className="mt-2 leading-relaxed text-[var(--muted)]">{produto.resumo}</p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                    {produto.destaques.map((destaque) => (
                      <li key={destaque}>{destaque}</li>
                    ))}
                  </ul>
                  <p className="mt-3 text-sm text-[var(--muted)]">Feito com: {produto.stack.join(', ')}.</p>
                </details>
              </Cartao>
            ))}
          </div>
        </Secao>

        <Secao id="instituicoes" titulo="Projetos com instituições">
          <div className="grid gap-6 sm:grid-cols-2">
            {instituicoes.map((inst) => (
              <Cartao key={inst.sigla}>
                <h3 className="text-lg font-bold">{inst.sigla}</h3>
                {inst.nome !== inst.sigla && <p className="text-sm text-[var(--muted)]">{inst.nome}</p>}
                {/* Mesma ideia dos produtos: frase simples à vista e o que foi feito em "Ver o que eu fiz". */}
                <p className="mt-3 text-lg leading-relaxed">{inst.frase}</p>
                <details className="mt-3">
                  <summary className="cursor-pointer py-1 font-semibold text-[var(--accent)]">
                    Ver o que eu fiz<span className="sr-only"> em {inst.sigla}</span>
                  </summary>
                  <p className="mt-2 leading-relaxed text-[var(--muted)]">{inst.trabalho}</p>
                  <p className="mt-3 text-sm text-[var(--muted)]">Área: {inst.stack.join(', ')}.</p>
                </details>
                {/* O link para o site fica no rodapé do cartão; sem site cadastrado, não aparece. */}
                {inst.site && (
                  <p className="mt-auto pt-4">
                    <LinkExterno href={inst.site}>
                      Ver site ↗<span className="sr-only"> de {inst.sigla}</span>
                    </LinkExterno>
                  </p>
                )}
              </Cartao>
            ))}
          </div>
        </Secao>

        <Secao id="depoimentos" titulo="O que dizem sobre mim">
          <div className="grid gap-6 md:grid-cols-2">
            {depoimentos.slice(0, DEPOIMENTOS_A_VISTA).map((d) => (
              <CartaoDepoimento key={d.nome} d={d} />
            ))}
          </div>
          {/* As outras recomendações abrem com um clique. */}
          <details className="mt-6">
            <summary className="cursor-pointer py-2 font-semibold text-[var(--accent)]">
              Ver mais {depoimentos.length - DEPOIMENTOS_A_VISTA} recomendações
            </summary>
            <div className="mt-4 grid gap-6 md:grid-cols-2">
              {depoimentos.slice(DEPOIMENTOS_A_VISTA).map((d) => (
                <CartaoDepoimento key={d.nome} d={d} />
              ))}
            </div>
          </details>
          <p className="mt-6 text-sm text-[var(--muted)]">
            Recomendações recebidas no{' '}
            <LinkExterno href={`${perfil.linkedin}details/recommendations/`}>LinkedIn</LinkExterno>.
          </p>
          {/* Convite para opinar: abre um e-mail pronto. O endereço aparece escrito para quem não usa programa de e-mail. */}
          <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--accent-soft)] p-6">
            <h3 className="text-lg font-bold">Já trabalhou comigo ou usou algo que eu fiz?</h3>
            <p className="mt-2 max-w-2xl leading-relaxed">
              Conte como foi, inclusive o que posso melhorar. Leio tudo e só publico com a sua autorização.
            </p>
            <a
              href={linkOpiniao}
              className="mt-4 inline-block rounded-lg bg-[var(--accent)] px-5 py-2.5 font-semibold text-[var(--on-accent)] hover:opacity-90"
            >
              Deixe sua opinião
            </a>
            <p className="mt-3 text-sm text-[var(--muted)]">O botão abre o seu e-mail. Se preferir, escreva para {perfil.email}.</p>
          </div>
        </Secao>

        {/* Mapa dos projetos: todos os repositórios, em blocos que abrem e fecham (details/summary,
            que funciona sem JavaScript e com leitor de tela). Privados aparecem sem link e sem nome de cliente. */}
        <Secao id="mapa" titulo="Quer ver mais projetos?">
          <p className="mb-6 text-[var(--muted)]">Abra só o que interessar. Projetos privados aparecem sem o nome do cliente.</p>
          <div className="space-y-4">
            {/* Código aberto: projetos que qualquer pessoa pode ver no GitHub. */}
            <details className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <summary className="cursor-pointer font-semibold">
                Código aberto <span className="font-normal text-[var(--muted)]">· o que qualquer pessoa pode ver no GitHub</span>
              </summary>
          <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {codigoAberto.map((repo) => (
              <li key={repo.nome} className="min-w-0">
                <a
                  href={enderecoRepo(repo.nome)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 hover:border-[var(--accent)]"
                >
                  <span className="break-all font-mono text-sm font-semibold text-[var(--accent)]">{repo.nome}</span>
                  <span className="mt-2 text-sm leading-relaxed">{repo.descricao}</span>
                  <span className="mt-auto flex flex-wrap gap-2 pt-4">
                    {repo.stack.map((item) => (
                      <Tag key={item}>{item}</Tag>
                    ))}
                  </span>
                </a>
              </li>
            ))}
          </ul>
            </details>

            {/* Um bloco por grupo; todos começam fechados para a página ficar leve de ler. */}
            {mapaProjetos.map((grupo) => (
              <details
                key={grupo.grupo}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <summary className="cursor-pointer font-semibold">
                  {grupo.grupo} <span className="font-normal text-[var(--muted)]">· {grupo.descricao}</span>
                </summary>
                <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                  {grupo.projetos.map((projeto) => (
                    <li key={projeto.titulo} className="rounded-xl border border-[var(--border)] p-4">
                      <p className="flex flex-wrap items-center gap-2 font-semibold">
                        {/* Só os públicos ganham link para o GitHub; se não houver repo, o título fica sem link. */}
                        {projeto.repo ? (
                          <LinkExterno href={enderecoRepo(projeto.repo)}>{projeto.titulo}</LinkExterno>
                        ) : (
                          projeto.titulo
                        )}
                        {/* Selo "privado" para deixar claro por que não há link. */}
                        {projeto.privado && <Tag>privado</Tag>}
                      </p>
                      {/* Lista de definições: o rótulo (Serve para, Onde estamos, Próximo passo) e o texto. */}
                      <dl className="mt-2 space-y-1 text-sm leading-relaxed">
                        <div>
                          <dt className="inline font-medium">Serve para: </dt>
                          <dd className="inline">{projeto.serve}</dd>
                        </div>
                        <div>
                          <dt className="inline font-medium">Onde estamos: </dt>
                          <dd className="inline">{projeto.agora}</dd>
                        </div>
                        <div>
                          <dt className="inline font-medium">Próximo passo: </dt>
                          <dd className="inline">{projeto.proximo}</dd>
                        </div>
                      </dl>
                    </li>
                  ))}
                </ul>
              </details>
            ))}

            {/* Último bloco: repositórios de estudo, só como lista de nomes com link. */}
            <details className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <summary className="cursor-pointer font-semibold">
                Estudos e cursos <span className="font-normal text-[var(--muted)]">· o caminho de aprendizado</span>
              </summary>
              <ul className="mt-4 flex flex-wrap gap-2">
                {estudos.publicos.map((nome) => (
                  <li key={nome}>
                    <a
                      href={enderecoRepo(nome)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block break-all py-1.5 font-mono text-xs text-[var(--accent)] underline-offset-4 hover:underline"
                    >
                      {nome}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-[var(--muted)]">{estudos.privados}</p>
            </details>
          </div>
        </Secao>

        <Secao id="formacao" titulo="Formação e certificações">
          <div className="grid gap-8 md:grid-cols-[1fr_2fr]">
            <ul className="space-y-4">
              {formacao.map((f) => (
                <li key={f.curso}>
                  <p className="font-semibold">{f.curso}</p>
                  <p className="text-sm text-[var(--muted)]">
                    {f.instituicao} · {f.status}
                  </p>
                </li>
              ))}
            </ul>
            {/* Certificações: começam fechadas; o título já mostra quantas são. */}
            <details className="self-start rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
              <summary className="cursor-pointer font-semibold">
                Ver as {certificacoes.length} certificações{' '}
                <span className="font-normal text-[var(--muted)]">· Scrum, IA na AWS, Python e agilidade</span>
              </summary>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {certificacoes.map((c) => (
                  <li key={c.nome} className="rounded-xl border border-[var(--border)] px-4 py-3">
                    <p className="text-sm font-semibold">{c.nome}</p>
                    <p className="text-xs text-[var(--muted)]">{c.emissor}</p>
                  </li>
                ))}
              </ul>
            </details>
          </div>
        </Secao>

        {/* Estudos em duas listas: o que já comecei e o que vem depois. Os dados vêm de src/data.ts. */}
        <Secao id="estudos" titulo="O que estou estudando">
          <div className="grid gap-4 md:grid-cols-2">
            {(['Agora', 'Depois'] as const).map((fase) => (
              <div key={fase} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h3 className="text-lg font-bold text-[var(--accent)]">{fase}</h3>
                <ul className="mt-3 space-y-3">
                  {/* Mostra só os cursos desta fase. */}
                  {estudosAtuais
                    .filter((e) => e.fase === fase)
                    .map((e) => (
                      <li key={e.nome}>
                        <p className="font-semibold">{e.nome}</p>
                        <p className="text-sm text-[var(--muted)]">
                          {e.onde} · {e.situacao}
                        </p>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </Secao>

        {/* Ferramentas: um cartão por finalidade, com os nomes em texto corrido para ler rápido. */}
        <Secao id="stack" titulo="Ferramentas que uso">
          <ul className="grid gap-4 sm:grid-cols-2">
            {stack.map((g) => (
              <li key={g.grupo} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h3 className="font-bold">{g.grupo}</h3>
                <p className="text-sm text-[var(--muted)]">{g.descricao}</p>
                <p className="mt-3 leading-relaxed">{g.itens.join(' · ')}</p>
              </li>
            ))}
          </ul>
        </Secao>

        <Secao id="contato" titulo="Vamos conversar?">
          <p className="max-w-2xl text-lg leading-relaxed text-[var(--muted)]">
            {perfil.busca} Trabalho 100% remoto. Se fizer sentido para a sua equipe, me escreva: respondo por
            e-mail ou pelo LinkedIn.
          </p>
          <p className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-lg">
            <a href={`mailto:${perfil.email}`} className="min-w-0 break-all font-medium text-[var(--accent)] hover:underline">
              {perfil.email}
            </a>
            <LinkExterno href={perfil.linkedin}>LinkedIn</LinkExterno>
            <LinkExterno href={perfil.github}>GitHub</LinkExterno>
            <LinkExterno href={perfil.instagram}>Instagram 3DroneAssú</LinkExterno>
          </p>
        </Secao>
      </main>

      <footer className="border-t border-[var(--border)] py-8 text-center text-sm text-[var(--muted)]">
        © {new Date().getFullYear()} {perfil.nome} · Feito com React, TypeScript e Tailwind
      </footer>
    </>
  )
}
