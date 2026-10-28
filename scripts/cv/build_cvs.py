"""Gera os curriculos em PDF que o portfolio oferece para download.

Uso:  python3 scripts/cv/build_cvs.py

Sao quatro versoes em portugues, uma por tipo de vaga, e uma em ingles (desenvolvedor):
- public/cv-matheus-ansel-desenvolvedor.pdf    Desenvolvedor Back-end / Full Stack
- public/cv-matheus-ansel-analista-sistemas.pdf Analista de Sistemas
- public/cv-matheus-ansel-analista-dados.pdf    Analista de Dados
- public/cv-matheus-ansel-suporte-ti.pdf        Suporte de TI / Help Desk
- public/cv-matheus-ansel-en.pdf                Developer (ingles)
- public/cv-matheus-ansel.pdf                   copia da versao de desenvolvedor, para links antigos

Regras:
- Uma pagina, layout simples (passa bem por sistemas de triagem), texto em preto e links em azul sublinhado.
- Todo link e clicavel e completo. Antes de mudar um link, confira que ele abre.
- Sem emojis. So fatos confirmados pelo Matheus ou pelos READMEs dos repositorios. Em especial:
  nada de impressoras, de "pequenos negocios" ou de barbearia como projeto entregue; o WhatsApp da
  oficina esta pronto, mas ainda nao ativado; o valor do contrato da oficina nunca aparece.
"""
import shutil
from pathlib import Path

from reportlab.lib.colors import black
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, KeepTogether, ListFlowable, ListItem, Paragraph, SimpleDocTemplate

ROOT = Path(__file__).resolve().parents[2]
PUBLIC = ROOT / "public"
LINK_BLUE = "#0645AD"

LINKS = {
    "email": "mailto:contato.matheusansel@gmail.com",
    "whatsapp": "https://wa.me/5521986919858",
    "linkedin": "https://www.linkedin.com/in/matheusansel",
    "github": "https://github.com/MatheusAnsel",
    "portfolio": "https://matheusansel-dev.vercel.app",
}


def link(url: str, text: str) -> str:
    return f'<a href="{url}" color="{LINK_BLUE}"><u>{text}</u></a>'


def gh(repo: str) -> str:
    return link(f"https://github.com/MatheusAnsel/{repo}", f"github.com/MatheusAnsel/{repo}")


def site(url: str) -> str:
    return link(url, url.replace("https://", "").rstrip("/"))


def demo_code(demo: str, repo: str, demo_label: str = "Demo", code_label: str = "Código") -> str:
    return f"{demo_label}: {site(demo)} · {code_label}: {gh(repo)}"


BASE = dict(fontName="Helvetica", textColor=black, alignment=TA_LEFT)
S = {
    "name": ParagraphStyle("name", **{**BASE, "fontName": "Helvetica-Bold"}, fontSize=20, leading=24),
    "title": ParagraphStyle("title", **{**BASE, "fontName": "Helvetica-Bold"}, fontSize=10.5, leading=14, spaceBefore=2),
    "contact": ParagraphStyle("contact", **BASE, fontSize=8.6, leading=11.4),
    "h": ParagraphStyle("h", **{**BASE, "fontName": "Helvetica-Bold"}, fontSize=9.8, leading=12, spaceBefore=6),
    "body": ParagraphStyle("body", **BASE, fontSize=8.5, leading=10.7),
    "item": ParagraphStyle("item", **BASE, fontSize=8.5, leading=10.7),
    "role": ParagraphStyle("role", **{**BASE, "fontName": "Helvetica-Bold"}, fontSize=8.8, leading=11.4, spaceBefore=3),
}


def section(title: str):
    return [
        Paragraph(title.upper(), S["h"]),
        HRFlowable(width="100%", thickness=0.6, color=black, spaceBefore=1, spaceAfter=2),
    ]


def bullets(items):
    return ListFlowable(
        [ListItem(Paragraph(t, S["item"]), leftIndent=10, value="•") for t in items],
        bulletType="bullet", bulletFontSize=7, bulletColor=black, leftIndent=10, bulletOffsetY=-1,
    )


