# SOBRE SEU TIME...

import time  # Importa a biblioteca para controlar o tempo
import json  # Importa a biblioteca para trabalhar com arquivos JSON
import unicodedata  # Importa a biblioteca para trabalhar com caracteres e acentos
import os  # Importa a biblioteca para verificar arquivos e pastas
import random  # Gera valores aleatórios.
import calendar  # Trabalha com calendários e informações sobre meses e anos.
from datetime import date  # Permite trabalhar com datas.
from pathlib import Path  # Permite trabalhar com caminhos de arquivos e pastas
from reportlab.lib.pagesizes import A4  # Define o tamanho de uma página A4.
from reportlab.pdfgen import canvas  # Permite desenhar e escrever diretamente no PDF.
from reportlab.lib import colors  # Disponibiliza cores para utilizar no PDF.
from reportlab.graphics.barcode.qr import QrCodeWidget  # Permite criar um QR Code.
from reportlab.graphics.shapes import (
    Drawing,
)  # Cria uma área de desenho para organizar elementos gráficos.
from reportlab.graphics import (
    renderPDF,
)  # Permite inserir desenhos gráficos dentro do PDF.

PASTA = Path(__file__).resolve().parent  # Localiza a pasta onde o programa está salvo


def normalizar_texto(texto):  # Função para padronizar o texto digitado pelo usuário
    texto = texto.lower()  # Converte o texto para letras minúsculas
    texto = unicodedata.normalize("NFD", texto)  # Separa os acentos das letras
    texto = "".join(  # Remove os acentos da linha 13 ate a 15
        caractere for caractere in texto if unicodedata.category(caractere) != "Mn"
    )
    texto = texto.strip()  # Remove espaços extras no início e no final
    return texto  # Devolve o texto padronizado


def gerar_codigo(torcedores):
    codigo = f"{random.randint(0, 9999):04d}"

    while any(torcedor.get("CODIGO") == codigo for torcedor in torcedores):
        codigo = f"{random.randint(0, 9999):04d}"

    return codigo


def salvar_carteirinha(
    carteirinha,
):  # Função responsável por salvar a carteirinha do torcedor
    arquivo = (
        PASTA / "Historico de torcedores.json"
    )  # Define o caminho do arquivo de histórico

    if os.path.exists(arquivo):  # Verifica se o arquivo de histórico já existe
        with open(arquivo, "r", encoding="utf-8") as f:  # Abre o arquivo para leitura
            dados = json.load(f)  # Carrega os dados do arquivo JSON
            torcedores = dados[
                "TORCEDORES"
            ]  # Recupera a lista de torcedores cadastrados

    else:  # Cria uma lista vazia caso o arquivo não exista
        torcedores = []

    codigo = f"{random.randint(0, 9999):04d}"
    carteirinha["CODIGO"] = codigo

    torcedores.append(carteirinha)  # Adiciona a nova carteirinha à lista
    total = {  # Organiza o total de torcedores e a lista para salvar
        "🏆 TOTAL DE TORCEDORES CADASTRADOS": len(torcedores),
        "TORCEDORES": torcedores,
    }

    with open(
        arquivo, "w", encoding="utf-8"
    ) as f:  # Abre o arquivo para salvar a lista atualizada
        json.dump(
            total, f, ensure_ascii=False, indent=4
        )  # Salva os dados em JSON, mantendo os acentos e organizando a indentação

    print("\n✅ CARTEIRINHA SALVA COM SUCESSO!")
    print(f"\n🔐 SEU CÓDIGO DA CARTEIRINHA É: {codigo}")


