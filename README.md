# O Sábado com Propósito — Página de Vendas

Página de vendas (landing page) do guia **O Sábado com Propósito**, construída em HTML, CSS e JavaScript puros, com o padrão visual aprovado (verde profundo, creme e dourado, curvas, folhas, mockups 3D) e um funil comercial completo inspirado no template Apollo.

---

## 1. Estrutura do projeto

```
.
├── index.html                     # Página de vendas principal
├── politica-de-privacidade.html   # Política de Privacidade
├── termos-de-uso.html             # Termos de Uso
├── css/
│   └── styles.css                 # Sistema visual completo (responsivo)
├── js/
│   ├── config.js                  # ⚙️ CONFIGURAÇÃO CENTRAL (preço, checkout)
│   └── main.js                    # Interações e injeção de preços
├── assets/
│   └── images/                    # Imagens otimizadas (produto + lifestyle)
├── scripts/
│   └── prepare-assets.ps1         # Script de otimização/recorte das imagens
├── .nojekyll                      # Necessário para GitHub Pages (sem Jekyll)
├── .gitignore                     # Ignora originais e arquivos locais
├── robots.txt                     # Permite indexação e aponta para o sitemap
├── sitemap.xml                    # URLs do site para os buscadores
└── README.md
```

---

## 2. Configuração central (preço e checkout)

Tudo que é comercial fica em **`js/config.js`**. Não é necessário editar o HTML para mudar preço ou link de pagamento. O preço final do guia é **R$ 19,90** (ou **12x de R$ 1,66**), com preço riscado "de **R$ 97,00**" e garantia de 7 dias.

```js
pricing: {
  currency: 'BRL',
  price: 19.90,        // preço atual: R$ 19,90 (12x de R$ 1,66)
  compareAt: 97.00,    // preço "de" (riscado): R$ 97,00
  installments: 12     // parcelas exibidas
},
checkout: {
  provider: 'cakto',
  url: 'https://pay.cakto.com.br/3ebwsym_1409210', // URL real do checkout
  openInNewTab: true
}
```

> **Importante:** o checkout já está configurado com a URL real da Cakto. Se o link mudar, basta atualizar `checkout.url` em `js/config.js`.

> A oferta deve refletir o posicionamento atual: guia prático, fundamentado na Bíblia e nos princípios adventistas, para famílias prepararem, receberem, viverem e encerrarem o sábado com reverência, comunhão e propósito. Não use urgência, escassez, números ou depoimentos inventados — os relatos publicados são reais e autorizados pelas pessoas citadas.

Os elementos com `data-price`, `data-compare`, `data-installment` e `data-year` são preenchidos automaticamente pelo `main.js` a partir da configuração.

---

## 3. Funil comercial implementado

1. **Quiz de qualificação** (`id="quiz"`) — **primeira tela do funil**, 4 perguntas, 5 resultados personalizados, 100% no navegador; quebra as objeções de quem já guarda o sábado, de quem está começando, de quem tem crianças e de quem tem rotina corrida. O visitante é reconhecido antes de ver preço.
2. **Hero** — imagem/capa da família, headline, CTA "Começar minha preparação →" (de volta ao quiz) e selos de confiança.
3. **Identificação do problema** — rotina, distrações e falta de preparação.
4. **Apresentação da solução** — "Veja tudo que o guia vai fazer por você", com base nas respostas do quiz.
5. **Apresentação do produto** — mockups 3D (combo A e combo B).
6. **Benefícios e transformação** — decisões práticas que tornam o sábado mais intencional.
7. **Conteúdo completo** — 8 capítulos do guia.
8. **Materiais extras incluídos** (`id="bonus"`) — 6 materiais, sem valores inventados.
9. **Para quem é este guia** (`id="para-quem-e"`) — qualificação do público, sem números ou depoimentos falsos.
10. **Depoimentos** (`id="depoimentos"`) — relatos reais e autorizados de Andressa, Sofia e Maria, em imagem.
11. **A autora** (`id="autora"`) — Roberta, 40 anos, adventista do sétimo dia, com foto na igreja e história curta.
12. **Oferta e preço** — value stack + cartão de preço (R$ 19,90).
13. **Garantia e segurança** — 7 dias + selos.
14. **Perguntas frequentes** — accordion acessível.
15. **Chamada final para compra**.
16. **Rodapé** — links legais, política de privacidade e termos de uso.

