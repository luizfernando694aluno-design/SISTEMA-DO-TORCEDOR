from werkzeug.security import generate_password_hash, check_password_hash
from flask import Flask, render_template, request, session, send_file, url_for, jsonify
from pathlib import Path
from io import BytesIO
from playwright.async_api import async_playwright
from urllib.parse import quote
from urllib.request import Request, urlopen
from urllib.error import URLError, HTTPError
from datetime import date, datetime
from datetime import timedelta
import asyncio
import json
import random
import re
import base64
import qrcode
import secrets
import string
import os

# ==========================================
# CONFIGURAÇÕES DO SISTEMA
# ==========================================

app = Flask(__name__)

app.secret_key = os.environ.get("SECRET_KEY")

if not app.secret_key:
    raise RuntimeError("Configure a variável de ambiente SECRET_KEY.")

PASTA = Path(__file__).resolve().parent

app.config["MAX_CONTENT_LENGTH"] = 5 * 1024 * 1024

ARQUIVO_HISTORICO = PASTA / "HISTORICO TORCEDORES.json"

PASTA_FOTOS = PASTA / "static" / "fotos"

PASTA_FOTOS.mkdir(parents=True, exist_ok=True)

print("ARQUIVO UTILIZADO:", ARQUIVO_HISTORICO)


# ==========================================
# FORMATOS DE FOTO PERMITIDOS
# ==========================================

FORMATOS_FOTO = {
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".png": "image/png",
    ".webp": "image/webp",
}


# ==========================================
# CARREGAR HISTÓRICO
# ==========================================


def carregar_historico():

    with open(ARQUIVO_HISTORICO, "r", encoding="utf-8") as arquivo:
        return json.load(arquivo)


def salvar_historico(historico):
    with open(ARQUIVO_HISTORICO, "w", encoding="utf-8") as arquivo:
        json.dump(historico, arquivo, ensure_ascii=False, indent=4)


def obter_contas(historico):

    contas_antigas = historico.get("CONTAS", {})

    # Se já for dicionário, mantém a estrutura
    if isinstance(contas_antigas, dict):
        historico["CONTAS"] = contas_antigas
        return contas_antigas

    # Converter contas antigas que estavam em lista
    contas_novas = {}

    if isinstance(contas_antigas, list):

        for conta in contas_antigas:

            cpf = cpf_limpo(conta.get("CPF", ""))

            if cpf:
                contas_novas[cpf] = conta

    historico["CONTAS"] = contas_novas

    return contas_novas


def cpf_limpo(valor):
    return re.sub(r"\D", "", valor or "")


# ==========================================
# GERAR CHAVE DE RECUPERAÇÃO
# ==========================================


def gerar_chave_recuperacao():

    caracteres = string.ascii_uppercase + string.digits

    parte1 = "".join(secrets.choice(caracteres) for _ in range(4))
    parte2 = "".join(secrets.choice(caracteres) for _ in range(4))
    parte3 = "".join(secrets.choice(caracteres) for _ in range(4))

    return f"ST-{parte1}-{parte2}-{parte3}"


# ==========================================
# GERAR CÓDIGO DO TORCEDOR
# ==========================================


def gerar_codigo(torcedores):

    codigo = f"{random.randint(0, 9999):04d}"

    while any(torcedor.get("CODIGO") == codigo for torcedor in torcedores):
        codigo = f"{random.randint(0, 9999):04d}"

    return codigo


# ==========================================
# CALCULAR VALIDADE DA CARTEIRINHA
# ==========================================


def calcular_datas_carteirinha():

    emissao = date.today()

    mes = emissao.month + 3
    ano = emissao.year

    if mes > 12:
        mes -= 12
        ano += 1

    validade = date(ano, mes, min(emissao.day, 28))

    return (emissao.strftime("%d/%m/%Y"), validade.strftime("%d/%m/%Y"))


# ==========================================
# SALVAR FOTO DO TORCEDOR
# ==========================================