def topstimes_popular():  # Função responsável por calcular o ranking dos times mais populares

    arquivo = (
        PASTA / "Historico de torcedores.json"
    )  # Define o caminho do arquivo de histórico

    with open(arquivo, "r", encoding="utf-8") as f:  # Abre o arquivo para leitura
        dados = json.load(f)  # Carrega os dados salvos no JSON

    torcedores = dados["TORCEDORES"]  # Recupera a lista de torcedores
    if not torcedores:  # Verifica se existem torcedores cadastrados
        print("AINDA NÃO HÁ TORCEDORES CADASTRADOS NO HISTÓRICO ....")
        return

    contagem_times = {}  # Cria um dicionário para contar os torcedores de cada time
    for torcedor in torcedores:  # Percorre todos os torcedores cadastrados
        time = torcedor["TIME"]  # Recupera o nome do time do torcedor

        if time in contagem_times:  # Verifica se o time já está no dicionário
            contagem_times[time] += 1  # Aumenta a contagem do time em um
        else:  # Se o time ainda não estiver no dicionário
            contagem_times[time] = 1  # Registra o time com a contagem inicial de um

    ranking = sorted(
        contagem_times.items(), key=lambda item: item[1], reverse=True
    )  # Ordena os times do mais popular para o menos popular

    dados["==== RANKING DOS TIMES MAIS POPULARES ===="] = (
        []
    )  # Cria uma lista para armazenar o ranking no JSON

    for posicao, (time, quantidade) in enumerate(
        ranking, start=1
    ):  # Percorre o ranking começando pela posição um
        dados["==== RANKING DOS TIMES MAIS POPULARES ===="].append(
            {  # Adiciona os dados de cada time ao ranking da linhas 59 ate 62
                "=== POSIÇÃO ===": posicao,
                "TIME": time,
                "TORCEDORES": quantidade,
            }
        )

    with open(
        arquivo, "w", encoding="utf-8"
    ) as f:  # Abre o arquivo para salvar o ranking atualizado
        json.dump(
            dados, f, ensure_ascii=False, indent=4
        )  # Salva os dados no JSON mantendo acentos e indentação


with open(
    PASTA / "Respostas Sistema Torcedor.json", "r", encoding="utf-8"
) as arquivo:  # Abre o arquivo que contém as respostas sobre os times
    respostas = json.load(arquivo)  # Carrega as respostas do arquivo JSON

# CARREGAR HISTÓRICO DE TORCEDORES

ARQUIVO_HISTORICO = PASTA / "Historico de torcedores.json"

if ARQUIVO_HISTORICO.exists():
    with open(ARQUIVO_HISTORICO, "r", encoding="utf-8") as arquivo:
        dados = json.load(arquivo)

    torcedores = dados.get("TORCEDORES", [])
else:
    torcedores = []

print("""
╔══════════════════════════════════════════════════╗
║              ⚽ SISTEMA DO TORCEDOR ⚽           ║
╚══════════════════════════════════════════════════╝
""")


def tela_de_carregamento(mensagem="🔄 ACESSANDO O SISTEMA...", concluido=True):
    print(f"\n{mensagem}")

    for lf in range(11):
        porcentagem = lf * 10
        barra = "█" * lf + "░" * (10 - lf)

        print(f"\r[{barra}] {porcentagem}%", end="", flush=True)
        time.sleep(0.2)

    print(" ")
    if concluido:
        print("\n✅ CARREGAMENTO CONCLUÍDO!\n")


def busca_concluido(mensagem2="BUSCA CONCLUÍDA!"):
    print("\n🔎 AGUARDE, ESTAMOS BUSCANDO NO SISTEMA...")

    for lf in range(11):
        porcentagem = lf * 10
        barra = "█" * lf + "░" * (10 - lf)

        print(f"\r[{barra}] {porcentagem}%", end="", flush=True)
        time.sleep(0.2)

    print(f"\n\n✅ {mensagem2}\n")


