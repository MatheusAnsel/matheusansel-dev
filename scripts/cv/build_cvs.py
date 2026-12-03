"""Gera os curriculos em PDF que o portfolio oferece para download.

Uso:  python3 scripts/cv/build_cvs.py

Sao quatro versoes, uma por tipo de vaga:
- public/cv-matheus-ansel-desenvolvedor.pdf    Desenvolvedor Back-end / Full Stack
- public/cv-matheus-ansel-analista-sistemas.pdf Analista de Sistemas
- public/cv-matheus-ansel-analista-dados.pdf    Analista de Dados
- public/cv-matheus-ansel-suporte-ti.pdf        Suporte de TI / Help Desk
Cada uma tem a versao em ingles, com o mesmo nome terminado em -en.pdf (o site troca quando muda para EN).
- public/cv-matheus-ansel.pdf                   copia da versao de desenvolvedor, para links antigos
- public/cv-matheus-ansel-en.pdf                copia da versao de desenvolvedor em ingles, para links antigos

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
    "portfolio": "https://matheusansel.com",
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
    f" · Portfólio: {link(LINKS['portfolio'], 'matheusansel.com')}",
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

JAVA_HEAD = "payment-patterns-api — API de pagamentos (Bootcamp Itaú Java com IA, DIO) | Java 21, Spring Boot 3.5, PostgreSQL, Flyway, Docker"
JAVA_ITEM = (
    "Pix, cartão e boleto com regras próprias de taxa, parcelamento e aprovação: Strategy por método, antifraude em "
    "Chain of Responsibility e notificação só após o commit; 72 testes e CI no GitHub Actions."
)

DEV_HEAD = "Desenvolvedor Full Stack e Analista de Sistemas — Autônomo | ago/2026 – atual"

FORMACAO_PT = [
    "<b>Tecnologia em Análise e Desenvolvimento de Sistemas</b> — UNISUAM (Centro Universitário Augusto Motta) | "
    "jun/2022 – dez/2024",
    "<b>Cursos (2026):</b> Bootcamp Itaú Java com Inteligência Artificial (DIO) · Cisco Networking Academy (Fundamentos da Análise de Dados, Data Science Essentials with Python, Conceitos Básicos de Redes) · AWS Cloud Practitioner Essentials · Udemy (Fundamentos de Programação com C# e .NET)",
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
    "role": "Desenvolvedor Full Stack e Back-end | Node.js · TypeScript · React · PostgreSQL",
    "contact": CONTACT_PT,
    "sections": [
        ("Resumo", (
            "Desenvolvedor Full Stack e Back-end que conduz sistemas web do levantamento de requisitos ao deploy. "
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
                "Refresh token rotativo, perfis de acesso e API documentada em OpenAPI; 290 testes automatizados e CI no GitHub Actions.",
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
            {"head": JAVA_HEAD, "items": [JAVA_ITEM + " Código: " + gh("payment-patterns-api")]},
        ]),
        ("Formação e idiomas", formacao_e_idiomas()),
        ("Habilidades técnicas", [
            "<b>Back-end:</b> Node.js, TypeScript, Express, NestJS, APIs REST, OpenAPI, JWT, Prisma, Zod · Java e Spring Boot (projetos de estudo) · Python (FastAPI)",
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
            "Tecnólogo em Análise e Desenvolvimento de Sistemas (UNISUAM, 2024). Como autônomo, levanto requisitos com o "
            "cliente, documento regras de negócio e acompanho o sistema da especificação ao uso. Desenvolvi e implantei o "
            "sistema de gestão de uma oficina mecânica, vendido por contrato e em uso com mais de 20 veículos cadastrados, e "
            "especifiquei um service desk com SLA, perfis de acesso e trilha de auditoria. Atendo usuários em suporte técnico "
            "de TI desde 2019."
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
                "Clientes, fornecedores, estoque, vendas e contas a receber, com pagamento parcial, perfis de acesso e 290 testes automatizados. "
                + SYRE_DEMO,
            ]},
            {"head": JAVA_HEAD, "items": [JAVA_ITEM + " Código: " + gh("payment-patterns-api")]},
        ]),
        ("Formação e idiomas", formacao_e_idiomas()),
        ("Competências", [
            "<b>Análise:</b> levantamento de requisitos, regras de negócio, casos de uso, UML e diagramas de fluxo de dados, "
            "documentação técnica, Scrum e Kanban",
            "<b>Dados:</b> SQL (PostgreSQL, MySQL), modelagem relacional, Excel avançado (tabelas dinâmicas, Power Query), Power BI",
            "<b>Desenvolvimento:</b> Node.js, TypeScript, React, Next.js, APIs REST, OpenAPI · Java e Spring Boot (projetos de estudo) · Git, GitHub Actions, Docker",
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
            "<b>Python:</b> pandas para limpeza, transformação e análise exploratória de dados",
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

CONTACT_EN = [
    f"{link(LINKS['email'], 'contato.matheusansel@gmail.com')} · WhatsApp: {link(LINKS['whatsapp'], '+55 21 98691-9858')}"
    " · Rio de Janeiro, Brazil (open to remote and hybrid work)",
    f"{link(LINKS['linkedin'], 'linkedin.com/in/matheusansel')} · {link(LINKS['github'], 'github.com/MatheusAnsel')}"
    f" · Portfolio: {link(LINKS['portfolio'], 'matheusansel.com')}",
]


def dc(demo: str, repo: str) -> str:
    return demo_code(demo, repo, "Demo", "Code")


SHOP_DEMO_EN = dc("https://parada799.vercel.app", "Sistema-para-oficina")
SYRE_DEMO_EN = dc("https://syre-six.vercel.app", "syre")
ITSM_DEMO_EN = dc("https://itsm-demo-six.vercel.app", "ITSM")
ECON_DEMO_EN = dc("https://brasil-econ-dashboard-apps.vercel.app", "brasil-econ-dashboard")

SHOP_PROBLEM_EN = (
    "Single-handedly built and deployed a management system for an auto repair shop in Rio de Janeiro, from "
    "gathering requirements with the owner to production. The shop did not show up in searches and had no control over vehicles: staff often did not know whose car it "
    "was or what was wrong with it, and cars were sometimes picked up by someone other than the person who left them."
)
JAVA_HEAD_EN = "payment-patterns-api — payments API (Itaú Java with AI Bootcamp, DIO) | Java 21, Spring Boot 3.5, PostgreSQL, Flyway, Docker"
JAVA_ITEM_EN = (
    "Pix, credit card and boleto payments, each with its own fee, installment and approval rules: one Strategy per "
    "method, Chain of Responsibility fraud checks and notifications sent only after commit; 72 tests and CI on GitHub Actions."
)
DEV_HEAD_EN = "Full Stack Developer and Systems Analyst — Self-employed | Aug 2026 – Present"
SUPPORT_HEAD_EN = "IT Support Technician — Self-employed | Dec 2019 – Present"
SUPPORT_SHORT_EN = (
    "On-site and remote (TeamViewer) support for individuals on desktops and laptops: diagnosis, OS installs, "
    "assembly, part replacement, malware removal and performance fixes."
)
VOLUNTEER_HEAD_EN = "Online Community Management — Volunteer | Feb 2023 – Dec 2024"
VOLUNTEER_TEAM_EN = (
    "Led the management team of an online community with about 230 daily active members, in charge of recruiting, "
    "selecting and training its members."
)
VOLUNTEER_NUMBERS_EN = (
    "The team grew from 8 to as many as 56 people; I recruited and trained about 30 and organized about 6 large events "
    "and several smaller ones."
)
EDUCATION_EN = [
    "<b>Associate degree in Systems Analysis and Development</b> — UNISUAM (Centro Universitário Augusto Motta) | "
    "Jun 2022 – Dec 2024",
    "<b>Courses (2026):</b> Itaú Java with Artificial Intelligence Bootcamp (DIO) · Cisco Networking Academy (Data Analytics Essentials, Data Science Essentials with Python, Networking Basics) · AWS Cloud Practitioner Essentials · Udemy (C# and .NET Programming Fundamentals)",
    "<b>Languages:</b> Portuguese (native) · English (intermediate)",
]

EN = {
    "file": "cv-matheus-ansel-desenvolvedor-en.pdf",
    "doc_title": "Matheus de Almeida Ansel - Resume",
    "subject": "Full Stack and Back-end Developer resume",
    "role": "Full Stack and Back-end Developer | Node.js · TypeScript · React · PostgreSQL",
    "contact": CONTACT_EN,
    "sections": [
        ("Summary", (
            "Full Stack and Back-end developer who takes web systems from requirements to deployment. I independently built "
            "and sold, under contract, the management system of a real auto repair shop, now in use with more than 20 "
            "vehicles. I maintain public projects with automated tests, CI and documented APIs, and have worked in IT support "
            "since 2019."
        )),
        ("Experience", [
            {"head": DEV_HEAD_EN, "items": [
SHOP_PROBLEM_EN,
                "Built customer, vehicle and work order management, recording owner, contact, issue, photo, parts and labor "
                "for each vehicle. Sold under contract and in use, with more than 20 vehicles.",
                "Updated the shop's Google profile and connected it to a website on its own domain, with service pages and "
                "local SEO, verified in Google Search Console.",
                "Next.js, TypeScript and PostgreSQL (Supabase) with Row Level Security, tests and CI; infrastructure in the "
                "client's name for about US$ 14 a month vs US$ 45 for the alternative; quote requests via WhatsApp Cloud API, ready to go live.",
                demo_code("https://parada799.vercel.app", "Sistema-para-oficina", "Demo", "Code"),
            ]},
            {"head": SUPPORT_HEAD_EN, "items": [SUPPORT_SHORT_EN]},
            {"head": "Online Community Management — Volunteer | Feb 2023 – Dec 2024", "items": [
                "Led the management team of an online community with about 230 daily active members; the team grew from 8 to "
                "as many as 56 people, I recruited and trained about 30 and organized about 6 large events.",
            ]},
        ]),
        ("Projects", [
            {"head": "Syre — financial management for small and mid-sized companies | React, TypeScript, Node.js, PostgreSQL", "items": [
                "Customers, suppliers, inventory, sales and receivables, with partial payments, rotating refresh tokens, access "
                "profiles, an OpenAPI-documented API and 290 automated tests.",
                demo_code("https://syre-six.vercel.app", "syre", "Demo", "Code"),
            ]},
            {"head": "ITSM — IT service desk and asset management | NestJS, Prisma, PostgreSQL, Next.js, Docker", "items": [
                "Tickets with SLA and automatic closing, IT assets, management dashboard and audit trail; unit, integration "
                "(real PostgreSQL) and browser (Playwright) tests.",
                demo_code("https://itsm-demo-six.vercel.app", "ITSM", "Demo", "Code"),
            ]},
            {"head": "brasil-econ-dashboard — Central Bank of Brazil data | Node.js, TypeScript, PostgreSQL, Redis, Power BI", "items": [
                "Scheduled, idempotent ETL of 5 series since 2005, Redis-cached API with OpenAPI docs, 7 analytical SQL "
                "queries and a Power BI report built with Power Query and DAX.",
                demo_code("https://brasil-econ-dashboard-apps.vercel.app", "brasil-econ-dashboard", "Demo", "Code"),
            ]},
            {"head": JAVA_HEAD_EN, "items": [JAVA_ITEM_EN + " Code: " + gh("payment-patterns-api")]},
        ]),
        ("Education and languages", EDUCATION_EN),
        ("Technical skills", [
            "<b>Back-end:</b> Node.js, TypeScript, Express, NestJS, REST APIs, OpenAPI, JWT, Prisma, Zod · Java and Spring Boot (study projects) · Python (FastAPI)",
            "<b>Front-end and data:</b> React, Next.js, Tailwind CSS · PostgreSQL, Redis, MySQL, SQL, Power BI, Excel",
            "<b>Infrastructure and testing:</b> Docker, GitHub Actions, Vercel, Render, Supabase · Vitest, Jest, Supertest, Playwright",
        ]),
    ],
}

SYSTEMS_EN = {
    "file": "cv-matheus-ansel-analista-sistemas-en.pdf",
    "doc_title": "Matheus de Almeida Ansel - Resume - Systems Analyst",
    "subject": "Systems Analyst resume",
    "role": "Systems Analyst | Requirements, business rules, SQL and web development",
    "contact": CONTACT_EN,
    "sections": [
        ("Summary", (
            "Systems Analysis and Development graduate (UNISUAM, 2024). As a freelancer, I gather requirements from clients, "
            "document business rules and follow each system from specification to real use. I built and deployed the "
            "management system of an auto repair shop, sold under contract and in use with more than 20 vehicles, and "
            "specified a service desk with SLA, access profiles and an audit trail. Providing IT support to end users since 2019."
        )),
        ("Experience", [
            {"head": DEV_HEAD_EN, "items": [
                SHOP_PROBLEM_EN,
                "Turned those problems into system rules: every vehicle with owner, contact, problem, photo, parts and labor "
                "recorded, and work orders with a validated status flow. Sold under contract and in use, with more than 20 vehicles.",
                "Updated the shop's Google profile, which was outdated and had no website, and connected it to a website on its "
                "own domain, with service pages and local SEO, verified in Google Search Console.",
                "Written contract defining scope, bug-fix period and maintenance; infrastructure in the client's name.",
                SHOP_DEMO_EN,
            ]},
            {"head": SUPPORT_HEAD_EN, "items": [SUPPORT_SHORT_EN]},
            {"head": VOLUNTEER_HEAD_EN, "items": [VOLUNTEER_TEAM_EN, VOLUNTEER_NUMBERS_EN]},
        ]),
        ("Projects", [
            {"head": "ITSM — IT service desk and asset management | NestJS, Prisma, PostgreSQL, Next.js", "items": [
                "Specification with scope, functional and non-functional requirements, business rules, use cases, critical "
                "flows, an entity-relationship model and 5 recorded architecture decisions (ADRs).",
                "Requester, agent, manager and administrator profiles; tickets with SLA, pause and automatic closing, IT "
                "assets, management dashboard and audit trail.",
                "Flows validated by unit, integration and browser (Playwright) tests. " + ITSM_DEMO_EN,
            ]},
            {"head": "brasil-econ-dashboard — Central Bank of Brazil data | PostgreSQL, SQL, Power BI, Node.js", "items": [
                "Scheduled ETL of 5 series since 2005, 7 analytical SQL queries and a Power BI report with Power Query and DAX.",
                ECON_DEMO_EN,
            ]},
            {"head": "Syre — financial management for small and mid-sized companies | React, Node.js, PostgreSQL", "items": [
                "Customers, suppliers, inventory, sales and receivables, with partial payments, access profiles and 290 "
                "automated tests. " + SYRE_DEMO_EN,
            ]},
            {"head": JAVA_HEAD_EN, "items": [JAVA_ITEM_EN + " Code: " + gh("payment-patterns-api")]},
        ]),
        ("Education and languages", EDUCATION_EN),
        ("Skills", [
            "<b>Analysis:</b> requirements gathering, business rules, use cases, UML and data flow diagrams, technical "
            "documentation, Scrum and Kanban",
            "<b>Data:</b> SQL (PostgreSQL, MySQL), relational modeling, advanced Excel (pivot tables, Power Query), Power BI",
            "<b>Development:</b> Node.js, TypeScript, React, Next.js, REST APIs, OpenAPI · Java and Spring Boot (study projects) · Git, GitHub Actions, Docker",
            "<b>From my degree:</b> ERP systems, Microsoft 365, TCP/IP networking, Windows Server, Linux and AWS fundamentals",
        ]),
    ],
}

DATA_EN = {
    "file": "cv-matheus-ansel-analista-dados-en.pdf",
    "doc_title": "Matheus de Almeida Ansel - Resume - Data Analyst",
    "subject": "Data Analyst resume",
    "role": "Data Analyst | SQL · Power BI · Advanced Excel · ETL",
    "contact": CONTACT_EN,
    "sections": [
        ("Summary", (
            "Systems Analysis and Development graduate with the technical base to work with data end to end: collection "
            "and processing (ETL), analytical SQL queries, modeling and Power BI reports. I built a project with real "
            "Central Bank of Brazil data, from 2005 to today, with tested SQL queries and a Power BI report. I also build "
            "web systems and have supported users in IT since 2019."
        )),
        ("Data project", [
            {"head": "brasil-econ-dashboard — interest rates, inflation and the dollar | PostgreSQL, SQL, Power BI, Power Query, DAX", "items": [
                "Scheduled, idempotent ETL that collects 5 Central Bank series (Selic target, daily Selic, monthly IPCA, "
                "12-month IPCA and the dollar) since 2005 and stores them in PostgreSQL.",
                "7 analytical SQL queries, each answering a business question: compounded yearly inflation, central bank "
                "rate decisions, real interest by the Fisher equation, lagged correlation between interest and inflation, "
                "and dollar volatility (window functions, LAG, RANK and correlation).",
                "3-page Power BI report on a star schema, with transformations in Power Query and measures in DAX; yearly "
                "inflation matches the official IBGE figures (10.7% in 2015 and 10.1% in 2021).",
                "Queries checked by automated tests in CI against a real PostgreSQL. " + ECON_DEMO_EN,
            ]},
        ]),
        ("Experience", [
            {"head": DEV_HEAD_EN, "items": [
                SHOP_PROBLEM_EN,
                "Structured customer, vehicle and work order data, with a revenue dashboard, date filters and CSV export. "
                "Sold under contract and in use, with more than 20 vehicles.",
                SHOP_DEMO_EN,
            ]},
            {"head": SUPPORT_HEAD_EN, "items": [SUPPORT_SHORT_EN]},
            {"head": VOLUNTEER_HEAD_EN, "items": [VOLUNTEER_TEAM_EN + " " + VOLUNTEER_NUMBERS_EN]},
        ]),
        ("Other projects", [
            {"head": "ITSM and Syre — systems with management dashboards | PostgreSQL, Node.js, React", "items": [
                "ITSM: dashboard with ticket volume and SLA compliance, on a documented relational model. " + ITSM_DEMO_EN,
                "Syre: sales and receivables dashboard for small and mid-sized companies. " + SYRE_DEMO_EN,
            ]},
        ]),
        ("Education and languages", EDUCATION_EN),
        ("Skills", [
            "<b>SQL:</b> PostgreSQL and MySQL, JOINs, aggregations, window functions, relational modeling",
            "<b>BI and spreadsheets:</b> Power BI (Power Query, DAX, star schema), advanced Excel (pivot tables, Power Query)",
            "<b>Python:</b> pandas for data cleaning, transformation and exploratory analysis",
            "<b>Data engineering:</b> scheduled and idempotent ETL, public APIs, Node.js, TypeScript, Redis",
            "<b>Tools:</b> Git, GitHub Actions, Docker",
        ]),
    ],
}

SUPPORT_EN = {
    "file": "cv-matheus-ansel-suporte-ti-en.pdf",
    "doc_title": "Matheus de Almeida Ansel - Resume - IT Support",
    "subject": "IT Support and Help Desk resume",
    "role": "IT Support Technician | Help Desk · Service Desk",
    "contact": CONTACT_EN[:1] + [CONTACT_EN[1] + " · Driver's license (B) and own car"],
    "sections": [
        ("Summary", (
            "IT support technician since 2019, providing on-site and remote support to users on desktops and laptops. "
            "Systems Analysis and Development graduate; I built a service desk system with tickets, SLA and asset "
            "management, so I understand support from both sides: the person who opens the ticket and the one who solves it."
        )),
        ("Experience", [
            {"head": SUPPORT_HEAD_EN, "items": [
                "On-site and remote (TeamViewer) support for individuals.",
                "Diagnosis of hardware and software problems on desktops and laptops.",
                "OS installs, assembly and part replacement.",
                "Malware removal and performance fixes; remote support when the issue is software, avoiding a trip.",
            ]},
            {"head": DEV_HEAD_EN, "items": [
                "Single-handedly built a management system for a real auto repair shop, from gathering requirements with the "
                "owner to deployment: website, Google presence and customer, vehicle and work order management. Sold under contract and in use, "
                "with more than 20 vehicles. " + SHOP_DEMO_EN,
            ]},
            {"head": VOLUNTEER_HEAD_EN, "items": [VOLUNTEER_TEAM_EN, VOLUNTEER_NUMBERS_EN]},
        ]),
        ("Service desk project", [
            {"head": "ITSM — IT ticket and asset management | NestJS, PostgreSQL, Next.js", "items": [
                "Opening and tracking tickets with priority, category, attachments and SLA, with pause and automatic closing.",
                "Requester, agent and manager profiles; internal notes hidden from the requester and public comments.",
                "IT asset records, SLA compliance dashboard and audit trail. " + ITSM_DEMO_EN,
            ]},
        ]),
        ("Education and languages", EDUCATION_EN),
        ("Knowledge", [
            "<b>Systems:</b> Windows, Linux, Microsoft 365; installation, configuration and OS reinstalls",
            "<b>Hardware:</b> assembly, diagnosis and part replacement on desktops and laptops",
            "<b>Remote access:</b> TeamViewer",
            "<b>From my degree:</b> TCP/IP and LAN networking, Active Directory, Windows Server, virtualization and backup; "
            "basics of firewalls, switches, routers and access points",
        ]),
    ],
}

CVS = [DEV, ANALISTA_SISTEMAS, ANALISTA_DADOS, SUPORTE, EN, SYSTEMS_EN, DATA_EN, SUPPORT_EN]

if __name__ == "__main__":
    for cv in CVS:
        pages = build(PUBLIC / cv["file"], cv)
        print(f"{cv['file']}: {pages} página(s)")
        if pages != 1:
            raise SystemExit(f"{cv['file']} passou de uma página")
    shutil.copyfile(PUBLIC / DEV["file"], PUBLIC / "cv-matheus-ansel.pdf")
    shutil.copyfile(PUBLIC / EN["file"], PUBLIC / "cv-matheus-ansel-en.pdf")
    print("cv-matheus-ansel.pdf e cv-matheus-ansel-en.pdf: cópias da versão de desenvolvedor")