def salvar_foto(foto, codigo):

    if not foto or not foto.filename:
        raise ValueError("A foto é obrigatória!")

    extensao = Path(foto.filename).suffix.lower()

    if extensao not in FORMATOS_FOTO:
        raise ValueError("Formato inválido. Utilize JPG, JPEG, PNG ou WEBP.")

    tipo_esperado = FORMATOS_FOTO[extensao]

    if foto.mimetype != tipo_esperado:
        raise ValueError("O tipo do arquivo não corresponde à imagem enviada.")

    conteudo = foto.read()

    if not conteudo:
        raise ValueError("A imagem enviada está vazia.")

    if len(conteudo) > 4 * 1024 * 1024:
        raise ValueError("A foto deve ter no máximo 4 MB.")

    # Verificar assinatura real do arquivo
    assinaturas = {
        ".jpg": (b"\xff\xd8\xff",),
        ".jpeg": (b"\xff\xd8\xff",),
        ".png": (b"\x89PNG\r\n\x1a\n",),
        ".webp": (b"RIFF",),
    }

    if not any(conteudo.startswith(assinatura) for assinatura in assinaturas[extensao]):
        raise ValueError("O arquivo enviado não é uma imagem válida.")

    if extensao == ".webp" and conteudo[8:12] != b"WEBP":
        raise ValueError("O arquivo WEBP não é válido.")

    PASTA_FOTOS.mkdir(parents=True, exist_ok=True)

    nome_arquivo = f"{codigo}{extensao}"

    caminho_foto = PASTA_FOTOS / nome_arquivo

    with open(caminho_foto, "wb") as arquivo:
        arquivo.write(conteudo)

    return f"fotos/{nome_arquivo}"


# ==========================================
# GERAR QR CODE
# ==========================================
# ==========================================
# GERAR QR CODE COM LINK DA CARTEIRINHA
# ==========================================


def gerar_qrcode(torcedor):

    codigo = torcedor["CODIGO"]

    # Criar endereço da página de consulta
    link = url_for("consultar_carteirinha", codigo=codigo, _external=True)

    pasta_qr = PASTA / "static" / "qrcodes"
    pasta_qr.mkdir(parents=True, exist_ok=True)

    imagem = qrcode.make(link)

    caminho = pasta_qr / f"{codigo}.png"
    imagem.save(caminho)

    return f"qrcodes/{codigo}.png"


# ==========================================
# GERAR PDF DA CARTEIRINHA
# ==========================================


def gerar_pdf(torcedor, qr_code, data_emissao, data_validade):

    async def criar_pdf():

        async with async_playwright() as p:

            navegador = await p.chromium.launch()

            try:

                pagina = await navegador.new_page()

                caminho_qr = PASTA / "static" / qr_code

                if not caminho_qr.exists():
                    raise FileNotFoundError(f"QR Code não encontrado: {caminho_qr}")

                with open(caminho_qr, "rb") as imagem:

                    qr_base64 = base64.b64encode(imagem.read()).decode("utf-8")

                # FOTO DO TORCEDOR

                # FOTO DO TORCEDOR
                foto_base64 = None

                if torcedor.get("FOTO"):
                    caminho_foto = PASTA / "static" / torcedor["FOTO"]

                    if caminho_foto.exists():
                        extensao = caminho_foto.suffix.lower()
                        tipo = FORMATOS_FOTO.get(extensao, "image/jpeg")

                        with open(caminho_foto, "rb") as imagem:
                            foto_conteudo = base64.b64encode(imagem.read()).decode(
                                "utf-8"
                            )

                        foto_base64 = f"data:{tipo};base64,{foto_conteudo}"

                # CONVERTER ESCUDO PARA BASE64
                escudo_base64 = None
                escudo_url = torcedor.get("ESCUDO")

                print("TIME NO PDF:", torcedor.get("TIME"))
                print("ESCUDO NO PDF:", escudo_url)

                if escudo_url and escudo_url.startswith("https://r2.thesportsdb.com/"):
                    try:
                        requisicao = Request(
                            escudo_url,
                            headers={"User-Agent": "SistemaDoTorcedor/1.0"},
                        )

                        with urlopen(requisicao, timeout=10) as resposta:
                            imagem = resposta.read(2 * 1024 * 1024 + 1)

                            if len(imagem) <= 2 * 1024 * 1024:
                                tipo = resposta.headers.get_content_type()

                                if tipo in (
                                    "image/png",
                                    "image/jpeg",
                                    "image/webp",
                                ):
                                    imagem_base64 = base64.b64encode(imagem).decode(
                                        "utf-8"
                                    )

                                    escudo_base64 = (
                                        f"data:{tipo};base64,{imagem_base64}"
                                    )

                    except Exception as erro:
                        print("ERRO AO CARREGAR ESCUDO PARA PDF:", erro)

                print("ESCUDO BASE64 GERADO:", bool(escudo_base64))

                html = render_template(
                    "carteirinha_pdf.html",
                    torcedor=torcedor,
                    qr_code=f"data:image/png;base64,{qr_base64}",
                    foto_base64=foto_base64,
                    escudo_base64=escudo_base64,
                    data_emissao=data_emissao,
                    data_validade=data_validade,
                )

                await pagina.set_content(html, wait_until="networkidle", timeout=30000)

                await pagina.emulate_media(media="print")

                await pagina.locator(".qr-carteirinha").wait_for()

                await pagina.locator(".qr-carteirinha").evaluate("""
                    img => new Promise((resolve, reject) => {

                        if (img.complete && img.naturalWidth > 0) {
                            resolve();
                        } else {

                            img.onload = () => resolve();

                            img.onerror = () =>
                                reject(
                                    new Error("Falha ao carregar QR Code.")
                                );
                        }
                    })
                """)

                await pagina.evaluate("document.fonts.ready")

                conteudo = await pagina.pdf(
                    format="A4",
                    landscape=True,
                    print_background=True,
                    prefer_css_page_size=True,
                    margin={"top": "0", "bottom": "0", "left": "0", "right": "0"},
                )

                return conteudo

            finally:

                await navegador.close()

    conteudo_pdf = asyncio.run(criar_pdf())

    arquivo = BytesIO(conteudo_pdf)

    arquivo.seek(0)

    return arquivo