def build(path: Path, cv: dict) -> int:
    """Monta o PDF. Cada secao e (titulo, conteudo); conteudo e texto, lista de textos ou lista de entradas."""
    doc = SimpleDocTemplate(
        str(path), pagesize=A4, leftMargin=16 * mm, rightMargin=16 * mm, topMargin=9 * mm, bottomMargin=8 * mm,
        title=cv["doc_title"], author="Matheus de Almeida Ansel", subject=cv["subject"],
    )
    f = [Paragraph("Matheus de Almeida Ansel", S["name"]), Paragraph(cv["role"], S["title"])]
    f += [Paragraph(line, S["contact"]) for line in cv["contact"]]
    for title, content in cv["sections"]:
        block = section(title)
        if isinstance(content, str):
            block.append(Paragraph(content, S["body"]))
        elif content and isinstance(content[0], dict):
            for entry in content:
                f += block
                block = []
                f.append(KeepTogether([Paragraph(entry["head"], S["role"]), bullets(entry["items"])]))
            continue
        else:
            block.append(bullets(content))
        f += block
    doc.build(f)
    from pypdf import PdfReader  # noqa: PLC0415 (so para conferir o numero de paginas)

    return len(PdfReader(str(path)).pages)


# ---------------------------------------------------------------------------------------------
# Blocos em portugues, reaproveitados pelas quatro versoes.
# ---------------------------------------------------------------------------------------------

CONTACT_PT = [
    f"WhatsApp: {link(LINKS['whatsapp'], '(21) 98691-9858')} · {link(LINKS['email'], 'contato.matheusansel@gmail.com')}"
    " · Rio de Janeiro, RJ (aberto a remoto e híbrido)",
    f"{link(LINKS['linkedin'], 'linkedin.com/in/matheusansel')} · {link(LINKS['github'], 'github.com/MatheusAnsel')}"
    f" · Portfólio: {link(LINKS['portfolio'], 'matheusansel-dev.vercel.app')}",
]

OFICINA_DEMO = demo_code("https://parada799.vercel.app", "Sistema-para-oficina")
SYRE_DEMO = demo_code("https://syre-six.vercel.app", "syre")
ITSM_DEMO = demo_code("https://itsm-demo-six.vercel.app", "ITSM")
ECON_DEMO = demo_code("https://brasil-econ-dashboard-apps.vercel.app", "brasil-econ-dashboard")

OFICINA_PROBLEMA = (
    "Desenvolvi sozinho, do levantamento com o dono ao deploy, o sistema de uma oficina mecânica em Irajá (RJ) que "
    "não aparecia nas pesquisas e não tinha controle dos veículos: a equipe muitas vezes não sabia de quem era o carro "
    "nem qual era o problema, e veículos chegavam a ser retirados por outra pessoa que não quem deixou."
)
OFICINA_GESTAO = (
    "Criei a gestão de clientes, veículos e ordens de serviço, com dono, contato, problema, foto, peças e mão de obra "
    "registrados por veículo. Vendido por contrato e em uso, com mais de 20 veículos cadastrados."
)
OFICINA_GOOGLE = (
    "Atualizei o perfil da oficina no Google, que estava desatualizado e sem site, e conectei a ele um site com "
    "domínio próprio, páginas por serviço e SEO local, verificado no Google Search Console."
)
OFICINA_TECNICO = (
    "Next.js, TypeScript e PostgreSQL (Supabase) com Row Level Security, testes e CI; infraestrutura no nome do "
    "cliente por cerca de US$ 14 por mês, contra US$ 45 da alternativa avaliada; orçamento pelo WhatsApp Cloud API "
    "pronto para ativação."
)

SUPORTE_HEAD = "Técnico de Suporte de TI — Autônomo | dez/2019 – atual"
SUPORTE_CURTO = (
    "Atendimento a pessoas físicas, presencial e remoto (TeamViewer), em computadores e notebooks: diagnóstico, "
    "formatação e instalação de sistemas, montagem, troca de peças, remoção de vírus e correção de lentidão."
)

VOLUNTARIO_HEAD = "Gestão de Comunidade Online — Voluntário | fev/2023 – dez/2024"
VOLUNTARIO_EQUIPE = (
    "Liderei a equipe de gestão de uma comunidade online com cerca de 230 membros ativos por dia, responsável por "
    "recrutar, selecionar e treinar os integrantes."
)
VOLUNTARIO_NUMEROS = (
    "A equipe passou de 8 para até 56 pessoas; recrutei e treinei cerca de 30 e organizei cerca de 6 eventos "
    "grandes e vários menores."
)

