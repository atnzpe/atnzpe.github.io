# Arquivo: gerar-imagens-da-foto.py
# Para que serve: a partir de UMA foto, gera todas as imagens do site que mostram o rosto:
#   - foto-gleyson.jpg (topo do portfólio)
#   - favicon.ico e favicon-96.png (ícone da aba do navegador)
#   - icon-192.png e icon-512.png (ícone do site instalado no celular)
#   - og-image.png (imagem que aparece ao compartilhar o link no WhatsApp e no LinkedIn)
# Como usar (precisa do Python com a biblioteca Pillow, que edita imagens):
#   python scripts/gerar-imagens-da-foto.py "C:\caminho\da\foto.jpg"
# Se trocar de foto, ajuste os dois recortes abaixo (RECORTE_RETRATO e RECORTE_ROSTO).

# sys: lê o caminho da foto digitado no comando.
import sys
# Path: monta caminhos de pastas sem depender do Windows ou do Linux.
from pathlib import Path

# Image abre e salva imagens; ImageDraw desenha formas (aqui, círculos).
from PIL import Image, ImageDraw

# Pasta public/ do site, onde ficam as imagens publicadas.
PUBLIC = Path(__file__).resolve().parent.parent / "public"

# Recortes quadrados da foto: (esquerda, topo, direita, base), em pixels.
# Retrato: a foto inteira (a atual tem 600 x 600), com cabeça e ombros.
RECORTE_RETRATO = (0, 0, 600, 600)
# Rosto: bem mais perto, porque o ícone da aba é minúsculo.
RECORTE_ROSTO = (70, 60, 540, 530)

# Laranja do site, usado no anel em volta da foto (vermelho, verde, azul).
LARANJA = (194, 65, 12)


def em_circulo(imagem, tamanho):
    """Recorta a imagem em círculo, com o fundo de fora transparente.

    imagem: recorte quadrado da foto.
    tamanho: largura e altura finais em pixels (ex.: 96).
    Devolve: a imagem redonda.
    """
    # A máscara diz o que aparece (branco) e o que some (preto).
    # É desenhada 4 vezes maior e depois reduzida, para a borda não ficar serrilhada.
    mascara = Image.new("L", (tamanho * 4, tamanho * 4), 0)
    ImageDraw.Draw(mascara).ellipse((0, 0, tamanho * 4 - 1, tamanho * 4 - 1), fill=255)
    # Ajusta a foto ao tamanho pedido.
    redonda = imagem.resize((tamanho, tamanho), Image.LANCZOS).convert("RGBA")
    # Aplica a máscara: fora do círculo fica transparente.
    redonda.putalpha(mascara.resize((tamanho, tamanho), Image.LANCZOS))
    return redonda


def main():
    """Lê a foto indicada no comando e grava todas as imagens em public/."""
    # Sem o caminho da foto não há o que fazer: avisa e para.
    if len(sys.argv) != 2:
        sys.exit("Informe o caminho da foto. Veja o exemplo no topo deste arquivo.")
    # Abre a foto e garante o formato de cor comum (RGB).
    foto = Image.open(sys.argv[1]).convert("RGB")
    # Separa os dois recortes.
    retrato = foto.crop(RECORTE_RETRATO)
    rosto = foto.crop(RECORTE_ROSTO)

    # Foto do topo do portfólio.
    retrato.resize((600, 600), Image.LANCZOS).save(PUBLIC / "foto-gleyson.jpg", quality=90)

    # Ícone da aba: redondo. O .ico guarda vários tamanhos no mesmo arquivo.
    em_circulo(rosto, 96).save(PUBLIC / "favicon-96.png")
    em_circulo(rosto, 256).save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])

    # Ícones do celular: quadrados, porque o próprio celular arredonda os cantos.
    # Usam o recorte mais aberto para o rosto não ser cortado nesse arredondamento.
    for tamanho in (192, 512):
        retrato.resize((tamanho, tamanho), Image.LANCZOS).save(PUBLIC / f"icon-{tamanho}.png")

    # Imagem de compartilhamento: mantém os textos e põe a foto na área livre à direita.
    cartao = Image.open(PUBLIC / "og-image.png").convert("RGBA")
    # Anel laranja (324 px) e, por cima dele, a foto (308 px); os dois têm o mesmo centro.
    anel = em_circulo(Image.new("RGB", (324, 324), LARANJA), 324)
    cartao.alpha_composite(anel, (840, 86))
    cartao.alpha_composite(em_circulo(retrato, 308), (848, 94))
    cartao.convert("RGB").save(PUBLIC / "og-image.png", optimize=True)


# Só executa quando o arquivo é chamado direto pelo comando.
if __name__ == "__main__":
    main()
