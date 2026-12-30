PRD — Website Premium para Hamburgueria

Visão do projeto
Desenvolver um website moderno, premium e responsivo para uma hamburgueria, com experiência de usuário intuitiva, identidade visual marcante e sistema de pedidos automatizado integrado ao WhatsApp.

O site deve transmitir qualidade, desejo e profissionalismo, incentivando o cliente a visualizar os produtos, montar seu pedido e finalizar a compra diretamente pelo WhatsApp.

2. Design e identidade visual

Estilo: Moderno, minimalista, clean e premium.
Layout: Visual organizado, com bastante espaço negativo.
Cores: Preto, off-white, tons de bege e laranja queimado como destaque.
Tipografia: Fontes modernas, fortes e elegantes.
Imagens: Fotografias profissionais de hambúrgueres, ingredientes e combos, com aparência realista e iluminação cinematográfica.
Ícones: Utilizar apenas ícones modernos e minimalistas, preferencialmente Lucide.
Evitar excesso de elementos, sombras exageradas, gradientes desnecessários e aparência de templates genéricos.
3. Estrutura do website

3.1 Header

Logo da hamburgueria.
Navegação: Início, Cardápio, Sobre e Contato.
Botão destacado "Peça agora".
Menu mobile responsivo.
Header fixo ou com comportamento sticky.
3.2 Hero Section

Imagem principal de um hambúrguer em alta qualidade.
Headline impactante: "O sabor que merece sua próxima mordida."
Subheadline apresentando a proposta da hamburgueria.
CTA principal: "Ver cardápio".
CTA secundário: "Peça pelo WhatsApp".
Animações suaves de entrada dos elementos.
3.3 Cardápio

Criar uma seção de produtos com cards modernos contendo:

Fotografia do hambúrguer.
Nome do produto.
Descrição curta.
Ingredientes.
Preço.
Botão "Adicionar ao pedido".
Categorias:

Hambúrgueres.
Combos.
Acompanhamentos.
Bebidas.
Adicionar filtros por categoria e uma interface visual agradável.

3.4 Sistema de pedidos e carrinho

Implementar um carrinho funcional com:

Adicionar e remover produtos.
Alterar quantidade.
Exibir subtotal.
Exibir total do pedido.
Campo de observações.
Seleção de entrega ou retirada.
Dados do cliente: nome, telefone e endereço quando necessário.
O carrinho deve atualizar automaticamente conforme as alterações.

3.5 Integração automática com WhatsApp

Ao clicar em "Finalizar pedido":

Validar os dados obrigatórios.
Gerar automaticamente uma mensagem organizada.
Abrir o WhatsApp com o número comercial da hamburgueria.
Preencher a mensagem com todos os detalhes do pedido.
Exemplo:

Olá! Gostaria de fazer um pedido:

PEDIDO

2x Smash Burger — R$ 39,80
1x Batata Frita — R$ 12,00
1x Coca-Cola — R$ 7,00
Subtotal: R$ 58,80

Entrega: R$ 5,00

Total: R$ 63,80

Cliente: João

Endereço: Rua Exemplo, 100

Pagamento: Pix

Aguardo confirmação. Obrigado!

Utilizar a API de links do WhatsApp (wa.me) com mensagem codificada em URL.

O número comercial deve ser configurável, sem precisar alterar a lógica do sistema.

3.6 Sobre a hamburgueria

Pequena apresentação da marca.
História e diferenciais.
Fotos do ambiente e dos produtos.
Destaque para ingredientes selecionados e preparo artesanal.
3.7 Footer

Logo.
Endereço.
Horários de funcionamento.
WhatsApp.
Instagram.
Links de navegação.
Direitos autorais.
4. Motion Design e microinterações

Criar uma experiência visual fluida, elegante e moderna.

Utilizar:

Framer Motion.
Scroll reveal.
Fade-in e slide-up.
Hover suave nos cards.
Animação de entrada das imagens.
Transições suaves entre estados.
Feedback visual ao adicionar produtos ao carrinho.
Animação discreta no botão de WhatsApp.
Microinterações nos botões e elementos clicáveis.
As animações devem ser leves, sem prejudicar o desempenho ou a navegação.

Respeitar prefers-reduced-motion.

5. Tecnologias

React.
TypeScript.
Vite.
Tailwind CSS.
Framer Motion.
Lucide React.
React Router, caso necessário.
Não implementar backend inicialmente. O sistema deve funcionar no frontend, utilizando o WhatsApp para concluir os pedidos.

6. Responsividade

O website deve funcionar perfeitamente em:

Smartphones.
Tablets.
Notebooks.
Desktops.
Priorizar a experiência mobile, com:

Navegação adaptada.
Cards bem dimensionados.
Carrinho acessível.
Botões grandes e intuitivos.
Imagens otimizadas.
Layout sem rolagem horizontal.
7. Requisitos de qualidade

Código organizado e componentizado.
TypeScript bem estruturado.
Componentes reutilizáveis.
SEO básico.
Boa acessibilidade.
Carregamento rápido.
Imagens otimizadas.
Estados de loading, vazio e erro quando aplicáveis.
Interface consistente em todas as páginas.
8. Resultado esperado

Entregar um website de hamburgueria com aparência de marca profissional, visual premium e experiência de compra simples.

O cliente deve conseguir:

Acessar o site.
Conhecer a hamburgueria.
Visualizar o cardápio.
Adicionar produtos ao carrinho.
Personalizar seu pedido.
Informar seus dados.
Finalizar pelo WhatsApp com a mensagem pronta.
IMPORTANTE: Não criar apenas um layout estático. Implementar todas as interações funcionais, especialmente o cardápio, carrinho e geração automática do pedido para WhatsApp.

Utilizar dados fictícios inicialmente, deixando nome, logo, preços, produtos, imagens, endereço e número do WhatsApp fáceis de personalizar.

defina a stack