DEV_HEAD = "Desenvolvedor Full Stack — Autônomo | jan/2024 – atual"

FORMACAO_PT = [
    "<b>Tecnologia em Análise e Desenvolvimento de Sistemas</b> — UNISUAM (Centro Universitário Augusto Motta) | "
    "jun/2022 – dez/2024",
    "Fundamentos de Programação com C# e .NET — Udemy (2026)",
]
IDIOMAS_PT = "Português (nativo) · Inglês técnico intermediário"


def formacao_e_idiomas(extra=None):
    return FORMACAO_PT + (extra or []) + [f"<b>Idiomas:</b> {IDIOMAS_PT}"]


# ---------------------------------------------------------------------------------------------
# 1. Desenvolvedor Back-end / Full Stack
# ---------------------------------------------------------------------------------------------

DEV = {
    "file": "cv-matheus-ansel-desenvolvedor.pdf",
    "doc_title": "Matheus de Almeida Ansel - Currículo - Desenvolvedor Back-end e Full Stack",
    "subject": "Currículo de Desenvolvedor Back-end e Full Stack",
    "role": "Desenvolvedor Backend e Full Stack | Node.js · TypeScript · React · PostgreSQL",
    "contact": CONTACT_PT,
    "sections": [
        ("Resumo", (
            "Desenvolvedor Backend e Full Stack que conduz sistemas web do levantamento de requisitos ao deploy. "
            "Desenvolvi sozinho e vendi por contrato o sistema de gestão de uma oficina mecânica real, hoje em uso com "
            "mais de 20 veículos cadastrados. Mantenho projetos públicos com testes automatizados, CI e API documentada, "
            "e trabalho com suporte técnico de TI desde 2019."
        )),
        ("Experiência", [
            {"head": DEV_HEAD, "items": [OFICINA_PROBLEMA, OFICINA_GESTAO, OFICINA_GOOGLE, OFICINA_TECNICO, OFICINA_DEMO]},
            {"head": SUPORTE_HEAD, "items": [SUPORTE_CURTO]},
            {"head": VOLUNTARIO_HEAD, "items": [VOLUNTARIO_EQUIPE + " " + VOLUNTARIO_NUMEROS]},
        ]),
        ("Projetos", [
            {"head": "Syre — gestão financeira para pequenas e médias empresas | React, TypeScript, Node.js, Express, PostgreSQL", "items": [
                "Clientes, fornecedores, estoque, vendas e contas a receber num só lugar, com pagamento parcial e painel de indicadores.",
                "Refresh token rotativo, perfis de acesso e API documentada em OpenAPI; 280 testes automatizados e CI no GitHub Actions.",
                SYRE_DEMO,
            ]},
            {"head": "ITSM — service desk e ativos de TI | NestJS, Prisma, PostgreSQL, Next.js, Docker", "items": [
                "Chamados com SLA e fechamento automático, ativos de TI, painel gerencial e trilha de auditoria, com perfis de solicitante, atendente e gestor.",
                "Testes unitários, de integração contra PostgreSQL real e no navegador (Playwright); CI no GitHub Actions e imagens Docker.",
                ITSM_DEMO,
            ]},
            {"head": "brasil-econ-dashboard — dados do Banco Central | Node.js, TypeScript, PostgreSQL, Redis, Next.js", "items": [
                "ETL agendado e idempotente de 5 séries desde 2005, API com cache em Redis e OpenAPI, análise de Selic, inflação e juro real.",
                ECON_DEMO,
            ]},
            {"head": "Outro projeto", "items": [
                f"Ecanbuy: loja de dropshipping headless integrada à Shopify Storefront API (Next.js, TypeScript, GraphQL). "
                f"{site('https://ecanbuy.vercel.app')}",
            ]},
        ]),
        ("Formação e idiomas", formacao_e_idiomas()),
        ("Habilidades técnicas", [
            "<b>Back-end:</b> Node.js, TypeScript, Express, NestJS, APIs REST, OpenAPI, JWT, Prisma, Zod, Python (FastAPI)",
            "<b>Front-end e banco:</b> React, Next.js, Tailwind CSS · PostgreSQL, Redis, MySQL, modelagem relacional, migrações",
            "<b>Infraestrutura e testes:</b> Docker, GitHub Actions, Vercel, Render, Supabase · Vitest, Jest, Supertest, Playwright",
            "<b>Segurança e práticas:</b> refresh token rotativo, RLS, rate limiting · Clean Architecture, Scrum e Kanban, casos de uso, UML",
        ]),
    ],
}