# ==========================================
# PÁGINA INICIAL
# ==========================================


@app.route("/")
def inicio():
    arquivo_historico = PASTA / "HISTORICO TORCEDORES.json"

    ranking_contagem = {}

    if arquivo_historico.exists():
        try:
            with open(arquivo_historico, "r", encoding="utf-8") as arquivo:
                dados = json.load(arquivo)

            for torcedor in dados.get("TORCEDORES", []):
                nome_time = torcedor.get("TIME", "").strip().upper()

                if not nome_time:
                    continue

                if nome_time not in ranking_contagem:
                    ranking_contagem[nome_time] = {
                        "nome": nome_time,
                        "total": 0,
                        "escudo": None,
                    }

                ranking_contagem[nome_time]["total"] += 1

                escudo = torcedor.get("ESCUDO")

                if escudo and escudo.startswith("https://r2.thesportsdb.com/"):
                    ranking_contagem[nome_time]["escudo"] = escudo

            ranking_times = sorted(
                ranking_contagem.values(),
                key=lambda item: (-item["total"], item["nome"]),
            )[:4]

        except (json.JSONDecodeError, OSError):
            ranking_times = []
    else:
        ranking_times = []

    return render_template("index.html", ranking_times=ranking_times)


# ==========================================
# ACESSAR CARTEIRINHA PELO CÓDIGO
# ==========================================


@app.route("/acessar", methods=["GET", "POST"])
def acessar():

    if request.method == "POST":

        codigo = request.form.get("codigo", "").strip()

        historico = carregar_historico()

        torcedor_encontrado = None

        for torcedor in historico["TORCEDORES"]:

            if torcedor["CODIGO"] == codigo:

                torcedor_encontrado = torcedor

                break

        if torcedor_encontrado:

            session.pop("tentativas_codigo", None)

            if not torcedor_encontrado.get("DATA EMISSAO"):

                emissao, validade = calcular_datas_carteirinha()

                torcedor_encontrado["DATA EMISSAO"] = emissao

                torcedor_encontrado["DATA VALIDADE"] = validade

                with open(ARQUIVO_HISTORICO, "w", encoding="utf-8") as arquivo:

                    json.dump(historico, arquivo, ensure_ascii=False, indent=4)

            qr_code = gerar_qrcode(torcedor_encontrado)

            modelo = (
                "preto" if torcedor_encontrado["ANO DE TORCIDA"] >= 10 else "branco"
            )

            return render_template(
                "carteirinha.html",
                torcedor=torcedor_encontrado,
                data_emissao=torcedor_encontrado["DATA EMISSAO"],
                data_validade=torcedor_encontrado["DATA VALIDADE"],
                modelo=modelo,
                qr_code=qr_code,
            )

        session["tentativas_codigo"] = session.get("tentativas_codigo", 0) + 1

        if session["tentativas_codigo"] >= 5:

            session.pop("tentativas_codigo", None)

            session["recuperacao_necessaria"] = True

            return render_template(
                "acessar.html", recuperacao=True, erro="NÚMERO EXCESSIVO DE TENTATIVAS!"
            )

        return render_template(
            "acessar.html", erro="CÓDIGO INCORRETO! TENTE NOVAMENTE..."
        )

    return render_template("acessar.html")


