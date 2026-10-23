"""Gera os curriculos em PDF (public/cv-matheus-ansel.pdf e public/cv-matheus-ansel-en.pdf).

Uso:  python3 scripts/cv/build_cvs.py

Regras:
- Uma pagina, layout simples (passa bem por sistemas de triagem), todo o texto em preto.
- Todo link e clicavel e completo. Antes de mudar um link, confira que ele abre.
- Sem emojis. Nada que nao esteja no perfil do GitHub, no portfolio ou nos READMEs.
"""
from pathlib import Path

from reportlab.lib.colors import black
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
    return f'<a href="{url}" color="black">{text}</a>'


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
    "body": ParagraphStyle("body", **BASE, fontSize=8.6, leading=11),
    "item": ParagraphStyle("item", **BASE, fontSize=8.6, leading=11),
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
        str(path), pagesize=A4, leftMargin=16 * mm, rightMargin=16 * mm, topMargin=11 * mm, bottomMargin=10 * mm,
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
    f += section(d["h_skills"]) + [bullets(d["skills"])]
    f += section(d["h_languages"]) + [Paragraph(d["languages"], S["body"])]
    doc.build(f)


PT = {
    "role": "Desenvolvedor Backend e Full Stack Júnior | Node.js · TypeScript · React · PostgreSQL",
    "contact": [
        f"WhatsApp: {link(LINKS['whatsapp'], '(21) 98691-9858')} · {link(LINKS['email'], 'contato.matheusansel@gmail.com')}"
        " · Rio de Janeiro, RJ (aberto a remoto)",
        f"{link(LINKS['linkedin'], 'linkedin.com/in/matheusansel')} · {link(LINKS['github'], 'github.com/MatheusAnsel')}"
        f" · Portfólio: {link(LINKS['portfolio'], 'matheusansel-dev.vercel.app')}",
    ],
    "h_summary": "Resumo",
    "summary": (
        "Desenvolvedor full stack, do banco de dados à interface. Construo sistemas web completos, com APIs seguras, "
        "testes automatizados e código em camadas, incluindo um sistema em produção para uma oficina mecânica real. "
        "Atuo como desenvolvedor desde 2024 e em suporte técnico de TI desde 2019. Tecnólogo em Análise e "
        "Desenvolvimento de Sistemas pela UNISUAM. Disponível para vagas de Desenvolvedor Back-end, Full Stack ou "
        "Analista de Sistemas Júnior."
    ),
    "h_projects": "Projetos",
    "projects": [
        {
            "head": "Sistema para Oficina Mecânica — cliente real, em produção | Next.js, TypeScript, PostgreSQL, Redis, WhatsApp Cloud API",
            "items": [
                "Orçamento automatizado pelo WhatsApp, com webhook validado por HMAC, e gestão de ordens de serviço, clientes, veículos e faturamento.",
                "Row Level Security em todas as tabelas, com um teste que falha se uma tabela nova vier sem RLS; testes e CI no GitHub Actions.",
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
                "ETL agendado e idempotente, API com cache em Redis e documentação OpenAPI, análise de Selic, inflação e juro real.",
                "87 testes contra PostgreSQL e Redis reais, com cobertura mínima exigida no CI.",
                f"Demo: {site('https://brasil-econ-dashboard-apps.vercel.app')} · Código: {gh('brasil-econ-dashboard')}",
            ],
        },
        {
            "head": "Outros projetos",
            "items": [
                f"JotaJogaDBD: site entregue a um criador de conteúdo (Next.js, TypeScript, Tailwind CSS). {site('https://streamer-landing-page-sigma.vercel.app')}",
                f"Ecanbuy: loja de dropshipping headless com Shopify Storefront API (Next.js, React). {site('https://ecanbuy.vercel.app')}",
                f"agendamento-api: backend de agendamento multi-tenant (Python, FastAPI, PostgreSQL). {gh('agendamento-api')}",
                "Barbearia do Barbio: site e API REST para uma barbearia (Next.js, Express, Prisma, Docker). Código privado.",
            ],
        },
    ],
    "h_experience": "Experiência",
    "experience": [
        {
            "head": "Desenvolvedor Full Stack — Autônomo | jan/2024 – atual",
            "items": [
                "Sites e sistemas web sob demanda para clientes reais (oficina mecânica, barbearia e criador de conteúdo): "
                "levantamento de requisitos, front-end, back-end, modelagem de dados e deploy na Vercel, Render e Supabase.",
            ],
        },
        {
            "head": "Suporte Técnico de TI — Autônomo | 2019 – atual",
            "items": ["Atendimento a usuários; montagem, diagnóstico e conserto de computadores, notebooks, impressoras e periféricos."],
        },
        {
            "head": "Comércio Digital — Autônomo | dez/2019 – atual",
            "items": ["Atendimento ao cliente, controle de estoque e vendas online. Gestão de comunidade online como voluntário (fev/2023 – dez/2024)."],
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
        "<b>Front-end:</b> React, Next.js, Tailwind CSS",
        "<b>Banco de dados:</b> PostgreSQL, Redis, MySQL, modelagem relacional, migrações",
        "<b>Infraestrutura:</b> Docker, Docker Compose, GitHub Actions, Vercel, Render, Supabase, fundamentos de AWS",
        "<b>Testes e segurança:</b> Vitest, Jest, Supertest, Playwright, refresh token rotativo, RLS, rate limiting",
        "<b>Práticas:</b> Clean Architecture, Scrum e Kanban, casos de uso e regras de negócio, UML",
    ],
    "h_languages": "Idiomas",
    "languages": "Português (nativo) · Inglês técnico intermediário",
}

EN = {
    "role": "Junior Back-end and Full Stack Developer | Node.js · TypeScript · React · PostgreSQL",
    "contact": [
        f"{link(LINKS['email'], 'contato.matheusansel@gmail.com')} · WhatsApp: {link(LINKS['whatsapp'], '+55 21 98691-9858')}"
        " · Rio de Janeiro, Brazil (open to remote work)",
        f"{link(LINKS['linkedin'], 'linkedin.com/in/matheusansel')} · {link(LINKS['github'], 'github.com/MatheusAnsel')}"
        f" · Portfolio: {link(LINKS['portfolio'], 'matheusansel-dev.vercel.app')}",
    ],
    "h_summary": "Summary",
    "summary": (
        "Full stack developer, from the database to the interface. I build complete web applications with secure APIs, "
        "automated tests and layered code, including a system in production for a real auto repair shop. Developer since "
        "2024 and IT support technician since 2019. Associate degree in Systems Analysis and Development (UNISUAM). "
        "Looking for a junior Back-end, Full Stack or Systems Analyst role."
    ),
    "h_projects": "Projects",
    "projects": [
        {
            "head": "Auto Repair Shop System — real client, in production | Next.js, TypeScript, PostgreSQL, Redis, WhatsApp Cloud API",
            "items": [
                "Automated quote requests through WhatsApp, with an HMAC-validated webhook, plus management of work orders, customers, vehicles and revenue.",
                "Row Level Security on every table, with a test that fails if a new table has no RLS; tests and CI on GitHub Actions.",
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
                "Scheduled, idempotent ETL, an API with Redis caching and OpenAPI docs, and analysis of interest rates, inflation and real interest.",
                "87 tests against a real PostgreSQL and Redis, with minimum coverage enforced in CI.",
                f"Demo: {site('https://brasil-econ-dashboard-apps.vercel.app')} · Code: {gh('brasil-econ-dashboard')}",
            ],
        },
        {
            "head": "Other projects",
            "items": [
                f"JotaJogaDBD: website delivered to a content creator (Next.js, TypeScript, Tailwind CSS). {site('https://streamer-landing-page-sigma.vercel.app')}",
                f"Ecanbuy: headless dropshipping store with the Shopify Storefront API (Next.js, React). {site('https://ecanbuy.vercel.app')}",
                f"agendamento-api: multi-tenant scheduling back end (Python, FastAPI, PostgreSQL). {gh('agendamento-api')}",
                "Barbearia do Barbio: website and REST API for a barbershop (Next.js, Express, Prisma, Docker). Private code.",
            ],
        },
    ],
    "h_experience": "Experience",
    "experience": [
        {
            "head": "Full Stack Developer — Self-employed | Jan 2024 – Present",
            "items": [
                "Websites and web systems for real clients (auto repair shop, barbershop and content creator): requirements, "
                "front end, back end, data modeling and deployment on Vercel, Render and Supabase.",
            ],
        },
        {
            "head": "IT Support Technician — Self-employed | 2019 – Present",
            "items": ["User support; assembly, diagnosis and repair of desktops, notebooks, printers and peripherals."],
        },
        {
            "head": "Digital Commerce — Self-employed | Dec 2019 – Present",
            "items": ["Customer service, inventory control and online sales. Online community management as a volunteer (Feb 2023 – Dec 2024)."],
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
        "<b>Front end:</b> React, Next.js, Tailwind CSS",
        "<b>Databases:</b> PostgreSQL, Redis, MySQL, relational modeling, migrations",
        "<b>Infrastructure:</b> Docker, Docker Compose, GitHub Actions, Vercel, Render, Supabase, AWS fundamentals",
        "<b>Testing and security:</b> Vitest, Jest, Supertest, Playwright, rotating refresh tokens, RLS, rate limiting",
        "<b>Practices:</b> Clean Architecture, Scrum and Kanban, use cases and business rules, UML",
    ],
    "h_languages": "Languages",
    "languages": "Portuguese (native) · English (intermediate)",
}

if __name__ == "__main__":
    build(ROOT / "public/cv-matheus-ansel.pdf", PT, "Matheus de Almeida Ansel - Currículo", "Currículo de Desenvolvedor Backend e Full Stack Júnior")
    build(ROOT / "public/cv-matheus-ansel-en.pdf", EN, "Matheus de Almeida Ansel - Resume", "Junior Back-end and Full Stack Developer resume")
    print("ok")