# ---------------------------------------------------------------------------------------------
# 2. Analista de Sistemas
# ---------------------------------------------------------------------------------------------

ANALISTA_SISTEMAS = {
    "file": "cv-matheus-ansel-analista-sistemas.pdf",
    "doc_title": "Matheus de Almeida Ansel - Currículo - Analista de Sistemas",
    "subject": "Currículo de Analista de Sistemas",
    "role": "Analista de Sistemas | Requisitos, regras de negócio, SQL e desenvolvimento web",
    "contact": CONTACT_PT,
    "sections": [
        ("Resumo", (
            "Formado em Análise e Desenvolvimento de Sistemas, com experiência em levantar necessidades com o cliente, "
            "documentar requisitos e regras de negócio e acompanhar o sistema até o uso. Fiz sozinho o sistema de gestão de "
            "uma oficina mecânica real, hoje em uso, e especifiquei e construí um service desk com SLA, perfis de acesso e "
            "trilha de auditoria. Atendo usuários em suporte técnico de TI desde 2019."
        )),
        ("Experiência", [
            {"head": DEV_HEAD, "items": [
                OFICINA_PROBLEMA,
                "Traduzi esses problemas em regras do sistema: cada veículo com dono, contato, problema, foto, peças e mão de "
                "obra registrados, e ordens de serviço com fluxo de status validado. Vendido por contrato e em uso, com mais "
                "de 20 veículos cadastrados.",
                OFICINA_GOOGLE,
                "Contrato com escopo, prazo de correções e manutenção definidos por escrito; infraestrutura no nome do cliente.",
                OFICINA_DEMO,
            ]},
            {"head": SUPORTE_HEAD, "items": [SUPORTE_CURTO]},
            {"head": VOLUNTARIO_HEAD, "items": [VOLUNTARIO_EQUIPE, VOLUNTARIO_NUMEROS]},
        ]),
        ("Projetos", [
            {"head": "ITSM — service desk e gestão de ativos de TI | NestJS, Prisma, PostgreSQL, Next.js", "items": [
                "Especificação com escopo, requisitos funcionais e não funcionais, regras de negócio, casos de uso, fluxos "
                "críticos, modelo entidade-relacionamento e 5 decisões de arquitetura registradas (ADRs).",
                "Perfis de solicitante, atendente, gestor e administrador; chamados com SLA, pausa e fechamento automático, "
                "ativos de TI, painel gerencial e trilha de auditoria.",
                "Fluxos validados por testes unitários, de integração e no navegador (Playwright). " + ITSM_DEMO,
            ]},
            {"head": "brasil-econ-dashboard — dados do Banco Central | PostgreSQL, SQL, Power BI, Node.js", "items": [
                "ETL agendado de 5 séries desde 2005, 7 consultas analíticas em SQL e relatório no Power BI com Power Query e DAX.",
                ECON_DEMO,
            ]},
            {"head": "Syre — gestão financeira para pequenas e médias empresas | React, Node.js, PostgreSQL", "items": [
                "Clientes, fornecedores, estoque, vendas e contas a receber, com pagamento parcial, perfis de acesso e 280 testes automatizados. "
                + SYRE_DEMO,
            ]},
        ]),
        ("Formação e idiomas", formacao_e_idiomas()),
        ("Competências", [
            "<b>Análise:</b> levantamento de requisitos, regras de negócio, casos de uso, UML e diagramas de fluxo de dados, "
            "documentação técnica, Scrum e Kanban",
            "<b>Dados:</b> SQL (PostgreSQL, MySQL), modelagem relacional, Excel avançado (tabelas dinâmicas, Power Query), Power BI",
            "<b>Desenvolvimento:</b> Node.js, TypeScript, React, Next.js, APIs REST, OpenAPI · Git, GitHub Actions, Docker",
            "<b>Da graduação:</b> sistemas ERP, Microsoft 365, redes TCP/IP, Windows Server, Linux e fundamentos de AWS",
        ]),
    ],
}