# ==========================================
# CONSULTAR CARTEIRINHA PELO QR CODE
# ==========================================


@app.route("/consulta/<codigo>")
def consultar_carteirinha(codigo):

    historico = carregar_historico()

    torcedor = next((t for t in historico["TORCEDORES"] if t["CODIGO"] == codigo), None)

    if not torcedor:
        return "Carteirinha não encontrada!", 404

    validade = torcedor.get("DATA VALIDADE")

    status = "INDEFINIDO"

    if validade:
        try:
            data_validade = datetime.strptime(validade, "%d/%m/%Y").date()

            status = "VÁLIDA" if date.today() <= data_validade else "VENCIDA"

        except ValueError:
            status = "INDEFINIDO"

    return render_template(
        "consulta_carteirinha.html", torcedor=torcedor, status=status
    )


# ==========================================
# BAIXAR CARTEIRINHA EM PDF
# ==========================================


@app.route("/baixar-carteirinha/<codigo>")
def baixar_carteirinha(codigo):

    historico = carregar_historico()

    torcedor = None

    for cadastro in historico["TORCEDORES"]:

        if cadastro["CODIGO"] == codigo:

            torcedor = cadastro

            break

    if not torcedor:

        return "Carteirinha não encontrada!", 404

    qr_code = gerar_qrcode(torcedor)

    if torcedor.get("DATA EMISSAO") and torcedor.get("DATA VALIDADE"):

        data_emissao = torcedor["DATA EMISSAO"]

        data_validade = torcedor["DATA VALIDADE"]

    else:

        data_emissao, data_validade = calcular_datas_carteirinha()

    arquivo = gerar_pdf(torcedor, qr_code, data_emissao, data_validade)

    return send_file(
        arquivo,
        as_attachment=True,
        download_name=f"Carteirinha_{codigo}.pdf",
        mimetype="application/pdf",
    )


# ==========================================
# RECUPERAR CARTEIRINHA PELO CPF
# ==========================================


@app.route("/recuperarcpf", methods=["GET", "POST"])
def recuperar():

    torcedor_encontrado = None

    if request.method == "POST":

        cpf = request.form.get("cpf", "").strip()

        cpf = re.sub(r"\D", "", cpf)

        historico = carregar_historico()

        cadastros_cpf = [
            torcedor
            for torcedor in historico["TORCEDORES"]
            if re.sub(r"\D", "", torcedor.get("CPF", "")) == cpf and cpf
        ]

        if cadastros_cpf:

            def data_emissao_cadastro(torcedor):
                try:
                    return datetime.strptime(
                        torcedor.get("DATA EMISSAO", ""), "%d/%m/%Y"
                    ).date()
                except (ValueError, TypeError):
                    return date.min

            torcedor_encontrado = max(cadastros_cpf, key=data_emissao_cadastro)

    return render_template(
        "recuperarcpf.html",
        torcedor=torcedor_encontrado,
        buscou=request.method == "POST",
    )


# ==========================================
# HISTÓRICO DE CARTEIRINHAS POR CPF
# ==========================================


