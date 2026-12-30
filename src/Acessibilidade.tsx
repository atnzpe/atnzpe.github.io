// Arquivo: Acessibilidade.tsx
// Para que serve: botão "Acessibilidade" do topo e o painel que ele abre. O visitante ajusta a leitura
// (tamanho do texto, contraste, espaçamento, links e movimento) e a escolha fica guardada só no aparelho dele.
// Como funciona: cada ajuste vira um atributo na tag <html> (ex.: data-contraste="sim");
// as regras visuais de cada atributo estão no fim do arquivo index.css.
import { useEffect, useRef, useState } from 'react'

// Nome da "gaveta" do navegador (localStorage) onde as escolhas ficam guardadas.
const CHAVE = 'acessibilidade'
// Tamanhos de texto possíveis, em porcentagem do normal.
const TAMANHOS = [100, 115, 130, 150]

// Ajustes de ligar e desligar: o nome do atributo e o texto que aparece no painel.
const OPCOES = [
  { id: 'contraste', rotulo: 'Alto contraste' },
  { id: 'espacamento', rotulo: 'Mais espaço entre letras e linhas' },
  { id: 'links', rotulo: 'Sublinhar os links' },
  { id: 'movimento', rotulo: 'Reduzir movimento' },
] as const

// Formato das escolhas: tamanho = porcentagem do texto; ligados = nomes dos ajustes ativos.
type Escolhas = { tamanho: number; ligados: string[] }
// Ponto de partida: a página como ela é, sem nenhum ajuste.
const PADRAO: Escolhas = { tamanho: 100, ligados: [] }

// Lê as escolhas guardadas. Devolve o padrão se não houver nada, ou se o conteúdo guardado for inválido.
function lerEscolhas(): Escolhas {
  try {
    const guardado = JSON.parse(localStorage.getItem(CHAVE) ?? 'null')
    // Confere cada campo: valor desconhecido é ignorado, para um dado estranho nunca quebrar a página.
    return {
      tamanho: TAMANHOS.includes(guardado?.tamanho) ? guardado.tamanho : 100,
      ligados: OPCOES.map((o) => o.id).filter((id) => Array.isArray(guardado?.ligados) && guardado.ligados.includes(id)),
    }
  } catch {
    // Navegador que bloqueia o armazenamento cai aqui: a página segue normal.
    return PADRAO
  }
}

// Aplica as escolhas na tag <html>, para valerem na página inteira. Não devolve nada.
function aplicar({ tamanho, ligados }: Escolhas) {
  const html = document.documentElement
  // Os tamanhos do site são relativos a este valor; mudando aqui, tudo cresce junto.
  html.style.fontSize = tamanho === 100 ? '' : `${tamanho}%`
  // Liga ou desliga o atributo de cada ajuste.
  OPCOES.forEach(({ id }) => html.toggleAttribute(`data-${id}`, ligados.includes(id)))
}

export function Acessibilidade() {
  // Guarda se o painel está aberto.
  const [aberto, setAberto] = useState(false)
  // Guarda as escolhas atuais do visitante.
  const [escolhas, setEscolhas] = useState<Escolhas>(PADRAO)
  // Referência ao botão, para devolver o foco a ele quando o painel fecha pela tecla Esc.
  const botao = useRef<HTMLButtonElement>(null)

  // Ao abrir a página, recupera e aplica o que o visitante escolheu na última visita.
  useEffect(() => {
    const guardadas = lerEscolhas()
    setEscolhas(guardadas)
    aplicar(guardadas)
  }, [])

  // Troca as escolhas: mostra no painel, aplica na página e guarda no aparelho.
  function mudar(novas: Escolhas) {
    setEscolhas(novas)
    aplicar(novas)
    try {
      localStorage.setItem(CHAVE, JSON.stringify(novas))
    } catch {
      // Sem permissão para guardar: o ajuste vale só nesta visita.
    }
  }

  // Liga o ajuste se estiver desligado; desliga se estiver ligado. id = nome do ajuste (ex.: 'contraste').
  function alternar(id: string) {
    const ligados = escolhas.ligados.includes(id) ? escolhas.ligados.filter((x) => x !== id) : [...escolhas.ligados, id]
    mudar({ ...escolhas, ligados })
  }

  // Posição do tamanho atual na lista; serve para ir ao anterior ou ao próximo.
  const posicao = TAMANHOS.indexOf(escolhas.tamanho)
  // Aparência comum dos botões do painel. min-h-11 = 44 px, tamanho confortável para o dedo.
  const estiloBotao = 'min-h-11 rounded-lg border border-[var(--border)] px-4 font-semibold disabled:opacity-60'

  return (
    <div
      // Em telas maiores o painel se alinha ao botão; no celular, à largura do topo.
      className="sm:relative"
      onKeyDown={(evento) => {
        // Esc fecha o painel e devolve o foco ao botão; outras teclas seguem normais.
        if (evento.key === 'Escape' && aberto) {
          setAberto(false)
          botao.current?.focus()
        }
      }}
    >
      <button
        ref={botao}
        type="button"
        aria-expanded={aberto}
        aria-controls="painel-acessibilidade"
        onClick={() => setAberto(!aberto)}
        className="min-h-11 rounded-lg border border-[var(--border)] px-3 text-sm font-semibold hover:border-[var(--accent)]"
      >
        Acessibilidade
      </button>

      {aberto && (
        <section
          id="painel-acessibilidade"
          aria-label="Ajustes de acessibilidade"
          className="absolute inset-x-4 top-full mt-2 max-h-[75vh] sm:left-auto sm:right-0 sm:w-80 overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl"
        >
          <p className="font-semibold">Tamanho do texto</p>
          <div className="mt-2 flex items-center gap-2">
            {/* Fica desativado quando já está no menor tamanho. */}
            <button type="button" className={estiloBotao} disabled={posicao === 0} aria-label="A− Diminuir o texto" onClick={() => mudar({ ...escolhas, tamanho: TAMANHOS[posicao - 1] })}>
              A−
            </button>
            {/* aria-live faz o leitor de tela falar o novo tamanho. */}
            <span aria-live="polite" className="flex-1 text-center">{escolhas.tamanho}%</span>
            {/* Fica desativado quando já está no maior tamanho. */}
            <button type="button" className={estiloBotao} disabled={posicao === TAMANHOS.length - 1} aria-label="A+ Aumentar o texto" onClick={() => mudar({ ...escolhas, tamanho: TAMANHOS[posicao + 1] })}>
              A+
            </button>
          </div>

          {/* Uma caixa de marcar para cada ajuste da lista OPCOES. */}
          <ul className="mt-4">
            {OPCOES.map(({ id, rotulo }) => (
              <li key={id}>
                <label className="flex min-h-11 cursor-pointer items-center gap-3">
                  <input type="checkbox" className="h-5 w-5 shrink-0 accent-[var(--accent)]" checked={escolhas.ligados.includes(id)} onChange={() => alternar(id)} />
                  {rotulo}
                </label>
              </li>
            ))}
          </ul>

          <button type="button" className={`${estiloBotao} mt-4 w-full`} onClick={() => mudar(PADRAO)}>
            Voltar ao normal
          </button>
          <p className="mt-3 text-sm text-[var(--muted)]">Para tradução em Libras, use o botão azul das mãos, na lateral da tela.</p>
        </section>
      )}
    </div>
  )
}