# ---------------------------------------------------------------------------------------------
# 3. Analista de Dados
# ---------------------------------------------------------------------------------------------

ANALISTA_DADOS = {
    "file": "cv-matheus-ansel-analista-dados.pdf",
    "doc_title": "Matheus de Almeida Ansel - Currículo - Analista de Dados",
    "subject": "Currículo de Analista de Dados",
    "role": "Analista de Dados | SQL · Power BI · Excel avançado · ETL",
    "contact": CONTACT_PT,
    "sections": [
        ("Resumo", (
            "Formado em Análise e Desenvolvimento de Sistemas, com base técnica para trabalhar dados de ponta a ponta: "
            "coleta e tratamento (ETL), consultas analíticas em SQL, modelagem e relatórios no Power BI. Construí um "
            "projeto com dados reais do Banco Central, de 2005 até hoje, com consultas SQL testadas e relatório no Power BI. "
            "Também desenvolvo sistemas web e atendo usuários em suporte técnico desde 2019."
        )),
        ("Projeto de dados", [
            {"head": "brasil-econ-dashboard — Selic, inflação e dólar | PostgreSQL, SQL, Power BI, Power Query, DAX", "items": [
                "ETL agendado e idempotente que coleta 5 séries do Banco Central (meta Selic, Selic diária, IPCA mensal, "
                "IPCA 12 meses e dólar) desde 2005 e grava em PostgreSQL.",
                "7 consultas analíticas em SQL, cada uma respondendo a uma pergunta de negócio: inflação composta por ano, "
                "decisões do Copom, juro real pela equação de Fisher, correlação entre Selic e IPCA por defasagem e "
                "volatilidade do dólar (funções de janela, LAG, RANK e correlação).",
                "Relatório no Power BI em 3 páginas, sobre modelo estrela, com tratamento no Power Query e medidas em DAX; "
                "a inflação anual confere com os números oficiais do IBGE (10,7% em 2015 e 10,1% em 2021).",
                "Consultas conferidas por testes automatizados no CI, contra PostgreSQL real. " + ECON_DEMO,
            ]},
        ]),
        ("Experiência", [
            {"head": DEV_HEAD, "items": [
                OFICINA_PROBLEMA,
                "Estruturei os dados de clientes, veículos e ordens de serviço, com painel de faturamento, filtros por data e "
                "exportação em CSV. Vendido por contrato e em uso, com mais de 20 veículos cadastrados.",
                OFICINA_DEMO,
            ]},
            {"head": SUPORTE_HEAD, "items": [SUPORTE_CURTO]},
            {"head": VOLUNTARIO_HEAD, "items": [VOLUNTARIO_EQUIPE + " " + VOLUNTARIO_NUMEROS]},
        ]),
        ("Outros projetos", [
            {"head": "ITSM e Syre — sistemas com painéis gerenciais | PostgreSQL, Node.js, React", "items": [
                "ITSM: painel com volume de chamados e cumprimento de SLA, sobre um modelo relacional documentado. " + ITSM_DEMO,
                "Syre: painel de vendas e contas a receber para pequenas e médias empresas. " + SYRE_DEMO,
            ]},
        ]),
        ("Formação e idiomas", formacao_e_idiomas()),
        ("Competências", [
            "<b>SQL:</b> PostgreSQL e MySQL, JOINs, agregações, funções de janela, modelagem relacional",
            "<b>BI e planilhas:</b> Power BI (Power Query, DAX, modelo estrela), Excel avançado (tabelas dinâmicas, Power Query)",
            "<b>Engenharia de dados:</b> ETL agendado e idempotente, consumo de APIs públicas, Node.js, TypeScript, Redis",
            "<b>Ferramentas:</b> Git, GitHub Actions, Docker",
        ]),
    ],
}

# ---------------------------------------------------------------------------------------------
# 4. Suporte de TI / Help Desk
# ---------------------------------------------------------------------------------------------

