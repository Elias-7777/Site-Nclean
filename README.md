# NClean, site institucional

Site de página única da **NClean**, startup de P&D em fertilizantes e recuperação de nitrogênio (Departamento de Solos da UFV, Viçosa-MG).

Feito só com HTML, CSS e JavaScript: não tem framework nem etapa de build.

## Estrutura
```
index.html     conteúdo, SEO e tags de compartilhamento (og:)
styles.css     visual (cores, fontes, layout para celular)
script.js      interações: menu, hero por perfil, ciclo, formulário → WhatsApp
assets/
  logo.png         logo (provisória, 150 px: trocar pela versão em alta resolução)
  og-image.jpg     imagem da prévia do link (1200×630)
  fotos/           fotos da Unidade Piloto
```

## Ver no computador
Abra o `index.html` no navegador. Para testar tudo como no site publicado, rode um servidor local:
```
npx serve .
```

## Publicar (GitHub + Vercel)
1. Crie um repositório no GitHub e envie esta pasta.
2. Na Vercel, abra **Add New → Project**, importe o repositório e clique em **Deploy**. Não precisa configurar nada: é um site estático.
3. Cada `git push` publica uma nova versão automaticamente.
4. Projetos novos da Vercel vêm com a **Deployment Protection** ligada, e aí o link pede login. Para desligar: **Settings → Deployment Protection → Vercel Authentication**. Depois, teste o link numa aba anônima.

Também funciona no **GitHub Pages**: Settings → Pages → Branch `main`, pasta `/root`.

## Configurar antes de lançar
- **WhatsApp:** no topo do `script.js`, preencha `const WHATSAPP = ''` só com os dígitos, incluindo DDI e DDD (ex.: `5531999999999`). Todos os botões passam a usar esse número.
- **Remover o noindex:** em `index.html`, apague a linha `<meta name="robots" content="noindex, nofollow">` quando os [colchetes] forem preenchidos.
- **Imagem de compartilhamento:** depois de ter o domínio, troque `content="assets/og-image.jpg"` pelo endereço completo (ex.: `https://nclean.com.br/assets/og-image.jpg`).

## Pendências (procure por `[` no index.html)
- [ ] Número do WhatsApp e e-mail comercial
- [ ] CNPJ e endereço escrito ou sala no Departamento de Solos
- [ ] Link do Google Maps da Unidade Piloto (Horta Velha)
- [ ] Equipe: foto, nome, formação e função (os cartões são gerados no `script.js`, na lista `equipe`)
- [ ] Logos dos parceiros confirmados (UFV, tecnoPARQ, FAPEMIG, SEBRAE, Escalab)
- [ ] Respostas das perguntas frequentes marcadas com [Confirmar]
- [ ] Confirmar se recebem visitas com agendamento
- [ ] Logo em alta resolução (SVG ou PNG com 1000 px ou mais)
