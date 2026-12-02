# TiviMate IPTV — Site: tivimate iptv

Site estático de **tivimate iptv**, com ativação pelo WhatsApp em minutos.

> ⚠️ **Domínio a confirmar/trocar:** o canonical e o sitemap usam o domínio sugerido **`https://tivimateiptv.site`**. Confirme se esse é o domínio final; se for outro, troque em: `index.html` e demais páginas (`canonical`, `og:url`, JSON-LD), `sitemap.xml`, `robots.txt` e `manifest.webmanifest`. Não use o title/H1 da home em nenhum outro site — são únicos deste site.

- **Home title:** TiviMate IPTV: Configure o TiviMate e Assista em 4K | TiviMate IPTV
- **Home H1:** TiviMate IPTV: o player favorito para assistir IPTV
- **WhatsApp (todos os CTAs):** https://api.whatsapp.com/send?phone=5562982658713&text=Ol%C3%A1,%20Gostaria%20de%20falar%20sobre%20o%20tivimate%20iptv
- **Planos:** Mensal R$35 / Trimestral R$90 / Semestral R$170 / Anual R$280
- **Identidade:** índigo e violeta — identidade técnica de player, gradientes CSS e SVG inline/locais, sem imagens externas. Nenhuma imagem TMDB foi usada.

## Estrutura

- `index.html` — Home
- `planos/`, `como-funciona/`, `teste/`, `faq/` (9 perguntas, Schema FAQPage)
- `blog/` + 2 artigos completos (`tivimate-como-configurar-lista-iptv`, `tivimate-premium-vale-a-pena`) + 3 rascunhos com estrutura pronta (`tivimate-na-tv-box`, `tivimate-epg-como-ativar`, `tivimate-erros-comuns`)
- `como-instalar-tivimate/`, `tivimate-vs-smarters/`
- `contato/`, `politica-de-privacidade/`, `termos-de-uso/`
- `assets/css/style.css` (único CSS), `assets/js/main.js` (menu mobile + acordeão FAQ)
- `favicon.svg`, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `Dockerfile`

## Rodar localmente

```bash
cd tivimate-iptv
python3 -m http.server 8000
# abrir http://localhost:8000
```

Ou com Docker:

```bash
docker build -t tivimate-iptv .
docker run -p 8080:80 tivimate-iptv
# abrir http://localhost:8080
```

## Deploy no EasyPanel (Dockerfile)

1. Crie um novo repositório no GitHub (dono `kegino`, repositório novo — não altere os sites existentes) e envie este diretório.
2. No EasyPanel, crie um novo **App / Service a partir do Dockerfile** apontando para esse repositório.
3. O `Dockerfile` usa `nginx:alpine` e serve os arquivos estáticos na porta **80** — configure a porta do serviço como 80.
4. Aponte o domínio (a confirmar, ver aviso acima) para o serviço no EasyPanel e ative o HTTPS.
5. Confira: home abre, CSS carrega, links internos funcionam e o botão do WhatsApp abre a conversa certa.

## Verificação no Google Search Console

1. Adicione a propriedade com o domínio final (confirmado) no Google Search Console.
2. Confirme a propriedade (DNS ou arquivo HTML, conforme o Search Console indicar).
3. Envie o sitemap: `https://tivimateiptv.site/sitemap.xml` (troque o domínio se necessário).
4. Solicite a indexação da home e das páginas principais e acompanhe erros de rastreamento e de dados estruturados (FAQPage, Organization, WebSite, BreadcrumbList).
5. Valide o JSON-LD das páginas com FAQ no validador de resultados ricos do Google antes de publicar.

## Pendências marcadas com `Confirme no WhatsApp antes de assinar.` no site indicam dado real que falta e não foi inventado: depoimentos/avaliações, velocidade mínima recomendada, limite de telas simultâneas, duração exata do teste, formas de pagamento/prazo de ativação/reembolso, e-mail e horário de atendimento, e dados de LGPD (DPO). Completar antes de divulgar como definitivo. Os 3 artigos de blog marcados como RASCUNHO ainda precisam de conteúdo completo e revisão.
