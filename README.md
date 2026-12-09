# ⚽ Sistema do Torcedor

Uma plataforma desenvolvida para valorizar a paixão pelo futebol e registrar a história de cada torcedor.

## 🌐 Demonstração online

**Acesse o projeto:**  
https://sistema-do-torcedor.onrender.com

## 📌 Sobre o projeto

O Sistema do Torcedor é uma aplicação web desenvolvida em Python com Flask. Seu objetivo é permitir o cadastro de torcedores e a criação de carteirinhas digitais personalizadas.

O projeto foi desenvolvido como demonstração de conhecimentos em desenvolvimento web, programação e organização de sistemas.

## 🚀 Funcionalidades

- Cadastro de torcedores.
- Geração de carteirinha digital.
- Acesso à carteirinha por código.
- Recuperação de acesso por CPF.
- Geração de carteirinha em PDF.
- QR Code na carteirinha.
- Histórico de torcedores cadastrados.
- Área dedicada a estádios de futebol.
- Consulta de informações sobre estádios.

## 🛠️ Tecnologias utilizadas

- **Python** — linguagem principal.
- **Flask** — desenvolvimento do servidor web.
- **HTML5** — estrutura das páginas.
- **CSS3** — estilização e identidade visual.
- **JavaScript** — interatividade.
- **JSON** — armazenamento de dados demonstrativos.
- **QRCode** — geração de códigos QR.
- **ReportLab** — geração de documentos PDF.
- **Render** — hospedagem da aplicação.
- **Gunicorn** — servidor de aplicação.

## 💻 Como executar localmente

1. Clone o repositório:

   ```bash
   git clone https://github.com/luizfernando694aluno-design/SISTEMA-DO-TORCEDOR.git
   ```

2. Entre na pasta:

   ```bash
   cd SISTEMA-DO-TORCEDOR
   ```

3. Instale as dependências:

   ```bash
   pip install -r requirements.txt
   ```

4. Execute a aplicação:

   ```bash
   python app.py
   ```

5. Abra no navegador o endereço local indicado pelo Flask, normalmente:

   `http://127.0.0.1:5000`

## ⚠️ Observação

Este projeto tem finalidade exclusivamente demonstrativa e acadêmica.

Utilize apenas dados fictícios durante os testes. Não insira CPFs, nomes ou outras informações pessoais reais.

O armazenamento demonstrativo em JSON no ambiente de hospedagem não deve ser considerado persistente ou adequado para uso em produção.

### Histórico temporário de carteirinhas

Atualmente, o Sistema do Torcedor ainda não conta com uma estrutura de banco de dados permanente e adequada para armazenar todo o histórico de carteirinhas.

Por esse motivo, os registros do histórico são temporários e poderão desaparecer após aproximadamente **1 hora**. Esse prazo é apenas uma estimativa, não uma garantia de permanência dos dados.

Em futuras atualizações, pretende-se implementar um banco de dados mais robusto, que permita armazenar as informações com maior segurança, estabilidade e persistência.

## 👨‍💻 Desenvolvedor

Projeto desenvolvido por **Luiz Fernando**.

**GitHub:**  
https://github.com/luizfernando694aluno-design

---

*O futebol nos conecta!* ⚽