SUPORTE = {
    "file": "cv-matheus-ansel-suporte-ti.pdf",
    "doc_title": "Matheus de Almeida Ansel - Currículo - Suporte de TI",
    "subject": "Currículo de Suporte Técnico de TI e Help Desk",
    "role": "Suporte Técnico de TI | Help Desk · Service Desk",
    "contact": CONTACT_PT[:1] + [CONTACT_PT[1] + " · CNH B e carro próprio"],
    "sections": [
        ("Resumo", (
            "Técnico de suporte de TI desde 2019, com atendimento presencial e remoto a usuários em computadores e notebooks. "
            "Formado em Análise e Desenvolvimento de Sistemas, construí um sistema de service desk com chamados, SLA e "
            "gestão de ativos, e entendo o atendimento dos dois lados: de quem abre o chamado e de quem resolve."
        )),
        ("Experiência", [
            {"head": SUPORTE_HEAD, "items": [
                "Atendimento a pessoas físicas, presencial e por acesso remoto (TeamViewer).",
                "Diagnóstico de problemas de hardware e software em computadores e notebooks.",
                "Formatação e instalação de sistemas, montagem e troca de peças.",
                "Remoção de vírus e correção de lentidão; suporte remoto quando o problema é de software, evitando deslocamento.",
            ]},
            {"head": DEV_HEAD, "items": [
                "Desenvolvi sozinho o sistema de uma oficina mecânica real, do levantamento com o dono ao deploy: site, "
                "presença no Google e gestão de clientes, veículos e ordens de serviço. Vendido por contrato e em uso, com "
                "mais de 20 veículos cadastrados. " + OFICINA_DEMO,
            ]},
            {"head": VOLUNTARIO_HEAD, "items": [VOLUNTARIO_EQUIPE, VOLUNTARIO_NUMEROS]},
        ]),
        ("Projeto de service desk", [
            {"head": "ITSM — gestão de chamados e ativos de TI | NestJS, PostgreSQL, Next.js", "items": [
                "Abertura e acompanhamento de chamados com prioridade, categoria, anexos e SLA, com pausa e fechamento automático.",
                "Perfis de solicitante, atendente e gestor; nota interna invisível ao solicitante e comentário público.",
                "Cadastro de ativos de TI, painel com cumprimento de SLA e trilha de auditoria. " + ITSM_DEMO,
            ]},
        ]),
        ("Formação e idiomas", formacao_e_idiomas()),
        ("Conhecimentos", [
            "<b>Sistemas:</b> Windows, Linux, Microsoft 365; instalação, configuração e formatação",
            "<b>Hardware:</b> montagem, diagnóstico e troca de peças de computadores e notebooks",
            "<b>Acesso remoto:</b> TeamViewer",
            "<b>Da graduação:</b> redes TCP/IP e LAN, Active Directory, Windows Server, virtualização e backup; noções de "
            "firewall, switch, roteador e access point",
        ]),
    ],
}

# ---------------------------------------------------------------------------------------------
# Ingles (desenvolvedor)
# ---------------------------------------------------------------------------------------------

