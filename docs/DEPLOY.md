# Deploy do Axios Lab

O site é uma exportação estática do Next.js (`pnpm build` gera a pasta
`out/` com HTML, CSS, JS e imagens). Não há servidor, API nem banco: os
itens do blog são mini-sites estáticos em `public/blog/` (a Biblioteca é
gerada em tempo de build) e publicar conteúdo novo é commitar e deixar o
deploy rodar.

Dois caminhos funcionam bem. A recomendação para este site é a **Vercel**;
o caminho **S3 + CloudFront** fica documentado para quem prefere manter tudo
na AWS (onde já vivem o e-mail e o SalgaApp).

> **Cuidado com o domínio**: `axioslab.com.br` tem DNS no Cloudflare e o
> e-mail (`suporte@`, `noreply@`) depende dos registros MX/SPF/DKIM atuais.
> Em qualquer caminho, mexa **só** nos registros que apontam o site
> (A/AAAA/CNAME de `axioslab.com.br` e `www`). Não altere MX, TXT de
> SPF/DKIM nem os registros do SES.

---

## Opção 1 — Vercel (recomendada)

### Passo a passo

1. Entre em [vercel.com](https://vercel.com) com a conta do GitHub
   (NaySoares) — o plano Hobby (gratuito) atende este site.
2. **Add New → Project** e importe o repositório `NaySoares/axioslab`.
3. A Vercel detecta o Next.js sozinha. Confira:
   - Framework Preset: **Next.js**
   - Build Command: `pnpm build` (padrão)
   - Install Command: `pnpm install` (padrão; o `packageManager` do
     `package.json` fixa a versão do pnpm)
   - Nenhuma variável de ambiente é necessária.
4. **Deploy**. Em ~1 minuto o site sobe num endereço
   `axioslab-*.vercel.app`. Confira home, `/blog/` e um post.
5. **Domínio**: no projeto, **Settings → Domains → Add**
   `axioslab.com.br` (e `www.axioslab.com.br`, redirecionando para o
   principal). A Vercel mostra os registros DNS a criar.
6. No **Cloudflare** (DNS atual do domínio), crie/ajuste **apenas** os
   registros indicados pela Vercel para `@` e `www`. Deixe o proxy do
   Cloudflare **desligado** (nuvem cinza / "DNS only") nesses registros,
   para a Vercel emitir e renovar o certificado HTTPS sem conflito.
   Não toque nos registros de e-mail.
7. Aguarde a propagação e confira `https://axioslab.com.br`,
   `https://axioslab.com.br/blog/` e o cadeado do HTTPS.
8. Daí em diante: todo push na `main` publica automaticamente; cada PR
   ganha um endereço de preview para revisar antes do merge.

### Prós

- Deploy automático a cada push e preview por PR, sem configurar nada.
- HTTPS, domínio, CDN global e compressão resolvidos pela plataforma.
- Rollback em um clique para qualquer deploy anterior.
- Plano gratuito suficiente para um site pessoal/blog.
- É a casa do Next.js: se um dia o site ganhar rotas dinâmicas, API ou
  otimização de imagens no servidor, nada precisa mudar de lugar.

### Contras

- Mais um fornecedor além da AWS/Cloudflare para administrar.
- Limites do plano gratuito (banda, builds) — folgados para este site,
  mas existem.
- Como o site usa exportação estática, a otimização de imagens da Vercel
  não entra em ação (as imagens são servidas como estão em `public/`).

---

## Opção 2 — AWS S3 + CloudFront

### Passo a passo

1. **Build local** (ou no CI): `pnpm install && pnpm build` gera `out/`.
2. **Bucket S3**: no console da AWS (região `us-east-1`, a mesma do SES),
   crie um bucket, ex. `axioslab-site`. Mantenha **Block all public
   access** ligado — quem serve o site é o CloudFront, não o bucket.
3. **Upload**: envie o conteúdo de `out/` para o bucket, por exemplo:
   `aws s3 sync out/ s3://axioslab-site --delete`
   (com a AWS CLI configurada). Repita a cada publicação — ou automatize
   com uma GitHub Action usando OIDC, sem chaves fixas no repositório.
4. **Certificado**: no **ACM** (obrigatoriamente em `us-east-1` para o
   CloudFront), peça um certificado público para `axioslab.com.br` e
   `www.axioslab.com.br` com validação por DNS; crie os registros CNAME
   de validação no Cloudflare e aguarde emitir.
5. **CloudFront**: crie uma distribuição com:
   - Origin: o bucket S3, com **Origin Access Control (OAC)** — o console
     gera a política do bucket para colar.
   - Default root object: `index.html`
   - Viewer protocol policy: **Redirect HTTP to HTTPS**
   - Alternate domain names (CNAMEs): `axioslab.com.br` e
     `www.axioslab.com.br`, com o certificado do ACM.
   - **Custom error responses**: 403 e 404 → `/404.html` com código 404
     (a exportação gera `404.html`; sem isso, URL errada devolve o erro
     cru do S3). Como o site usa `trailingSlash`, cada rota é uma pasta
     com `index.html` e o CloudFront resolve sem função de rewrite.
6. **DNS no Cloudflare**: aponte `@` e `www` para o domínio da
   distribuição (`dxxxx.cloudfront.net`) com CNAME e proxy **desligado**
   (DNS only). No ápice (`@`), o Cloudflare achata o CNAME
   automaticamente. Não toque nos registros de e-mail.
7. **Cache**: HTML com cache curto e assets com cache longo; depois de
   publicar, invalide o CloudFront (`/*` ou só os HTMLs alterados) para
   a versão nova aparecer na hora:
   `aws cloudfront create-invalidation --distribution-id <id> --paths "/*"`
8. Confira `https://axioslab.com.br`, `/blog/`, um post e uma URL
   inexistente (deve cair na página 404 do site).

### Prós

- Tudo na AWS, junto do SES e do restante da infraestrutura; custo de
  centavos por mês para um site deste tamanho (S3 + CloudFront + ACM
  gratuito), dentro do alerta de orçamento já existente.
- Controle total de cache, headers e logs.
- Nenhum fornecedor novo.

### Contras

- Publicar é um passo manual (sync + invalidação) até automatizar com
  GitHub Actions + OIDC — mais peças para montar e manter.
- Sem preview automático por PR.
- Certificado, OAC, política do bucket e páginas de erro são
  configuração sua; errar um deles derruba o site ou expõe o bucket.
- Se um dia o site precisar de servidor (API, SSR), o S3 não atende —
  seria migrar para outro serviço.

---

## Recomendação

**Vercel**, para este site, hoje: é um site pessoal/blog estático atualizado
por commit, e o que ele mais precisa é publicar sem atrito — push na
`main`, site no ar, preview em cada PR, HTTPS e domínio resolvidos. O
custo é zero no plano Hobby e não há nada para manter.

O S3 + CloudFront passa a valer a pena se a prioridade virar "tudo num
fornecedor só" ou se o tráfego crescer a ponto de os limites do plano
gratuito incomodarem. Como a exportação já é estática, trocar de um para
o outro depois é só apontar o DNS — nenhum código muda.
