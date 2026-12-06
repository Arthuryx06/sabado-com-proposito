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

1. **Hero** — imagem/capa da família, headline, CTA e selos de confiança.
2. **Identificação do problema** — rotina, distrações e falta de tradições.
3. **Apresentação da solução** — benefícios do sábado e checklist.
4. **Apresentação do produto** — mockups 3D (combo A e combo B).
5. **Benefícios e transformação** — 4 pilares de mudança.
6. **Conteúdo completo** — 8 capítulos do guia.
7. **Materiais extras e bônus** — 6 bônus com valores riscados.
8. **Para quem é este guia** (`id="para-quem-e"`) — prova social honesta, sem números ou depoimentos inventados.
9. **Depoimentos** (`id="depoimentos"`) — relatos reais e autorizados de Andressa, Sofia e Maria sobre a experiência com o guia.
10. **Oferta e preço** — value stack + cartão de preço.
11. **Garantia e segurança** — 7 dias + selos.
12. **Perguntas frequentes** — accordion acessível.
13. **Chamada final para compra**.
14. **Rodapé** — links legais, política de privacidade e termos de uso.

A página passou a ter **14 seções no total**. Além disso: barra fixa de compra no mobile, botão "voltar ao topo" e CTA no cabeçalho.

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
4. Salve. O site ficará em `https://SEU_USUARIO.github.io/SEU_REPO/`.

> **Segurança antes do primeiro commit:** o `.gitignore` exclui `projeto/` (fontes e **PDFs pagos**), `assets/images/original/`, `.env`, `.env.*`, `*.key`, `*.pem` e `secrets.*`. Antes de rodar `git add .`, confirme com `git status` que nenhum desses arquivos aparece. Nunca coloque chaves secretas em `js/config.js` — ele é público.

> O arquivo `.nojekyll` já está incluído para evitar processamento do Jekyll.

### Domínio próprio (opcional)
Em **Settings → Pages → Custom domain**, informe seu domínio e configure o DNS conforme as instruções do GitHub. O `CNAME` será criado automaticamente.

---

## 6. Publicando com domínio próprio (sem o usuário do GitHub no link)

O site já está configurado para o domínio **`https://osabadocomproposito.com.br/`**. Ao configurar esse domínio no GitHub Pages, o endereço público será exatamente `https://osabadocomproposito.com.br/` — **sem aparecer `usuario.github.io`**.

O domínio está definido nestes pontos:

| Onde | O que conferir |
|---|---|
| `index.html` | `link rel="canonical"`, `og:url`, `og:image`, `twitter:image`, campo `image` e `offers.url` do JSON-LD |
| `robots.txt` | linha `Sitemap:` |
| `sitemap.xml` | todas as tags `<loc>` |

Se você decidir usar **outro** domínio, substitua-o em todos os pontos da tabela antes de publicar. Use sempre URLs **absolutas** (`https://`) nas imagens sociais e no JSON-LD; `assets/images/cover-1200.jpg` precisa estar acessível publicamente no domínio final.

### Como configurar o domínio no GitHub Pages

1. No registrador do domínio, crie os registros DNS:
   - `www` → **CNAME** → `SEU_USUARIO.github.io`
   - raiz (`@`) → quatro registros **A**: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
2. No GitHub, entre em **Settings → Pages → Custom domain**, digite `osabadocomproposito.com.br` (ou `www.osabadocomproposito.com.br`) e salve.
3. Aguarde a verificação DNS (pode levar algumas horas) e marque **Enforce HTTPS**.
4. O GitHub cria automaticamente um arquivo `CNAME` na raiz do repositório — não o remova.

> Sem domínio próprio, o endereço será obrigatoriamente `https://SEU_USUARIO.github.io/SEU_REPO/`. Uma organização do GitHub troca seu nome de usuário pelo nome da organização, mas ainda mantém `github.io` na URL.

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