def gerar_pdf(torcedor):

    # DATAS DA CARTEIRINHA
    data_emissao = date.today()
    ano_validade = data_emissao.year + 5

    dia_validade = min(
        data_emissao.day, calendar.monthrange(ano_validade, data_emissao.month)[1]
    )

    data_validade = date(ano_validade, data_emissao.month, dia_validade)

    emissao_formatada = data_emissao.strftime("%d/%m/%Y")
    validade_formatada = data_validade.strftime("%d/%m/%Y")

    # CAMINHO DE SALVAMENTO
    PASTA_DOWNLOADS = Path.home() / "Downloads"
    PASTA_DOWNLOADS.mkdir(exist_ok=True)

    arquivo = PASTA_DOWNLOADS / f"Carteirinha_{torcedor['CODIGO']}.pdf"

    pdf = canvas.Canvas(str(arquivo), pagesize=A4)
    largura, altura = A4

    # IDENTIFICACAO DA VERSAO
    anos_torcida = int(torcedor["ANO DE TORCIDA"])
    nota = float(torcedor["NOTA"])

    # CORES DA CARTEIRINHA
    DOURADO = colors.HexColor("#D4AF37")

    if anos_torcida >= 10:
        FUNDO = colors.HexColor("#121212")
        COR_TEXTO = colors.white

    else:
        FUNDO = colors.white
        COR_TEXTO = colors.HexColor("#222222")

    # FUNDO
    pdf.setFillColor(FUNDO)
    pdf.rect(0, 0, largura, altura, fill=1, stroke=0)

    # BORDA EXTERNA
    pdf.setStrokeColor(DOURADO)
    pdf.setLineWidth(3)
    pdf.rect(25, 25, largura - 50, altura - 50, fill=0, stroke=1)

    # ==================================================
    # FRENTE DA CARTEIRINHA
    # ==================================================

    pdf.setStrokeColor(DOURADO)
    pdf.setLineWidth(2)
    pdf.roundRect(45, 455, largura - 90, 350, 12, fill=0, stroke=1)

    # BANDEIRA DO BRASIL
    pdf.setFillColor(colors.HexColor("#009739"))
    pdf.rect(65, 770, 42, 28, fill=1, stroke=0)

    bandeira = pdf.beginPath()
    bandeira.moveTo(86, 794)
    bandeira.lineTo(103, 784)
    bandeira.lineTo(86, 774)
    bandeira.lineTo(69, 784)
    bandeira.close()

    pdf.setFillColor(colors.HexColor("#FFDF00"))
    pdf.drawPath(bandeira, fill=1, stroke=0)

    pdf.setFillColor(colors.HexColor("#002776"))
    pdf.circle(86, 784, 4, fill=1, stroke=0)

    # TITULO
    pdf.setFillColor(DOURADO)
    pdf.setFont("Helvetica-Bold", 17)
    pdf.drawCentredString(largura / 2, 780, "CARTEIRINHA DO TORCEDOR")

    pdf.setStrokeColor(DOURADO)
    pdf.line(65, 755, largura - 65, 755)

    # CPF NO PDF
    cpf = str(torcedor.get("CPF", "")).strip()
    cpf = "".join(filter(str.isdigit, cpf))

    # INFORMACOES DA FRENTE
    campos = []

    # MOSTRA O CPF SOMENTE SE FOI INFORMADO
    if len(cpf) == 11:
        cpf_exibicao = f"{cpf[:3]}.{cpf[3:6]}.{cpf[6:9]}-{cpf[9:]}"
        campos.append(("CPF", cpf_exibicao))

    campos.extend(
        [
            ("NOME", torcedor["NOME"]),
            ("TIME", torcedor["TIME"]),
            ("DESDE", torcedor["DESDE"]),
            ("CODIGO", torcedor["CODIGO"]),
        ]
    )

    y = 710

    for titulo, valor in campos:

        pdf.setFillColor(DOURADO)
        pdf.setFont("Helvetica-Bold", 12)
        pdf.drawString(70, y, f"{titulo}:")

        pdf.setFillColor(COR_TEXTO)
        pdf.setFont("Helvetica", 12)
        pdf.drawString(155, y, str(valor))

        y -= 43

    # SELO ESPECIAL
    if anos_torcida >= 10 and nota >= 8:

        pdf.setStrokeColor(DOURADO)
        pdf.setLineWidth(3)
        pdf.circle(largura - 105, 620, 43, fill=0, stroke=1)

        pdf.setLineWidth(1)
        pdf.circle(largura - 105, 620, 36, fill=0, stroke=1)

        pdf.setFillColor(DOURADO)
        pdf.setFont("Helvetica-Bold", 7)
        pdf.drawCentredString(largura - 105, 637, "SELO ESPECIAL")

        pdf.setFont("Helvetica-Bold", 9)
        pdf.drawCentredString(largura - 105, 621, "TORCEDOR")
        pdf.drawCentredString(largura - 105, 608, "DESTAQUE")

    # FRASE DA FRENTE
    pdf.setFillColor(DOURADO)
    pdf.setFont("Helvetica-Oblique", 9)

    pdf.drawCentredString(
        largura / 2, 475, "Sua paixao pelo futebol fica registrada aqui!"
    )

    # ==================================================
    # VERSO DA CARTEIRINHA
    # ==================================================

    pdf.setStrokeColor(DOURADO)
    pdf.setLineWidth(2)
    pdf.roundRect(45, 65, largura - 90, 355, 12, fill=0, stroke=1)

    # TITULO DO VERSO
    pdf.setFillColor(DOURADO)
    pdf.setFont("Helvetica-Bold", 18)

    pdf.drawCentredString(largura / 2, 385, "DADOS COMPLEMENTARES")

    pdf.setStrokeColor(DOURADO)
    pdf.line(65, 365, largura - 65, 365)

    # QR CODE
    qr = QrCodeWidget(str(torcedor["CODIGO"]))
    x1, y1, x2, y2 = qr.getBounds()

    tamanho = 90
    escala_x = tamanho / (x2 - x1)
    escala_y = tamanho / (y2 - y1)

    desenho = Drawing(tamanho, tamanho, transform=[escala_x, 0, 0, escala_y, 0, 0])

    desenho.add(qr)

    # FUNDO BRANCO PARA FACILITAR A LEITURA DO QR CODE
    pdf.setFillColor(colors.white)
    pdf.rect(70, 230, 100, 100, fill=1, stroke=0)

    renderPDF.draw(desenho, pdf, 75, 235)

    pdf.setFillColor(DOURADO)
    pdf.setFont("Helvetica-Bold", 9)
    pdf.drawCentredString(120, 220, "QR CODE")

    # INFORMACOES COMPLEMENTARES
    pdf.setFillColor(DOURADO)
    pdf.setFont("Helvetica-Bold", 11)

    pdf.drawString(195, 310, "ANOS DE TORCIDA:")

    pdf.setFillColor(COR_TEXTO)
    pdf.setFont("Helvetica", 11)

    pdf.drawString(325, 310, str(torcedor["ANO DE TORCIDA"]))

    pdf.setFillColor(DOURADO)
    pdf.setFont("Helvetica-Bold", 11)
    pdf.drawString(195, 275, "NOTA:")

    pdf.setFillColor(COR_TEXTO)
    pdf.setFont("Helvetica", 11)
    pdf.drawString(245, 275, f"{torcedor['NOTA']}/10")

    pdf.setFillColor(DOURADO)
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawString(195, 240, "DATA DE EMISSAO:")

    pdf.setFillColor(COR_TEXTO)
    pdf.setFont("Helvetica", 10)
    pdf.drawString(315, 240, emissao_formatada)

    pdf.setFillColor(DOURADO)
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawString(195, 210, "DATA DE VALIDADE:")

    pdf.setFillColor(COR_TEXTO)
    pdf.setFont("Helvetica", 10)
    pdf.drawString(315, 210, validade_formatada)

    # IDENTIFICACAO DO SISTEMA
    pdf.setStrokeColor(DOURADO)
    pdf.line(65, 185, largura - 65, 185)

    pdf.setFillColor(DOURADO)
    pdf.setFont("Helvetica-Bold", 11)

    pdf.drawCentredString(largura / 2, 165, "SISTEMA DO TORCEDOR")

    # FRASE DO VERSO
    pdf.setFont("Helvetica-Oblique", 9)

    pdf.drawCentredString(
        largura / 2, 130, "Sua paixao pelo futebol fica registrada aqui!"
    )

    # OBSERVACOES DO DOCUMENTO
    pdf.setFillColor(DOURADO)
    pdf.setFont("Helvetica-Bold", 7)

    pdf.drawCentredString(
        largura / 2, 100, "DOCUMENTO VALIDO EM TODO O TERRITORIO NACIONAL"
    )
    pdf.setFont("Helvetica-Oblique", 7)
    pdf.drawCentredString(largura / 2, 87, "PARA IDENTIFICACAO NO SISTEMA DO TORCEDOR.")
    pdf.drawCentredString(largura / 2, 74, "NAO SUBSTITUI DOCUMENTOS OFICIAIS.")
    pdf.setFont("Helvetica-Oblique", 6)
    pdf.drawCentredString(
        largura / 2, 69, "O SELO ESPECIAL E EXCLUSIVO PARA TORCEDORES DE VERDADE."
    )

    # SALVAR PDF
    pdf.save()

    print(f"\n✅ PDF BAIXADO COM SUCESSO!: {arquivo}")


