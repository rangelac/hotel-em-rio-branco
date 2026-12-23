# Hotel em Rio Branco (`hotelemriobranco.com.br` / `hotelemriobranco.cartao.in`)

Portal editorial de hospedagem, turismo e serviços locais de Rio Branco e do Acre, estruturado para ranqueamento orgânico (SEO) com foco em conversão direta no WhatsApp do **Cubo Hotel Rio Branco** e monetização por cotas de patrocinadores locais.

## Arquitetura & SEO
- **Astro 5 (SSG Estático) + Tailwind CSS v4** — HTML 100% pré-renderizado por rota no primeiro byte para máxima velocidade e indexação imediata no Google.
- **Rotas indexáveis:**
  - `/` — Guia Completo de Hotéis em Rio Branco e no Acre + Mega Destaque Cubo Hotel + Comparativo + Turismo + Patrocinadores + FAQ
  - `/hotel-perto-do-aeroporto-rio-branco/`
  - `/hotel-com-piscina-rio-branco/`
  - `/hotel-pet-friendly-rio-branco/`
  - `/hotel-perto-da-ufac-rio-branco/`
  - `/onde-ficar-expoacre-rio-branco/`
  - `/pontos-turisticos-rio-branco-acre/`
  - `/es/` — Landing page em espanhol (rota Carretera Interoceánica Peru / Bolívia)
- **Dados Estruturados (Schema.org JSON-LD):** `WebSite`, `Hotel` (AggregateRating 4.9 / 899), `ItemList`, `BreadcrumbList`, `FAQPage` + `sitemap-index.xml` automático e `robots.txt`.
- **Conversão Direta:** Simulador de datas/hóspedes que abre o WhatsApp do Cubo Hotel `(68) 99927-1123` com mensagem pronta e origem identificada + links para `cubohotel.com.br` e Omnibees.
- **Patrocinadores:** Espaço comercial com cotas exclusivas direcionando para o WhatsApp da **Agência ZeroUm Digital** `(68) 99988-8883`.

## Desenvolvimento
```bash
npm install
npm run dev
```

## Build & Troca de Domínio
Por padrão o build usa `SITE_URL=https://hotelemriobranco.cartao.in`. Quando o domínio definitivo `hotelemriobranco.com.br` migrar no Registro.br, basta subir com:
```bash
SITE_URL=https://hotelemriobranco.com.br docker compose up -d --build
```
(e atualizar o domínio no `Caddyfile` + `public/robots.txt`).
