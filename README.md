# Safe Technology

Site institucional em português, construído com React, TypeScript e Vite. Tailwind CSS 4, Three.js, React Three Fiber, Drei, GSAP/ScrollTrigger, Lenis e Framer Motion.

## Executar

Node.js 22+ (validado em Node 24). No diretório do projeto:

```sh
npm ci
npm run dev
npm run build
npm run preview
```

O servidor de desenvolvimento usa a porta 3000. O preview de produção usa a porta 4173. Não requer banco de dados ou credenciais.

## Estrutura

- `src/App.tsx`: conteúdo, seções, navegação e timelines de scroll.
- `public/images/human-ai-connection.webp`: arte original gerada para a terceira etapa, inspirada na conexão humano–IA, com parallax na rolagem, movimento contínuo de câmera e luz pulsante entre os dedos. Não é um modelo 3D das mãos nem reprodução da foto de referência.
- `src/components/Network.tsx` cria uma rede de anéis triangulados para a transição até o processador.
- `src/components/Scene.tsx`: composição 3D e travessia pelo interior da rede ao rolar a seção 03.
- `src/components/NeuralBrain.tsx`: shaders de impulsos simultâneos, brilho localizado por hover/toque, pool limitado a 240 partículas e legendas ancoradas em 3D.
- `src/components/Processor.tsx`: encapsulamento arredondado, metal escovado procedural, contatos dourados e iluminação dedicada. Contatos, trilhas e blocos de silício compartilham uma geometria instanciada.
- `src/components/neuralGeometry.ts`: 540 neurônios procedurais, hemisférios, cerebelo, tronco e conexões por proximidade. Sem modelos ou texturas externos.
- `src/components/NeuralSignals.tsx`: 28 feixes luminosos alongados percorrem as conexões e escolhem um vizinho aleatório a cada chegada. Centro 100% opaco, com transparência gradual até zero nas pontas. A cada junção, uma onda suave se propaga pelos ramos conectados e perde intensidade ao longo do percurso. Movimento reduzido desativa os feixes e os pulsos.
- `src/components/NeuralFallback.tsx`: representação SVG quando WebGL não está disponível.
- `src/components/Interactions.tsx`: magnetismo, spotlight e cursor.
- `src/components/Briefing.tsx`: modal acessível com briefing baixável.
- `src/styles.css`: direção visual, responsividade e movimento reduzido.

## Verificação

Com o servidor na porta 3000 (`npm run dev` ou `npm run preview -- --port 3000` após o build), `npm test` executa testes de navegador em Chromium instalado em `/usr/bin/chromium`. Os screenshots ficam em `test-results/` (ignorado pelo Git). Para outros ambientes, ajuste o executável no teste ou use o Chromium do Playwright.

`npm run test:responsive` verifica telas de 320, 390 e 768 px e celular na horizontal: etapas da animação, parallax, gesto de rolagem sobre o canvas, largura dos cards e acesso ao rodapé. No mobile, a seção 03 usa `position: sticky` em uma faixa de rolagem nativa; no desktop, mantém o pin do ScrollTrigger.

## WhatsApp, briefing e ChatSafe

O briefing é gerado localmente em um arquivo TXT. O site não transmite os dados do formulário. O arquivo baixado contém nome, e-mail e descrição do desafio. Os links de contato abrem o WhatsApp com uma mensagem genérica que o visitante pode editar. O visitante decide se envia a mensagem ou anexa o arquivo. Para trocar o telefone, atualize `src/contact.ts`, os dados estruturados no `index.html` e os testes de contato. Os links do ChatSafe apontam para https://chatsafe.chat. A conversa mostrada é ilustrativa; não é uma integração com o produto. Não foram inventados clientes, métricas ou depoimentos.

O acesso ao ChatSafe foi bloqueado por HTTP 403 no proxy do ambiente durante a criação. O texto usa a descrição fornecida pelo proprietário; a identidade visual do produto não foi verificada.

## Performance e acessibilidade

Geometrias procedurais, linhas e pontos agrupados em buffers, partículas recicladas, DPR limitado a 1.5, ambiente de iluminação gerado localmente, carregamento separado do módulo 3D, fallback sem WebGL, fontes locais, layouts responsivos, suporte a prefers-reduced-motion, diálogo nativo e navegação por teclado. 60fps é uma meta; desempenho real depende do dispositivo/GPU e deve ser medido em hardware de destino.

## Segurança e publicação

Publique apenas `dist/` em HTTPS. O build inclui uma política de segurança de conteúdo (CSP) que limita scripts e conexões à própria origem, desativa objetos externos e bloqueia envios de formulários. Estilos inline são permitidos para as animações. O servidor local escuta na interface de loopback por padrão.

- Mantenha credenciais fora do frontend, inclusive de variáveis `VITE_*`. O site não precisa de chaves nem oferece rotas de API.
- Execute `npm audit` a cada atualização. O lockfile fixa `cross-spawn` em 7.1.2 para corrigir os alertas da versão 7.0.6.
- O teste de desktop verifica requisições HTTP durante a navegação e o download do briefing. Links para o ChatSafe abrem um serviço externo, fora desse escopo.
- O arquivo `vercel.json` define cabeçalhos de segurança na Vercel e cache longo para arquivos com hash em `/assets/`. Em outra hospedagem, replique esses cabeçalhos.

## Busca e domínio

O comando `npm run build` gera o HTML inicial com React no build. Mantenha o comando completo na hospedagem. Executar somente `vite build` pula essa etapa. Para conferir a versão de produção, inicie `npm run preview -- --port 3000` e execute `npm run test:seo` em outro terminal. O teste verifica a página com JavaScript desligado.

Antes da publicação, confirme os dados de contato e a política de privacidade aplicável ao atendimento. Na data de lançamento, siga estas etapas.

1. Vincule `safetechnology.com.br` ao projeto Vercel e configure `www.safetechnology.com.br` com redirecionamento permanente para o domínio principal. Confira os valores atuais de DNS no projeto antes de ajustar os registros web na Cloudflare. Preserve os registros de e-mail e verificação.
2. Confira o certificado HTTPS para ambos os endereços, as respostas HTTP da página, de `/robots.txt` e de `/sitemap.xml`, e a ausência de bloqueios de indexação na resposta pública. Teste o destinatário do WhatsApp em um aparelho.
3. Verifique a propriedade de domínio no [Google Search Console](https://search.google.com/search-console/) com o TXT indicado pelo Google. Envie [o sitemap](https://safetechnology.com.br/sitemap.xml) e use a inspeção de URL para testar a página publicada e solicitar indexação. Acompanhe os relatórios de indexação e desempenho.