while True:
    print("\n" + "=" * 40)
    print("⚽ BEM-VINDO AO SISTEMA DO TORCEDOR! ⚽")
    print("=" * 40)

    print("\nO Que você deseja:\n")
    print("1 - 🪪  Criar uma nova carteirinha")
    print("2 - 📂 Acessar carteirinha existente")
    print("3 - 🚪 SAIR")
    print(" ")
    print("=" * 40)

    opção = input("\nEscolha uma opção: ")

    if opção == "1":
        print("\n=== NOVA CARTEIRINHA ===")
        P1 = input("\nQUAL SEU NOME: ").strip().upper()
        P2 = input("QUAL É O SEU TIME QUE VOCÊ TORCE: ").strip().upper()

        time_digitado = normalizar_texto(
            P2
        )  # Padroniza a resposta digitada pelo usuário

        respostas_invalidas = [  # Padroniza as respostas cadastradas no JSON da linha 95 ate 97
            normalizar_texto(frase)
            for frase in respostas["nao_sei"] + respostas["nao_tem_time"]
        ]
        if (
            time_digitado in respostas_invalidas
        ):  # Verifica se a resposta corresponde a uma frase cadastrada
            print("\nAGUARDE...")

            for i in range(11):
                barra = "█" * i + "░" * (10 - i)
                print(f"\r[{barra}] {i * 10}%", end="")
                time.sleep(0.2)

            print("\n________________________________________________________")

            print("\nCARACA QUE TIPO DE TORCEDOR É ESSE... SEU CORNO(A)! 🤨")
            exit()

        else:
            P3 = int(input("DESDE DE QUANDO VOCÊ COMEÇOU ACOMPANHAR: "))
            anos = 2026 - P3

            print("\nAGUARDE...")

        for i in range(
            11
        ):  # Repete o bloco de código 11 vezes, com i variando de 0 até 10
            barra = "█" * i + "░" * (
                10 - i
            )  # Cria a barra de progresso: adiciona blocos preenchidos e completa com blocos vazios
            print(
                f"\r[{barra}] {i * 10}%", end=""
            )  # Mostra a barra e a porcentagem na mesma linha do terminal
            time.sleep(0.2)  # Aguarda 0,2 segundo antes de avançar para a próxima etapa

        print("\n_____________________________________________________________")

        mensagem = f"\nCaraca {P1}!, Você torce para o {P2} há {anos} anos! 😉"
        print(mensagem)

        print("\n_____________________________________________________________")

        nota = int(input("\nDE 0 A 10, QUAL NOTA VOCÊ DARIA COMO TORCEDOR? "))

        while nota < 0 or nota > 10:
            print("\nAGUARDE...")

            for i in range(11):
                barra = "█" * i + "░" * (10 - i)
                print(f"\r[{barra}] {i * 10}%", end="")
                time.sleep(0.2)

            print("\n_____________________________________________________________")
            print("\nNOTA INVÁLIDA! DIGITE UM NÚMERO ENTRE 0 E 10!")
            nota = int(input("\nDIGITE A NOTA NOVAMENTE: "))
        if nota >= 5 and nota <= 6:
            print("\nAGUARDE...")

            for i in range(11):
                barra = "█" * i + "░" * (10 - i)
                print(f"\r[{barra}] {i * 10}%", end="")
                time.sleep(0.2)

            print("\n_____________________________________________________________")
            print("\nE NE!... DAR POR GASTO KKK 🤨!")

        elif nota <= 4:
            print("\nAGUARDE...")

            for i in range(11):
                barra = "█" * i + "░" * (10 - i)
                print(f"\r[{barra}] {i * 10}%", end="")
                time.sleep(0.2)

            print("\n_____________________________________________________________")
            print("\nFALSO TORCEDOR(A) kkkkk! 😂⚽")

        else:
            print("\nAGUARDE...")

            for i in range(11):
                barra = "█" * i + "░" * (10 - i)
                print(f"\r[{barra}] {i * 10}%", end="")
                time.sleep(0.2)

            print("\n_____________________________________________________________")
            print("\nTORCEDOR(A) DE VERDADE! 🔥⚽")

        while True:

            print("\nDESEJA INFORMAR SEU CPF? (S/N):")
            print(
                "\n⚠️ O CPF SERÁ UTILIZADO PARA RECUPERAR SUA CARTEIRINHA CASO ESQUEÇA O CÓDIGO."
            )
            print(
                "⚠️ CASO NÃO INFORME O CPF, NÃO SERÁ POSSÍVEL RECUPERAR A CARTEIRINHA POR ESSE MEIO."
            )

            CPF = input("\nSUA RESPOSTA: ").strip().lower()

            if CPF == "s":

                while True:

                    CPF = input("\nDIGITE SEU CPF: ").strip()

                    if len(CPF) != 11 or not CPF.isdigit():
                        print("\n❌ CPF INVÁLIDO! DIGITE OS 11 NÚMEROS.")
                        continue

                    cpf_ja_cadastrado = any(
                        torcedor.get("CPF", "") == CPF for torcedor in torcedores
                    )

                    if cpf_ja_cadastrado:

                        print("\n❌ ESTE CPF JÁ ESTÁ CADASTRADO NO SISTEMA!")
                        print("DIGITE OUTRO CPF:")
                        continue

                    break

                break

            elif CPF == "n":

                CPF = ""

                print("\n" + "⚠️ AVISO:".center(50))
                print("O CPF SERIA UM MEIO DE RECUPERAÇÃO!".center(50))
                print("SEM ELE, VOCÊ TERÁ QUE CRIAR OUTRA CARTEIRINHA.".center(50))

                break

            else:
                print("\n⚠️ DIGITE S OU N!")

        tela_de_carregamento("🔄 FINALIZANDO O CADASTRO DA CARTEIRINHA...")

        print(f"""
                  
            ╔══════════════════════════════════════╗
            ║        ⚽ CARTEIRINHA  🇧🇷            ║
            ╠══════════════════════════════════════╣
            ║ Nome: {P1}                        
            ║ Time: {P2}                                
            ║ Desde: {P3}                       
            ║ Anos de torcida: {anos}                      
            ║ Nota de torcedor: {nota}/10
            ║ CPF: {f"***.***.***-{CPF[-2:]}" if CPF else "NÃO INFORMADO"}
            ╚══════════════════════════════════════╝
            """)

        salvar = input("\nDESEJA SALVAR SUA CARTEIRINHA? (S/N): ").strip().lower()

        if salvar == "s":
            # S - Pra salvar no Historico ✅
            carteirinha = {  # N - Pra não salvar no Historico 🛑
                "NOME": P1,
                "TIME": P2,
                "DESDE": P3,
                "ANO DE TORCIDA": anos,
                "NOTA": nota,
                "CPF": CPF,
            }
            print("\n⏳ SALVANDO SUA CARTEIRINHA...")

            for i in range(11):
                barra = "█" * i + "░" * (10 - i)
                print(f"\r[{barra}] {i * 10}%", end="")
                time.sleep(0.2)

            print("\n")

            salvar_carteirinha(carteirinha)

            with open(ARQUIVO_HISTORICO, "r", encoding="utf-8") as arquivo:
                dados = json.load(arquivo)

            torcedores = dados.get("TORCEDORES", [])
            topstimes_popular()

        elif salvar == "n":
            print("\nℹ️  CARTEIRINHA NÃO SALVA!")

        else:
            print("⚠️ OPÇÃO INVÁLIDA! CARTEIRINHA NÃO SALVA.")

        resposta = input("\nDeseja cadastrar outro torcedor? (S/N): ").strip().lower()

        if resposta == "n":
            break

        # S → repetir 🔄
        # N → encerrar 🛑

    elif opção == "2":

        while True:

            encontrado = False

            print("\n=== 🔄 CARREGANDO O ACESSO AO SISTEMA ===")
            tela_de_carregamento()

            for tentativa_codigo in range(1, 4):

                codigo_digitado = input(
                    "\nDIGITE O CÓDIGO DA SUA CARTEIRINHA: "
                ).strip()

                for torcedor in torcedores:

                    if torcedor.get("CODIGO") == codigo_digitado:
                        encontrado = True

                        tela_de_carregamento(
                            "🔎 AGUARDE, ESTAMOS EM BUSCA DA SUA CARTEIRINHA...",
                            concluido=False,
                        )

                        print("\n✅ CARTEIRINHA ENCONTRADA!")
                        print(f"CÓDIGO: {torcedor['CODIGO']}")
                        print(" ")

                        print("╔══════════════════════════════════╗")
                        print("║       ⚽ CARTEIRINHA 🇧🇷          ║")
                        print("╠══════════════════════════════════╣")
                        print(f"║ Nome: {torcedor['NOME']}")
                        print(f"║ Time: {torcedor['TIME']}")
                        print(f"║ Desde: {torcedor['DESDE']}")
                        print(f"║ Anos de torcida: {torcedor['ANO DE TORCIDA']}")
                        print(f"║ Nota de torcedor: {torcedor['NOTA']}/10")

                        if torcedor.get("CPF"):
                            cpf = torcedor["CPF"]
                            print(f"║ CPF: ***.***.***-{cpf[-2:]}")
                        else:
                            print("║ CPF: NÃO INFORMADO")

                        print("╚══════════════════════════════════╝")

                        while True:

                            print("\nO QUE DESEJA FAZER AGORA?")
                            print("\n1 - 📃 BAIXAR CARTEIRINHA EM PDF")
                            print("2 - 🏠 VOLTAR AO MENU INICIAL")
                            print("3 - 🚪 FECHAR O PROGRAMA")

                            escolha = input("\nESCOLHA UMA OPÇÃO: ").strip()

                            if escolha == "1":

                                tela_de_carregamento(
                                    "📃 BAIXANDO SUA CARTEIRINHA EM PDF..."
                                )
                                concluido = False
                                gerar_pdf(torcedor)

                                while True:

                                    print("\nO QUE DESEJA  FAZER AGORA ?")
                                    print("\n 1 - 🏠 VOLTAR AO MENU INICIAL")
                                    print("2 - 🚪 FECHAR O PROGRAMA")

                                    escolhe = input("\nESCOLHE UMA OPÇÃO: ").strip()

                                    if escolha == "1":
                                        break

                                    elif escolha == "2":
                                        print("\n👋 ENCERRANDO O SISTEMA...")

                                        for segundos in range(5, 0, -1):
                                            print(f"{segundos}...", end="", flush=True)
                                            time.sleep(1)

                                        print("\n\n ✅ SISTEMA ENCERRADO!")
                                        exit()

                                    else:
                                        print("\n⚠️ OPÇÃO INVÁLIDA! ESCOLHA 1 OU 2")

                                break

                            elif escolha == "2":
                                break

                            elif escolha == "3":
                                print("\n👋 ENCERRANDO O SISTEMA...")

                                for segundos in range(5, 0, -1):
                                    print(f"{segundos}...", end="", flush=True)
                                    time.sleep(1)

                                print("\n\n✅ SISTEMA ENCERRADO!")
                                exit()

                        break

                if encontrado:
                    break

                if tentativa_codigo < 4:
                    tela_de_carregamento("🔄 VERIFICANDO CÓDIGO...", concluido=False)
                    print("\n❌ CÓDIGO INVÁLIDO! TENTE NOVAMENTE!")

            if encontrado:
                break

            # PERGUNTAR SE ESQUECEU O CÓDIGO
            while True:
                print("\n❕ESTAR TENDO PROBLEMAS EM ENTRAR?")
                esqueceu = input("ESQUECEU O CÓDIGO? (S/N): ").strip().lower()

                if esqueceu == "s" or esqueceu == "n":
                    break

                else:
                    print("\n⚠️ DIGITE S OU N!")

            if esqueceu == "s":

                recuperado = False

                for tentativa in range(1, 4):

                    cpf_digitado = input(
                        f"\nDIGITE O CPF CADASTRADO ({tentativa}/3): "
                    ).strip()

                    for torcedor in torcedores:

                        if (
                            torcedor.get("CPF", "") == cpf_digitado
                            and cpf_digitado != ""
                        ):
                            tela_de_carregamento("🔍 PROCURANDO NO SISTEMA...")
                            concluido = False

                            recuperado = True

                            print("\n✅ CARTEIRINHA ENCONTRADA!")
                            print(f"CÓDIGO: {torcedor['CODIGO']}")
                            print(" ")

                            print("╔══════════════════════════════════╗")
                            print("║       ⚽ CARTEIRINHA 🇧🇷          ║")
                            print("╠══════════════════════════════════╣")
                            print(f"║ Nome: {torcedor['NOME']}")
                            print(f"║ Time: {torcedor['TIME']}")
                            print(f"║ Desde: {torcedor['DESDE']}")
                            print(f"║ Anos de torcida: {torcedor['ANO DE TORCIDA']}")
                            print(f"║ Nota de torcedor: {torcedor['NOTA']}/10")

                            if torcedor.get("CPF"):
                                cpf = torcedor["CPF"]
                                print(f"║ CPF: ***.***.***-{cpf[-2:]}")
                            else:
                                print("║ CPF: NÃO INFORMADO")

                            print("╚══════════════════════════════════╝")

                            while True:

                                print("\nO QUE DESEJA FAZER AGORA?")
                                print("\n1 - 📃 BAIXAR CARTEIRINHA EM PDF")
                                print("2 - 🏠 VOLTAR AO MENU INICIAL")
                                print("3 - 🚪 FECHAR O PROGRAMA")

                                escolha = input("\nESCOLHA UMA OPÇÃO: ").strip()

                                if escolha == "1":

                                    tela_de_carregamento(
                                        "📃 BAIXANDO SUA CARTEIRINHA EM PDF..."
                                    )
                                    concluido = False

                                    gerar_pdf(torcedor)

                                    while True:

                                        print("\nO QUE DESEJA FAZER AGORA!")
                                        print("\n1 - 🏠 VOLTAR AO MENU INICIAL")
                                        print("2 - 🚪 FECHAR O PROGRAMA")

                                        escolha = input("\nESCOLHA UMA OPÇÃO: ").strip()

                                        if escolha == "1":
                                            break

                                        elif escolha == "2":
                                            print("\n👋 ENCERRANDO O SISTEMA...")

                                            for segundos in range(5, 0, -1):
                                                print(
                                                    f"{segundos}...", end="", flush=True
                                                )
                                                time.sleep(1)

                                                print("\n\n✅ SISTEMA ENCERRADO!")
                                                exit()

                                        else:
                                            print("\n⚠️ OPÇÃO INVÁLIDA! ESCOLHA 1 OU 2")

                                    break

                                elif escolha == "3":
                                    print("\n👋  ENCERRANDO O SISTEMA...")

                                    for segundos in range(5, 0, -1):
                                        print(f"{segundos}...", end="", flush=True)
                                        time.sleep(1)

                                    print("\n\n✅  SISTEMA ENCERRADO!")
                                    exit()

                                else:
                                    print("\n⚠️  OPÇÃO INVÁLIDA! ESCOLHA 1 OU 2.")

                            break

                    if recuperado:
                        break

                    else:
                        if tentativa == 1:
                            tela_de_carregamento(
                                "🔁 VERIFICANDO CPF...", concluido=False
                            )
                        else:
                            tela_de_carregamento(
                                "🔁 VERIFICANDO CPF NOVAMENTE...", concluido=False
                            )

                        if tentativa < 3:
                            print("\n❌ CPF NÃO ENCONTRADO! TENTE NOVAMENTE....")

                if recuperado:
                    break

                else:
                    print("\n🚫 TENTATIVAS CHEGARAM AO LIMITE!")
                    print("\n🏠 VOLTANDO AO MENU PRINCIPAL...")

                    for segundos in range(5, 0, -1):
                        print(f"{segundos}...", end="", flush=True)
                        time.sleep(1)

                    print("\n\n🏠 RETORNANDO AO MENU...")
                    break

            elif esqueceu == "n":

                while True:
                    print("\nO QUE DESEJA FAZER?")
                    print("\n1 - 🔁 TENTAR NOVAMENTE")
                    print("2 - 🚪 FECHAR O PROGRAMA")

                    escolha = input("\nESCOLHA UMA OPÇÃO: ").strip()

                    if escolha == "1":
                        break

                    elif escolha == "2":
                        exit()

                    else:
                        print("\n⚠️ OPÇÃO INVÁLIDA! ESCOLHA 1 OU 2.")

                continue

    elif opção == "3":
        print("\n Saindo do Sistema do Torcedor...")
        break

    else:
        print("\n🚫 Opção inválida! Tente novamente...")