EN = {
    "file": "cv-matheus-ansel-en.pdf",
    "doc_title": "Matheus de Almeida Ansel - Resume",
    "subject": "Back-end and Full Stack Developer resume",
    "role": "Back-end and Full Stack Developer | Node.js · TypeScript · React · PostgreSQL",
    "contact": [
        f"{link(LINKS['email'], 'contato.matheusansel@gmail.com')} · WhatsApp: {link(LINKS['whatsapp'], '+55 21 98691-9858')}"
        " · Rio de Janeiro, Brazil (open to remote work)",
        f"{link(LINKS['linkedin'], 'linkedin.com/in/matheusansel')} · {link(LINKS['github'], 'github.com/MatheusAnsel')}"
        f" · Portfolio: {link(LINKS['portfolio'], 'matheusansel-dev.vercel.app')}",
    ],
    "sections": [
        ("Summary", (
            "Back-end and Full Stack developer who takes web systems from requirements to deployment. I built on my own, and "
            "sold under contract, the management system of a real auto repair shop, now in use with more than 20 vehicles. "
            "I keep public projects with automated tests, CI and documented APIs, and I have worked in IT support since 2019."
        )),
        ("Experience", [
            {"head": "Full Stack Developer — Self-employed | Jan 2024 – Present", "items": [
                "Built on my own, from requirements with the owner to deployment, the system of an auto repair shop in Rio de "
                "Janeiro that did not show up in searches and had no control over vehicles: staff often did not know whose car "
                "it was or what was wrong with it, and cars were sometimes picked up by someone other than the person who left them.",
                "Customer, vehicle and work order management, with owner, contact, problem, photo, parts and labor recorded "
                "per vehicle. Sold under contract and in use, with more than 20 vehicles.",
                "Updated the shop's Google profile and connected it to a website on its own domain, with service pages and "
                "local SEO, verified in Google Search Console.",
                "Next.js, TypeScript and PostgreSQL (Supabase) with Row Level Security, tests and CI; infrastructure in the "
                "client's name for about US$ 14 a month vs US$ 45 for the alternative; WhatsApp Cloud API quotes ready for activation.",
                demo_code("https://parada799.vercel.app", "Sistema-para-oficina", "Demo", "Code"),
            ]},
            {"head": "IT Support Technician — Self-employed | Dec 2019 – Present", "items": [
                "On-site and remote (TeamViewer) support for individuals on desktops and laptops: diagnosis, OS installs, "
                "assembly, part replacement, malware removal and performance fixes.",
            ]},
            {"head": "Online Community Management — Volunteer | Feb 2023 – Dec 2024", "items": [
                "Led the management team of an online community with about 230 daily active members; the team grew from 8 to "
                "as many as 56 people, I recruited and trained about 30 and organized about 6 large events.",
            ]},
        ]),
        ("Projects", [
            {"head": "Syre — financial management for small and mid-sized companies | React, TypeScript, Node.js, PostgreSQL", "items": [
                "Customers, suppliers, inventory, sales and receivables, with partial payments, rotating refresh tokens, access "
                "profiles, an OpenAPI-documented API and 280 automated tests.",
                demo_code("https://syre-six.vercel.app", "syre", "Demo", "Code"),
            ]},
            {"head": "ITSM — IT service desk and asset management | NestJS, Prisma, PostgreSQL, Next.js, Docker", "items": [
                "Tickets with SLA and automatic closing, IT assets, management dashboard and audit trail; unit, integration "
                "(real PostgreSQL) and browser (Playwright) tests.",
                demo_code("https://itsm-demo-six.vercel.app", "ITSM", "Demo", "Code"),
            ]},
            {"head": "brasil-econ-dashboard — Brazilian Central Bank data | Node.js, TypeScript, PostgreSQL, Redis, Power BI", "items": [
                "Scheduled, idempotent ETL of 5 series since 2005, Redis-cached API with OpenAPI docs, 7 analytical SQL "
                "queries and a Power BI report built with Power Query and DAX.",
                demo_code("https://brasil-econ-dashboard-apps.vercel.app", "brasil-econ-dashboard", "Demo", "Code"),
            ]},
        ]),
        ("Education and languages", [
            "<b>Associate degree in Systems Analysis and Development</b> — UNISUAM | Jun 2022 – Dec 2024",
            "Programming Fundamentals with C# and .NET — Udemy (2026)",
            "<b>Languages:</b> Portuguese (native) · English (intermediate)",
        ]),
        ("Technical skills", [
            "<b>Back end:</b> Node.js, TypeScript, Express, NestJS, REST APIs, OpenAPI, JWT, Prisma, Zod, Python (FastAPI)",
            "<b>Front end and data:</b> React, Next.js, Tailwind CSS · PostgreSQL, Redis, MySQL, SQL, Power BI, Excel",
            "<b>Infrastructure and testing:</b> Docker, GitHub Actions, Vercel, Render, Supabase · Vitest, Jest, Supertest, Playwright",
        ]),
    ],
}

CVS = [DEV, ANALISTA_SISTEMAS, ANALISTA_DADOS, SUPORTE, EN]

if __name__ == "__main__":
    for cv in CVS:
        pages = build(PUBLIC / cv["file"], cv)
        print(f"{cv['file']}: {pages} página(s)")
        if pages != 1:
            raise SystemExit(f"{cv['file']} passou de uma página")
    shutil.copyfile(PUBLIC / DEV["file"], PUBLIC / "cv-matheus-ansel.pdf")
    print("cv-matheus-ansel.pdf: cópia da versão de desenvolvedor")