@app.route("/historico-carteirinhas", methods=["GET", "POST"])
def historico_carteirinhas():

    erro = None
    carteirinhas = []
    buscou = request.method == "POST"

    if buscou:

        cpf = cpf_limpo(request.form.get("cpf", ""))
        senha = request.form.get("senha", "")

        if len(cpf) != 11 or not senha:
            erro = "INFORME SEU CPF E SUA SENHA."

        else:
            historico = carregar_historico()
            contas = obter_contas(historico)

            conta = contas.get(cpf)

            if not conta:
                erro = "CPF OU SENHA INCORRETOS."

            else:
                conta.setdefault("TENTATIVAS_LOGIN", 0)
                conta.setdefault("BLOQUEADO_ATE", None)

                agora = datetime.now()

                bloqueado_ate = conta.get("BLOQUEADO_ATE")

                # VERIFICAR SE A CONTA ESTÁ BLOQUEADA
                if bloqueado_ate:

                    try:
                        fim_bloqueio = datetime.fromisoformat(bloqueado_ate)

                        if agora < fim_bloqueio:
                            minutos = max(
                                1, int((fim_bloqueio - agora).total_seconds() / 60) + 1
                            )

                            erro = (
                                f"CONTA TEMPORARIAMENTE BLOQUEADA. "
                                f"TENTE NOVAMENTE EM {minutos} MINUTOS."
                            )

                        else:
                            conta["TENTATIVAS_LOGIN"] = 0
                            conta["BLOQUEADO_ATE"] = None

                    except (ValueError, TypeError):
                        conta["TENTATIVAS_LOGIN"] = 0
                        conta["BLOQUEADO_ATE"] = None

                # VALIDAR SENHA
                if erro is None:

                    senha_correta = check_password_hash(
                        conta.get("SENHA_HASH", ""), senha
                    )

                    if not senha_correta:

                        conta["TENTATIVAS_LOGIN"] = conta.get("TENTATIVAS_LOGIN", 0) + 1

                        restantes = 5 - conta["TENTATIVAS_LOGIN"]

                        if restantes <= 0:

                            conta["BLOQUEADO_ATE"] = (
                                agora + timedelta(minutes=1)
                            ).isoformat()

                            erro = (
                                "VOCÊ EXCEDEU AS 5 TENTATIVAS. "
                                "SUA CONTA FOI BLOQUEADA POR 1 MINUTO!!!."
                                "UTILIZE A OPÇÃO ABAIXO PARA RECUPERAR SEU ACESSO."
                            )

                        else:
                            erro = (
                                "CPF OU SENHA INCORRETOS. "
                                f"VOCÊ TEM MAIS {restantes} TENTATIVAS."
                            )

                        salvar_historico(historico)

                    else:

                        # ZERAR TENTATIVAS APÓS LOGIN CORRETO
                        conta["TENTATIVAS_LOGIN"] = 0
                        conta["BLOQUEADO_ATE"] = None

                        registros = [
                            t
                            for t in historico.get("TORCEDORES", [])
                            if cpf_limpo(t.get("CPF")) == cpf
                        ]

                        def obter_data_emissao(torcedor):
                            try:
                                return datetime.strptime(
                                    torcedor.get("DATA EMISSAO", ""), "%d/%m/%Y"
                                ).date()
                            except (ValueError, TypeError):
                                return date.min

                        registros.sort(key=obter_data_emissao, reverse=True)

                        for torcedor in registros:

                            validade = torcedor.get("DATA VALIDADE")
                            status = "INDEFINIDO"

                            try:
                                data_validade = datetime.strptime(
                                    validade, "%d/%m/%Y"
                                ).date()

                                status = (
                                    "VÁLIDA"
                                    if date.today() <= data_validade
                                    else "VENCIDA"
                                )

                            except (ValueError, TypeError):
                                pass

                            carteirinhas.append(
                                {
                                    "CODIGO": torcedor.get("CODIGO", ""),
                                    "NOME": torcedor.get("NOME", ""),
                                    "TIME": torcedor.get("TIME", ""),
                                    "DATA EMISSAO": torcedor.get(
                                        "DATA EMISSAO", "Não informada"
                                    ),
                                    "DATA VALIDADE": validade or "Não informada",
                                    "STATUS": status,
                                }
                            )

                        salvar_historico(historico)

                        if not carteirinhas:
                            erro = "NENHUMA CARTEIRINHA ENCONTRADA " "PARA ESTA CONTA."

    return render_template(
        "historico_carteirinhas.html",
        carteirinhas=carteirinhas,
        erro=erro,
        buscou=buscou,
    )


