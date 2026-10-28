"""Gera os curriculos em PDF (public/cv-matheus-ansel.pdf e public/cv-matheus-ansel-en.pdf).

Uso:  python3 scripts/cv/build_cvs.py

Regras:
- Uma pagina, layout simples (passa bem por sistemas de triagem), texto em preto e links em azul sublinhado.
- Todo link e clicavel e completo. Antes de mudar um link, confira que ele abre.
- Sem emojis. Nada que nao esteja no perfil do GitHub, no portfolio ou nos READMEs.
"""
from pathlib import Path

from reportlab.lib.colors import HexColor, black

LINK_BLUE = "#0645AD"
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.units import mm
from reportlab.platypus import HRFlowable, ListFlowable, ListItem, Paragraph, SimpleDocTemplate, Spacer

ROOT = Path(__file__).resolve().parents[2]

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


BASE = dict(fontName="Helvetica", textColor=black, alignment=TA_LEFT)
S = {
    "name": ParagraphStyle("name", **{**BASE, "fontName": "Helvetica-Bold"}, fontSize=20, leading=24),
    "title": ParagraphStyle("title", **{**BASE, "fontName": "Helvetica-Bold"}, fontSize=10.5, leading=14, spaceBefore=2),
    "contact": ParagraphStyle("contact", **BASE, fontSize=8.6, leading=11.4),
    "h": ParagraphStyle("h", **{**BASE, "fontName": "Helvetica-Bold"}, fontSize=9.8, leading=12, spaceBefore=6),
    "body": ParagraphStyle("body", **BASE, fontSize=8.5, leading=10.6),
    "item": ParagraphStyle("item", **BASE, fontSize=8.5, leading=10.6),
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


def build(path: Path, d: dict, title: str, subject: str):
    doc = SimpleDocTemplate(
        str(path), pagesize=A4, leftMargin=16 * mm, rightMargin=16 * mm, topMargin=9 * mm, bottomMargin=8 * mm,
        title=title, author="Matheus de Almeida Ansel", subject=subject,
    )
    f = [Paragraph("Matheus de Almeida Ansel", S["name"]), Paragraph(d["role"], S["title"])]
    f += [Paragraph(line, S["contact"]) for line in d["contact"]]
    f += section(d["h_summary"]) + [Paragraph(d["summary"], S["body"])]
    f += section(d["h_projects"])
    for p in d["projects"]:
        f.append(Paragraph(p["head"], S["role"]))
        f.append(bullets(p["items"]))
    f += section(d["h_experience"])
    for e in d["experience"]:
        f.append(Paragraph(e["head"], S["role"]))
        f.append(bullets(e["items"]))
    f += section(d["h_education"]) + [Paragraph(t, S["body"]) for t in d["education"]]
    f.append(Paragraph(f"<b>{d['h_languages']}:</b> {d['languages']}", S["body"]))
    f += section(d["h_skills"]) + [bullets(d["skills"])]
    doc.build(f)


PT = {
    "role": "Desenvolvedor Backend e Full Stack | Node.js · TypeScript · React · PostgreSQL",
    "contact": [
        f"WhatsApp: {link(LINKS['whatsapp'], '(21) 98691-9858')} · {link(LINKS['email'], 'contato.matheusansel@gmail.com')}"
        " · Rio de Janeiro, RJ (aberto a remoto)",
        f"{link(LINKS['linkedin'], 'linkedin.com/in/matheusansel')} · {link(LINKS['github'], 'github.com/MatheusAnsel')}"
        f" · Portfólio: {link(LINKS['portfolio'], 'matheusansel-dev.vercel.app')}",
    ],
    "h_summary": "Resumo",
    "summary": (
        "Desenvolvedor Backend e Full Stack que conduz sistemas web sozinho, do levantamento de requisitos ao deploy. "
        "Vendeu e entregou um sistema de gestão para uma oficina mecânica real (contrato de R$ 2.000), que já controla "
        "mais de 20 veículos. Atua há 7 anos em suporte técnico de TI e coordenou a equipe voluntária de uma comunidade "
        "online, que cresceu até 56 pessoas. "
        "Disponível para vagas de Desenvolvedor Back-end, Full Stack ou Analista de Sistemas."
    ),
    "h_projects": "Projetos",
    "projects": [
        {
            "head": "Sistema para Oficina Mecânica — cliente real, em produção | Next.js, TypeScript, PostgreSQL, Redis, Docker",
            "items": [
                "Vendido por contrato de R$ 2.000 e entregue como único responsável: gestão de ordens de serviço, clientes e veículos, já com mais de 20 veículos cadastrados.",
                "Custo de infraestrutura do cliente cerca de 69% menor (US$ 14 contra US$ 45 por mês); site no domínio próprio com SEO local.",
                "Row Level Security em todas as tabelas e testes no CI; orçamento pelo WhatsApp Cloud API (webhook com HMAC) pronto para ativação.",
                f"Demo: {site('https://parada799.vercel.app')} · Código: {gh('Sistema-para-oficina')}",
            ],
        },
        {
            "head": "Syre — controle financeiro | React, TypeScript, Node.js, Express, PostgreSQL",
            "items": [
                "Clientes, fornecedores, estoque, vendas e contas a receber, com refresh token rotativo, perfis de acesso e API documentada em OpenAPI.",
                "280 testes automatizados: 255 no back-end contra PostgreSQL real e 25 no front-end com Testing Library.",
                f"Demo: {site('https://syre-six.vercel.app')} · Código: {gh('syre')}",
            ],
        },
        {
            "head": "ITSM — service desk e ativos de TI | NestJS, Prisma, PostgreSQL, Next.js, Docker",
            "items": [
                "Chamados com SLA e fechamento automático, ativos de TI e trilha de auditoria; refresh token rotativo com detecção de reuso.",
                "Testes unitários, de integração contra PostgreSQL real e no navegador (Playwright); CI com GitHub Actions e imagens Docker.",
                f"Demo: {site('https://itsm-demo-six.vercel.app')} · Código: {gh('ITSM')}",
            ],
        },
        {
            "head": "brasil-econ-dashboard — dados do Banco Central | Node.js, TypeScript, PostgreSQL, Redis, Next.js",
            "items": [
                "ETL agendado e idempotente de 5 séries desde 2005, API com cache em Redis e documentação OpenAPI, análise de Selic, inflação e juro real.",
                "87 testes contra PostgreSQL e Redis reais, com cobertura mínima exigida no CI.",
                f"Demo: {site('https://brasil-econ-dashboard-apps.vercel.app')} · Código: {gh('brasil-econ-dashboard')}",
            ],
        },
        {
            "head": "Outros projetos",
            "items": [
                f"JotaJogaDBD: site entregue a um criador de conteúdo, editável sem programador. {site('https://streamer-landing-page-sigma.vercel.app')} · "
                f"Ecanbuy: loja headless na Shopify Storefront API. {site('https://ecanbuy.vercel.app')}",
                f"agendamento-api: backend multi-tenant em FastAPI. {gh('agendamento-api')} · "
                "Barbearia do Barbio: site e API REST para barbearia real (código privado).",
            ],
        },
    ],
    "h_experience": "Experiência",
    "experience": [
        {
            "head": "Desenvolvedor Full Stack — Autônomo | jan/2024 – atual",
            "items": [
                "Entregou 3 projetos para clientes reais (oficina mecânica, barbearia e criador de conteúdo) como único responsável técnico, do requisito ao deploy na Vercel, Render e Supabase.",
                "Fechou a venda da oficina em contrato próprio, com escopo, prazo de correções e manutenção definidos; sistemas entregues que o cliente opera sozinho.",
            ],
        },
        {
            "head": "Suporte Técnico de TI — Autônomo | 2019 – atual",
            "items": [
                "Diagnóstico, montagem, formatação e conserto de computadores, notebooks e periféricos para clientes residenciais e pequenos negócios; suporte remoto via TeamViewer.",
                "Manutenção preventiva e corretiva recorrente de impressoras e multifuncionais PB e cor.",
            ],
        },
        {
            "head": "Gestão de Comunidade Online — Voluntário | fev/2023 – dez/2024",
            "items": [
                "Coordenou a equipe de moderação de uma comunidade com cerca de 230 membros ativos por dia; a equipe cresceu de 8 para até 56 pessoas.",
                "Recrutou e treinou cerca de 30 membros; organizou 6 eventos de grande porte e dezenas de menores; distribuição de tarefas e mediação de conflitos.",
            ],
        },
        {
            "head": "Comércio Digital — Autônomo | dez/2019 – atual",
            "items": ["Vendas online de ponta a ponta: cadastro de produtos, controle de estoque, atendimento ao cliente e envio."],
        },
    ],
    "h_education": "Formação",
    "education": [
        "<b>Tecnologia em Análise e Desenvolvimento de Sistemas</b> — UNISUAM | jun/2022 – dez/2024",
        "Fundamentos de Programação com C# e .NET — Udemy (2026)",
    ],
    "h_skills": "Habilidades técnicas",
    "skills": [
        "<b>Back-end:</b> Node.js, TypeScript, Express, NestJS, APIs REST, OpenAPI, JWT, Prisma, Zod, Python (FastAPI)",
        "<b>Front-end e dados:</b> React, Next.js, Tailwind CSS · PostgreSQL, Redis, MySQL, modelagem relacional, migrações",
        "<b>Infraestrutura e testes:</b> Docker, GitHub Actions, Vercel, Render, Supabase, fundamentos de AWS · Vitest, Jest, Supertest, Playwright",
        "<b>Segurança e práticas:</b> refresh token rotativo, RLS, rate limiting · Clean Architecture, Scrum e Kanban, casos de uso, UML",
    ],
    "h_languages": "Idiomas",
    "languages": "Português (nativo) · Inglês técnico intermediário",
}

EN = {
    "role": "Back-end and Full Stack Developer | Node.js · TypeScript · React · PostgreSQL",
    "contact": [
        f"{link(LINKS['email'], 'contato.matheusansel@gmail.com')} · WhatsApp: {link(LINKS['whatsapp'], '+55 21 98691-9858')}"
        " · Rio de Janeiro, Brazil (open to remote work)",
        f"{link(LINKS['linkedin'], 'linkedin.com/in/matheusansel')} · {link(LINKS['github'], 'github.com/MatheusAnsel')}"
        f" · Portfolio: {link(LINKS['portfolio'], 'matheusansel-dev.vercel.app')}",
    ],
    "h_summary": "Summary",
    "summary": (
        "Back-end and Full Stack developer who leads web systems end to end, from requirements to deployment. Sold and "
        "delivered a management system to a real auto repair shop (R$ 2,000 contract), now tracking more than 20 vehicles. "
        "7 years in IT support and volunteer lead of an online community moderation team that grew to 56 people. "
        "Looking for a Back-end, Full Stack or Systems Analyst role."
    ),
    "h_projects": "Projects",
    "projects": [
        {
            "head": "Auto Repair Shop System — real client, in production | Next.js, TypeScript, PostgreSQL, Redis, Docker",
            "items": [
                "Sold under a R$ 2,000 contract and delivered as sole developer: work orders, customers and vehicles, already tracking more than 20 vehicles.",
                "Client infrastructure about 69% cheaper (US$ 14 vs US$ 45 per month); website on its own domain with local SEO.",
                "Row Level Security on every table and tests in CI; WhatsApp Cloud API quote flow (HMAC-validated webhook) ready for activation.",
                f"Demo: {site('https://parada799.vercel.app')} · Code: {gh('Sistema-para-oficina')}",
            ],
        },
        {
            "head": "Syre — financial control system | React, TypeScript, Node.js, Express, PostgreSQL",
            "items": [
                "Customers, suppliers, inventory, sales and receivables, with rotating refresh tokens, access profiles and an OpenAPI-documented API.",
                "280 automated tests: 255 back-end tests against a real PostgreSQL and 25 front-end tests with Testing Library.",
                f"Demo: {site('https://syre-six.vercel.app')} · Code: {gh('syre')}",
            ],
        },
        {
            "head": "ITSM — IT service desk and asset management | NestJS, Prisma, PostgreSQL, Next.js, Docker",
            "items": [
                "Tickets with SLA and automatic closing, IT assets and an audit trail; rotating refresh tokens with reuse detection.",
                "Unit tests, integration tests against a real PostgreSQL and browser tests (Playwright); CI on GitHub Actions with Docker images.",
                f"Demo: {site('https://itsm-demo-six.vercel.app')} · Code: {gh('ITSM')}",
            ],
        },
        {
            "head": "brasil-econ-dashboard — Brazilian Central Bank data | Node.js, TypeScript, PostgreSQL, Redis, Next.js",
            "items": [
                "Scheduled, idempotent ETL of 5 series since 2005, an API with Redis caching and OpenAPI docs, and analysis of interest rates, inflation and real interest.",
                "87 tests against a real PostgreSQL and Redis, with minimum coverage enforced in CI.",
                f"Demo: {site('https://brasil-econ-dashboard-apps.vercel.app')} · Code: {gh('brasil-econ-dashboard')}",
            ],
        },
        {
            "head": "Other projects",
            "items": [
                f"JotaJogaDBD: website for a content creator, editable without a developer. {site('https://streamer-landing-page-sigma.vercel.app')} · "
                f"Ecanbuy: headless store on the Shopify Storefront API. {site('https://ecanbuy.vercel.app')}",
                f"agendamento-api: multi-tenant FastAPI back end. {gh('agendamento-api')} · "
                "Barbearia do Barbio: website and REST API for a real barbershop (private code).",
            ],
        },
    ],
    "h_experience": "Experience",
    "experience": [
        {
            "head": "Full Stack Developer — Self-employed | Jan 2024 – Present",
            "items": [
                "Delivered 3 projects to real clients (auto repair shop, barbershop and content creator) as sole technical lead, from requirements to deployment on Vercel, Render and Supabase.",
                "Closed the auto repair shop sale under my own contract, with scope, fix period and maintenance defined; systems the client runs on their own.",
            ],
        },
        {
            "head": "IT Support Technician — Self-employed | 2019 – Present",
            "items": [
                "Diagnosis, assembly, OS reinstalls and repair of desktops, laptops and peripherals for home users and small businesses; remote support with TeamViewer.",
                "Recurring preventive and corrective maintenance of mono and color printers and multifunction devices.",
            ],
        },
        {
            "head": "Online Community Management — Volunteer | Feb 2023 – Dec 2024",
            "items": [
                "Led the moderation team of a community with about 230 daily active members; the team grew from 8 to as many as 56 people.",
                "Recruited and trained about 30 members; organized 6 large events and dozens of smaller ones; task assignment and conflict mediation.",
            ],
        },
        {
            "head": "Digital Commerce — Self-employed | Dec 2019 – Present",
            "items": ["End-to-end online sales: product listings, inventory control, customer service and shipping."],
        },
    ],
    "h_education": "Education",
    "education": [
        "<b>Associate degree in Systems Analysis and Development</b> — UNISUAM | Jun 2022 – Dec 2024",
        "Programming Fundamentals with C# and .NET — Udemy (2026)",
    ],
    "h_skills": "Technical skills",
    "skills": [
        "<b>Back end:</b> Node.js, TypeScript, Express, NestJS, REST APIs, OpenAPI, JWT, Prisma, Zod, Python (FastAPI)",
        "<b>Front end and data:</b> React, Next.js, Tailwind CSS · PostgreSQL, Redis, MySQL, relational modeling, migrations",
        "<b>Infrastructure and testing:</b> Docker, GitHub Actions, Vercel, Render, Supabase, AWS fundamentals · Vitest, Jest, Supertest, Playwright",
        "<b>Security and practices:</b> rotating refresh tokens, RLS, rate limiting · Clean Architecture, Scrum and Kanban, use cases, UML",
    ],
    "h_languages": "Languages",
    "languages": "Portuguese (native) · English (intermediate)",
}

if __name__ == "__main__":
    build(ROOT / "public/cv-matheus-ansel.pdf", PT, "Matheus de Almeida Ansel - Currículo", "Currículo de Desenvolvedor Backend e Full Stack")
    build(ROOT / "public/cv-matheus-ansel-en.pdf", EN, "Matheus de Almeida Ansel - Resume", "Back-end and Full Stack Developer resume")
    print("ok")