A página tem **15 seções `<section>` + rodapé**. Além disso: barra fixa de compra no mobile, botão "voltar ao topo" e CTA no cabeçalho.

---

## 4. Rodar localmente

Basta abrir `index.html` no navegador. Para um servidor local (recomendado para testar caminhos e SEO):

```bash
# Python 3
python -m http.server 8000
# depois acesse http://localhost:8000
```

---

## 5. Publicar no GitHub Pages

1. Crie um repositório no GitHub e envie os arquivos:
   ```bash
   git init
   git add .
   git commit -m "Página de vendas O Sábado com Propósito"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
   git push -u origin main
   ```
2. No repositório: **Settings → Pages**.
3. Em *Source*, selecione **Deploy from a branch** → branch `main` → pasta `/ (root)`.
4. Salve. O site ficará em `https://arthuryx06.github.io/sabado-com-proposito/`.

> **Segurança antes do primeiro commit:** o `.gitignore` exclui `projeto/` (fontes e **PDFs pagos**), `assets/images/original/`, `.env`, `.env.*`, `*.key`, `*.pem` e `secrets.*`. Antes de rodar `git add .`, confirme com `git status` que nenhum desses arquivos aparece. Nunca coloque chaves secretas em `js/config.js` — ele é público.

> O arquivo `.nojekyll` já está incluído para evitar processamento do Jekyll.

### Domínio próprio (opcional)
Em **Settings → Pages → Custom domain**, informe seu domínio e configure o DNS conforme as instruções do GitHub. O `CNAME` será criado automaticamente.

---

## 6. Endereço de publicação (GitHub Pages)

Como não há domínio próprio contratado, o site é publicado no endereço padrão do GitHub Pages:

**`https://arthuryx06.github.io/sabado-com-proposito/`**

Esse endereço está definido nestes pontos:

| Onde | O que conferir |
|---|---|
| `index.html` | `link rel="canonical"`, `og:url`, `og:image`, `twitter:image`, campo `image` e `offers.url` do JSON-LD |
| `robots.txt` | linha `Sitemap:` |
| `sitemap.xml` | todas as tags `<loc>` |

Use sempre URLs **absolutas** (`https://`) nas imagens sociais e no JSON-LD; `assets/images/cover-1200.jpg` precisa estar publicamente acessível nesse endereço.

### Se você comprar um domínio no futuro

1. Substitua `https://arthuryx06.github.io/sabado-com-proposito` por `https://SEU_DOMINIO.com.br` em todos os pontos da tabela acima.
2. No registrador, crie:
   - `www` → **CNAME** → `arthuryx06.github.io`
   - raiz (`@`) → quatro registros **A**: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
3. No GitHub: **Settings → Pages → Custom domain** → digite o domínio → Save → aguarde a verificação → marque **Enforce HTTPS**.
4. O GitHub cria o arquivo `CNAME` automaticamente; nesse momento, adicione-o ao repositório novamente.

- O `aggregateRating` foi **removido do JSON-LD** por não haver avaliações numéricas reais; só reintroduza com dados verificáveis.
- A seção **"Depoimentos"** traz os prints reais e autorizados de Andressa, Sofia e Maria. Não acrescente números, estrelas ou relatos inventados.

---

## 7. Integração com a Cakto (checkout)

- O site **não** guarda chaves secretas. Apenas a URL pública do checkout é usada.
- O link do checkout **já está configurado** em `js/config.js` → `checkout.url` (`https://pay.cakto.com.br/3ebwsym_1409210`). Altere-o apenas se a Cakto gerar um novo link.
- Para abrir o checkout na mesma aba, defina `openInNewTab: false`.
- Recomenda-se configurar no painel da Cakto a URL de retorno para `index.html` (página de obrigado/confirmação) e os eventos de conversão.

---

## 8. Imagens