# BUSCAR TIMES


@app.route("/buscar-time")
def buscar_time():
    termo = request.args.get("q", "").strip()

    if len(termo) < 3:
        return jsonify({"erro": "Digite pelo menos 3 letras do nome do time."}), 400

    url = "https://www.thesportsdb.com/api/v1/json/123/" "searchteams.php?t=" + quote(
        termo
    )

    try:
        requisicao = Request(url, headers={"User-Agent": "SistemaDoTorcedor/1.0"})

        with urlopen(requisicao, timeout=10) as resposta:
            dados = json.loads(resposta.read().decode("utf-8"))

        times = dados.get("teams") or []

        # Aceita somente clubes de futebol
        time_encontrado = next(
            (
                time
                for time in times
                if (time.get("strSport") or "").lower() == "soccer"
            ),
            None,
        )

        if not time_encontrado:
            return (
                jsonify(
                    {
                        "erro": "Time não encontrado. Você ainda pode cadastrar o nome sem escudo."
                    }
                ),
                404,
            )

        return jsonify(
            {
                "nome": time_encontrado.get("strTeam"),
                "id": time_encontrado.get("idTeam"),
                "escudo": time_encontrado.get("strBadge"),
                "pais": time_encontrado.get("strCountry"),
                "liga": time_encontrado.get("strLeague"),
            }
        )

    except (HTTPError, URLError, TimeoutError):
        return (
            jsonify(
                {"erro": "Não foi possível consultar os times agora. Tente novamente."}
            ),
            503,
        )

    except (json.JSONDecodeError, Exception):
        return jsonify({"erro": "Ocorreu um erro ao buscar o escudo."}), 500


# ==========================================
# ÁREA DE CADASTRO
# ==========================================


