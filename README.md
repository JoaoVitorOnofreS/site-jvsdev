# JVS dev

Site comercial em Next.js (App Router), TypeScript, Tailwind CSS, Lucide e Framer Motion. Layout responsivo, fonte Manrope local, mockups autorais em HTML/CSS e três demonstrações navegáveis identificadas como conceitos.

## Instalação

Requer Node.js 22 LTS (mínimo 22.14) e npm.

```sh
npm ci
cp .env.example .env.local
npm run dev
```

Abra http://localhost:3000.

## Configuração comercial obrigatória antes da publicação

- **NEXT_PUBLIC_WHATSAPP_NUMBER**: telefone comercial real com DDI e DDD, somente números, de 10 a 15 dígitos. Não inclua espaços, sinal de mais ou pontuação. O site não tem um número padrão. Se estiver vazio ou inválido, o formulário e o botão flutuante exibem um aviso, sem abrir links inválidos.
- **NEXT_PUBLIC_SITE_URL**: URL definitiva com protocolo (preferencialmente HTTPS). Alimenta canônicas, Open Graph, dados estruturados e sitemap. Sem uma URL válida, o site permanece com noindex, robots bloqueado e sitemap vazio, evitando indexação de previews. O endereço localhost é usado apenas como base técnica das imagens em desenvolvimento.

Variáveis NEXT_PUBLIC são incorporadas no build: faça novo deploy após alterá-las. Não coloque segredos nessas variáveis. A empresa está descrita apenas com a localização informada; nenhum endereço, telefone, cliente ou credencial foi inventado.

## Validação e produção

```sh
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

Execute o build antes de iniciar em produção. O lockfile deve ser versionado para instalações reproduzíveis.

## Deploy na Netlify

O arquivo netlify.toml já define o build npm run build, a pasta de publicação .next e Node.js 22. A Netlify detecta o Next.js e configura o adaptador automaticamente: não é necessário instalar um plugin manualmente nem criar redirecionamento de SPA.

1. No painel da Netlify, selecione **Add new project → Import an existing project → GitHub** e escolha este repositório. Autorize o acesso a ele caso não apareça na lista.
2. Use a branch **main**, diretório base na raiz (em branco), build **npm run build** e publicação **.next**. O arquivo netlify.toml já fornece esses valores.
3. Nas variáveis de ambiente do projeto, cadastre **NEXT_PUBLIC_WHATSAPP_NUMBER** com seu telefone comercial e **NEXT_PUBLIC_SITE_URL** com a URL pública escolhida (inicialmente pode ser a URL https://nome-do-projeto.netlify.app). As variáveis precisam estar disponíveis no build. O arquivo .env local não é enviado ao GitHub.
4. Execute o deploy. Se a Netlify só atribuir a URL após o primeiro deploy, configure NEXT_PUBLIC_SITE_URL em seguida e faça um novo deploy. Sem essa variável, o site funciona, mas permanece com indexação desativada.
5. Confira o formulário, as três demonstrações, /robots.txt, /sitemap.xml e /opengraph-image.

### Conectar seu domínio depois

1. No projeto publicado, entre em **Domain management**, selecione a opção de adicionar um domínio que você já possui e informe seu domínio.
2. Configure no provedor de DNS os registros exibidos pela Netlify para esse domínio. Use os valores do painel do seu projeto.
3. Defina o endereço desejado como domínio principal e confira a ativação de HTTPS no painel.
4. Atualize **NEXT_PUBLIC_SITE_URL** para a URL HTTPS do domínio principal e faça um novo deploy. Isso atualiza a URL canônica, o Open Graph e o sitemap.

Documentação oficial: [Next.js na Netlify](https://docs.netlify.com/build/frameworks/framework-setup-guides/nextjs/overview/), [configuração de build](https://docs.netlify.com/snippets/frameworks/nextjs-config-values/) e [domínio próprio](https://docs.netlify.com/manage/domains/configure-domains/bring-a-domain-to-netlify/).

## Deploy na Vercel

1. Envie o repositório para seu provedor Git e importe-o na Vercel.
2. Selecione o preset Next.js e Node.js 22 LTS. Use os comandos padrão de instalação e build.
3. Configure as duas variáveis acima no ambiente de produção. Em previews, deixe a URL vazia se não quiser indexação.
4. Faça o deploy e conecte o domínio definitivo. Confira a URL configurada e gere novo deploy após qualquer alteração.
5. Valide o contato com o WhatsApp real e confira /robots.txt, /sitemap.xml e /opengraph-image.

Nenhuma integração paga é exigida pelo código. Domínio e serviços de hospedagem seguem as condições do provedor escolhido.

## Estrutura

- src/app/page.tsx: página comercial e Schema.org ProfessionalService.
- src/app/projetos/[slug]/page.tsx: conceitos Maré, Brasa e Vértice, gerados estaticamente.
- src/app/layout.tsx: metadata, navegação, rodapé e fonte local.
- src/app/globals.css: identidade visual, interfaces conceituais e breakpoints.
- src/components/interactive.tsx: menu mobile, movimento reduzido, formulário e WhatsApp.
- src/components/mockup.tsx: interfaces de desktop e celular em HTML/CSS.
- src/lib/site.ts: serviços, projetos, FAQ e configuração da URL.
- src/lib/whatsapp.ts: validação do destinatário e montagem segura da mensagem.
- VALIDATION.md: verificações realizadas e limites da homologação.
- src/app/fonts/OFL.txt: licença da fonte Manrope, distribuída sob SIL Open Font License.

## Contato e privacidade

O formulário usa validação nativa e validação adicional no cliente. Monta uma mensagem e abre o WhatsApp; o visitante ainda precisa enviar a mensagem no aplicativo. Não existe backend, armazenamento dos dados do formulário, analytics ou cookies de rastreamento. Antes de adotar ferramentas de terceiros ou persistência, revise o aviso de privacidade conforme o tratamento real de dados.

## Experiência e acessibilidade

Menu mobile com estado acessível e fechamento por Escape; FAQ nativo com teclado; links de salto; campos com rótulos; foco visível; animações discretas que respeitam prefers-reduced-motion. Não há fotos externas: toda a direção de arte dos conceitos é construída em CSS. As demonstrações não permitem reservas, compras ou contratação de empresas fictícias: os contatos levam à JVS dev.

## Conteúdo

Revise a apresentação comercial, escopo de suporte e texto da empresa antes de publicar. Valores, prazos e condições de pagamento são definidos em proposta. Para substituir os conceitos por trabalhos reais, obtenha autorização e atualize a identificação dos projetos.