- As imagens em `assets/images/` foram **redimensionadas e otimizadas** (JPEG, qualidade 88) a partir dos originais.
- A colagem lifestyle foi **recortada em 8 fotos** (`lifestyle-1.jpg` … `lifestyle-8.jpg`).
- As imagens de produto têm duas resoluções (`-900`/`-1500` e `-800`/`-1200`) usadas com `srcset` para telas menores.
- Os originais ficam em `assets/images/original/` (fora do controle de versão, ver `.gitignore`).

Para regenerar os assets a partir dos arquivos de origem:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\prepare-assets.ps1
```

---

## 9. Checklist de testes antes de publicar

- [ ] **Responsividade** em 360px, 390px, 768px, 1024px e 1440px (sem rolagem horizontal).
- [ ] **Links internos** do menu e do rodapé levam às seções corretas.
- [x] **Botões de compra** abrem a URL real configurada da Cakto (`checkout.url` → `https://pay.cakto.com.br/3ebwsym_1409210`) em nova aba — conferido.
- [ ] **Accordion do FAQ** abre/fecha e é acessível por teclado.
- [ ] **Imagens** carregam (sem 404) e têm `alt`.
- [ ] **Menu mobile** abre, fecha e trava o scroll do fundo.
- [ ] **Preço** exibido corresponde ao `config.js`: R$ 19,90, 12x de R$ 1,66 e "de R$ 97,00".
- [ ] **Páginas legais** abrem e o "Voltar ao site" funciona.
- [ ] **Copy fundamentada** na Bíblia e nos princípios adventistas, coerente com a preparação na sexta-feira, a recepção ao pôr do sol, o culto familiar, menos telas e sem assuntos seculares.
- [ ] **Sem prova social fictícia** — a seção "Para quem é este guia" não traz números ou depoimentos inventados; os relatos da seção "Depoimentos" são **reais e autorizados** por Andressa, Sofia e Maria.
- [ ] **Sem urgência ou recursos inventados** (contadores, escassez, selos ou estatísticas sem verificação).
- [ ] **Console** sem erros.
- [ ] **Lighthouse 100/100/100 em Acessibilidade, Boas práticas e SEO** — resultado obtido via **servidor HTTP local** (`python -m http.server`), nunca abrindo o arquivo com `file://`. (A auditoria não incluiu benchmark de Performance; meça-a separadamente, se desejar.)
- [ ] **Ondas entre seções** conferidas em desktop e mobile (sem falhas ou sobreposições nos divisores).
- [ ] **Domínio e SEO** atualizados conforme a seção 6 (canonical, Open Graph, JSON-LD, `robots.txt` e `sitemap.xml`).
- [x] **Segredos e PDFs pagos fora do deploy** — `.gitignore` exclui `projeto/`, `assets/images/original/`, `.env*`, `*.key`, `*.pem` e `secrets.*`.
- [ ] **Cakto (fora do código):** preço/parcelas cobrados, quantidade fixa, cupons com limite, entrega somente após pagamento aprovado e link de download opaco/expirável.
- [ ] **GitHub (fora do código):** colaboradores e papéis revisados, Secret Scanning ativo, branch protegida e nenhum secret no histórico do repositório.

---

## 10. Acessibilidade e SEO

- HTML semântico, hierarquia de títulos, `alt` descritivo e `aria-*` nos componentes interativos.
- Foco visível, link "pular para o conteúdo" e suporte a `prefers-reduced-motion`.
- Meta tags de SEO, Open Graph e Twitter Card com URL absoluta da imagem, favicon e dados estruturados (JSON-LD `Product` sem `aggregateRating`).
- Imagens com `width`/`height` e `loading="lazy"` para reduzir deslocamento de layout.

---

## 11. Personalização rápida

| O que mudar | Onde |
|---|---|
| Preço, parcelas, preço riscado | `js/config.js` → `pricing` |
| Link do checkout Cakto | `js/config.js` → `checkout.url` |
| E-mail de suporte | `js/config.js` → `contact.email` |
| Textos de cada seção | `index.html` |
| Cores e tipografia | `css/styles.css` → `:root` |
| Imagens | `assets/images/` |
| Domínio (canonical, OG, JSON-LD, `robots.txt`, `sitemap.xml`) | Ver seção 6 |

---

© O Sábado com Propósito. Todos os direitos reservados.