@app.route("/cadastro", methods=["GET", "POST"])
def cadastro():

    if request.method == "GET":
        return render_template("cadastro.html")

    historico = carregar_historico()
    torcedores = historico.setdefault("TORCEDORES", [])
    contas = obter_contas(historico)

    nome = request.form.get("nome", "").strip()
    time = request.form.get("time", "").strip()
    time_id = request.form.get("time_id", "").strip()
    escudo_url = request.form.get("escudo_url", "").strip()

    cpf = cpf_limpo(request.form.get("cpf", ""))
    senha = request.form.get("senha", "")
    confirmar_senha = request.form.get("confirmar_senha", "")
    codigo_anterior = request.form.get("codigo_anterior", "").strip()

    # VALIDAR CPF
    if len(cpf) != 11:
        return (
            render_template(
                "cadastro.html",
                erro="INFORME UM CPF COM 11 NÚMEROS.",
                dados=request.form,
            ),
            400,
        )

    # VALIDAR SENHA
    if len(senha) < 5:
        return (
            render_template(
                "cadastro.html",
                erro="A SENHA DEVE TER PELO MENOS 5 CARACTERES!!!",
                dados=request.form,
            ),
            400,
        )

    if senha != confirmar_senha:
        return (
            render_template(
                "cadastro.html", erro="AS SENHAS NÃO CORRESPONDEM.", dados=request.form
            ),
            400,
        )

    # LOCALIZAR CONTA
    conta = contas.get(cpf)

    registros_antigos = [t for t in torcedores if cpf_limpo(t.get("CPF")) == cpf]

    # PRIMEIRO ACESSO OU ATIVAÇÃO DE CONTA ANTIGA
    if conta is None:

        if registros_antigos:

            codigo_confirmado = any(
                t.get("CODIGO") == codigo_anterior for t in registros_antigos
            )

            if not codigo_confirmado:
                return (
                    render_template(
                        "cadastro.html",
                        erro="PARA ATIVAR SUA CONTA, INFORME UM CÓDIGO ANTERIOR VÁLIDO.",
                        dados=request.form,
                    ),
                    400,
                )

        chave_recuperacao = gerar_chave_recuperacao()

        conta = {
            "CPF": cpf,
            "SENHA_HASH": generate_password_hash(senha),
            "CHAVE_RECUPERACAO_HASH": generate_password_hash(chave_recuperacao),
        }

        contas[cpf] = conta

    else:

        # CONTA EXISTENTE: EXIGIR SENHA ATUAL
        if not check_password_hash(conta.get("SENHA_HASH", ""), senha):
            return (
                render_template(
                    "cadastro.html",
                    erro="SENHA INCORRETA. INFORME A SENHA JÁ CADASTRADA.",
                    dados=request.form,
                ),
                400,
            )

    # VERIFICAR SE JÁ EXISTE CARTEIRINHA VÁLIDA
    if registros_antigos:

        def obter_validade(torcedor):
            try:
                return datetime.strptime(
                    torcedor.get("DATA VALIDADE", ""), "%d/%m/%Y"
                ).date()
            except (ValueError, TypeError):
                return date.min

        ultima_carteirinha = max(registros_antigos, key=lambda t: obter_validade(t))

        validade = obter_validade(ultima_carteirinha)

        if validade == date.min:
            return (
                render_template(
                    "cadastro.html",
                    erro="NÃO FOI POSSÍVEL CONFIRMAR A VALIDADE DA CARTEIRINHA ANTERIOR.",
                    dados=request.form,
                ),
                400,
            )

        if date.today() <= validade:
            return (
                render_template(
                    "cadastro.html",
                    erro="ESTE CPF JÁ POSSUI UMA CARTEIRINHA VÁLIDA!",
                    dados=request.form,
                ),
                400,
            )

    # VALIDAR NOME
    if not nome:
        return (
            render_template(
                "cadastro.html", erro="INFORME SEU NOME COMPLETO.", dados=request.form
            ),
            400,
        )

    # VALIDAR TIME
    if not time:
        return (
            render_template(
                "cadastro.html",
                erro="INFORME O TIME QUE VOCÊ TORCE.",
                dados=request.form,
            ),
            400,
        )

    # VALIDAR ESCUDO E ID
    if not escudo_url.startswith("https://r2.thesportsdb.com/"):
        escudo_url = None

    if not time_id.isdigit():
        time_id = None

    # VALIDAR ANO
    try:
        desde = int(request.form.get("desde", ""))
    except (TypeError, ValueError):
        return (
            render_template(
                "cadastro.html", erro="INFORME UM ANO VÁLIDO.", dados=request.form
            ),
            400,
        )

    ano_atual = date.today().year

    if desde < 1900 or desde > ano_atual:
        return (
            render_template(
                "cadastro.html",
                erro=f"INFORME UM ANO ENTRE 1900 E {ano_atual}.",
                dados=request.form,
            ),
            400,
        )

    anos_torcida = ano_atual - desde

    # VALIDAR NOTA
    try:
        nota = int(request.form.get("nota", ""))
    except (TypeError, ValueError):
        return (
            render_template(
                "cadastro.html",
                erro="INFORME UMA NOTA INTEIRA DE 0 A 10.",
                dados=request.form,
            ),
            400,
        )

    if nota < 0 or nota > 10:
        return (
            render_template(
                "cadastro.html",
                erro="A NOTA DEVE ESTAR ENTRE 0 E 10.",
                dados=request.form,
            ),
            400,
        )

    # GERAR CÓDIGO E DATAS
    data_emissao, data_validade = calcular_datas_carteirinha()
    codigo = gerar_codigo(torcedores)

    # VALIDAR FOTO
    foto = request.files.get("foto")

    if not foto or not foto.filename:
        return (
            render_template(
                "cadastro.html", erro="A FOTO 4X4 É OBRIGATÓRIA.", dados=request.form
            ),
            400,
        )

    try:
        caminho_foto = salvar_foto(foto, codigo)

    except ValueError as erro:
        return render_template("cadastro.html", erro=str(erro), dados=request.form), 400

    # FORMATAR CPF PARA A CARTEIRINHA
    cpf_formatado = f"{cpf[:3]}.{cpf[3:6]}.{cpf[6:9]}-{cpf[9:]}"

    # CRIAR CARTEIRINHA
    torcedor = {
        "CODIGO": codigo,
        "NOME": nome.upper(),
        "TIME": time.upper(),
        "ID TIME": time_id,
        "ESCUDO": escudo_url,
        "DESDE": desde,
        "ANO DE TORCIDA": anos_torcida,
        "NOTA": nota,
        "FOTO": caminho_foto,
        "CPF": cpf_formatado,
        "DATA EMISSAO": data_emissao,
        "DATA VALIDADE": data_validade,
    }

    torcedores.append(torcedor)

    # ATUALIZAR RANKING
    ranking_times = {}

    for cadastro_existente in torcedores:
        nome_time = cadastro_existente.get("TIME", "").strip().upper()

        if nome_time:
            ranking_times[nome_time] = ranking_times.get(nome_time, 0) + 1

    ranking_ordenado = sorted(
        ranking_times.items(), key=lambda item: (-item[1], item[0])
    )

    historico["==== RANKING DOS TIMES MAIS POPULARES ===="] = [
        {"=== POSIÇÃO ===": posicao, "TIME": nome_time, "TORCEDORES": quantidade}
        for posicao, (nome_time, quantidade) in enumerate(ranking_ordenado, start=1)
    ]

    # ATUALIZAR TOTAL
    historico["🏆 TOTAL DE TORCEDORES CADASTRADOS"] = (
        historico.get("🏆 TOTAL DE TORCEDORES CADASTRADOS", 0) + 1
    )

    # SALVAR CONTAS E CARTEIRINHAS
    salvar_historico(historico)

    print("NOVA CARTEIRINHA CADASTRADA:", codigo)

    # GERAR QR CODE
    qr_code = gerar_qrcode(torcedor)

    return render_template(
        "sucesso.html",
        torcedor=torcedor,
        data_emissao=data_emissao,
        data_validade=data_validade,
        qr_code=qr_code,
        chave_recuperacao=(
            chave_recuperacao if "chave_recuperacao" in locals() else None
        ),
    )


# ==========================================
# RECUPERAR SENHA PELA CHAVE
# ==========================================


@app.route("/recuperar-senha", methods=["GET", "POST"])
def recuperar_senha():

    mensagem = None
    chave_nova = None

    if request.method == "POST":

        cpf = cpf_limpo(request.form.get("cpf", ""))
        chave = request.form.get("chave", "").strip().upper()
        senha = request.form.get("senha", "")
        confirmar_senha = request.form.get("confirmar_senha", "")

        if len(cpf) != 11:
            mensagem = "INFORME UM CPF VÁLIDO."

        elif len(senha) < 5:
            mensagem = "A NOVA SENHA DEVE TER PELO MENOS 5 CARACTERES."

        elif senha != confirmar_senha:
            mensagem = "AS SENHAS NÃO CORRESPONDEM."

        else:
            historico = carregar_historico()
            contas = obter_contas(historico)

            conta = contas.get(cpf)

            hash_chave = conta.get("CHAVE_RECUPERACAO_HASH", "") if conta else ""

            chave_valida = False

            if hash_chave:
                try:
                    chave_valida = check_password_hash(hash_chave, chave)
                except (ValueError, TypeError):
                    chave_valida = False

            if not conta or not chave_valida:

                mensagem = "CPF OU CHAVE DE RECUPERAÇÃO INCORRETOS."

            else:

                # GERAR UMA NOVA CHAVE QUE NÃO ESTEJA EM USO
                while True:

                    candidata = gerar_chave_recuperacao()

                    chave_em_uso = any(
                        check_password_hash(
                            outra_conta.get("CHAVE_RECUPERACAO_HASH", ""), candidata
                        )
                        for outra_conta in contas.values()
                        if outra_conta.get("CHAVE_RECUPERACAO_HASH")
                    )

                    if not chave_em_uso:
                        chave_nova = candidata
                        break

                # ATUALIZAR SENHA E CHAVE
                conta["SENHA_HASH"] = generate_password_hash(senha)

                conta["CHAVE_RECUPERACAO_HASH"] = generate_password_hash(chave_nova)

                salvar_historico(historico)

                print("SENHA RECUPERADA PARA CPF:", cpf)

    return render_template(
        "recuperar_senha.html", mensagem=mensagem, chave_nova=chave_nova
    )


if __name__ == "__main__":

    app.run(host="0.0.0.0", port=5000, debug=True, use_reloader=False)
