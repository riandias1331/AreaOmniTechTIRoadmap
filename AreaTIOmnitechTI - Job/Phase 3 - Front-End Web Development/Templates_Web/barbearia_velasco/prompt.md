# PRD — Website Premium para Barbearia

## 1. Visão do projeto

Desenvolver um website moderno, premium e responsivo para uma barbearia, com experiência de usuário intuitiva, identidade visual marcante e sistema de agendamento integrado ao WhatsApp.

O site deve transmitir profissionalismo, confiança, exclusividade e qualidade, incentivando o cliente a conhecer os serviços, visualizar os profissionais, consultar os preços e agendar seu horário diretamente pelo WhatsApp.

O objetivo é criar uma presença digital profissional que fortaleça a marca e facilite a captação de novos clientes.

## 2. Design e identidade visual

- **Estilo:** Moderno, minimalista, sofisticado, masculino e premium.
- **Layout:** Visual organizado, elegante, com bastante espaço negativo.
- **Cores:** Preto, off-white, cinza grafite, tons de bege e dourado ou cobre como destaque.
- **Tipografia:** Fontes modernas, fortes e elegantes, combinando fontes serifadas e sans-serif quando apropriado.
- **Imagens:** Fotografias profissionais de cortes masculinos, barbas, profissionais trabalhando, ambiente da barbearia e ferramentas.
- **Ícones:** Utilizar apenas ícones modernos e minimalistas, preferencialmente Lucide.
- **Identidade visual:** Transmitir uma experiência de barbearia premium, com atenção aos detalhes.
- Evitar excesso de elementos, sombras exageradas, gradientes desnecessários e aparência de templates genéricos.

## 3. Estrutura do website

### 3.1 Header

- Logo da barbearia.
- Navegação: Início, Serviços, Profissionais, Sobre e Contato.
- Botão destacado "Agendar horário".
- Menu mobile responsivo.
- Header fixo ou com comportamento sticky.
- Navegação suave entre as seções.

### 3.2 Hero Section

- Imagem principal de um corte masculino ou ambiente premium da barbearia em alta qualidade.
- Headline impactante: "Seu estilo começa aqui."
- Subheadline apresentando a proposta da barbearia e seus diferenciais.
- CTA principal: "Agendar horário".
- CTA secundário: "Conhecer serviços".
- Destaques visuais como:
  - Atendimento especializado.
  - Profissionais experientes.
  - Ambiente exclusivo.
  - Produtos de qualidade.
- Animações suaves de entrada dos elementos.

### 3.3 Serviços

Criar uma seção de serviços com cards modernos contendo:

- Fotografia ou ícone representativo do serviço.
- Nome do serviço.
- Descrição curta.
- Tempo estimado de atendimento.
- Preço.
- Botão "Agendar serviço".

**Categorias de serviços:**

- Cortes:
  - Corte tradicional.
  - Degradê (Fade).
  - Social.
  - Corte na tesoura.
  - Corte infantil.
  - Corte personalizado.

- Barba:
  - Barba tradicional.
  - Barba com toalha quente.
  - Modelagem de barba.
  - Pigmentação de barba.

- Combos:
  - Cabelo + Barba.
  - Corte + Sobrancelha.
  - Experiência Premium.

- Serviços adicionais:
  - Sobrancelha.
  - Pigmentação capilar.
  - Hidratação.
  - Relaxamento capilar.

Adicionar filtros por categoria e uma interface visual agradável.

### 3.4 Sistema de agendamento

Implementar um sistema funcional de agendamento com:

- Seleção do serviço desejado.
- Seleção do barbeiro ou profissional.
- Seleção da data.
- Seleção do horário.
- Exibição dos horários disponíveis.
- Campo de observações.
- Resumo do agendamento.
- Botão para confirmar agendamento pelo WhatsApp.

**Fluxo de agendamento:**

1. Cliente escolhe o serviço.
2. Seleciona o profissional.
3. Escolhe a data desejada.
4. Visualiza os horários disponíveis.
5. Seleciona um horário.
6. Informa seus dados.
7. Visualiza o resumo do agendamento.
8. Confirma pelo WhatsApp.

**Dados do cliente:**

- Nome completo.
- Número de telefone.
- Serviço escolhido.
- Profissional escolhido.
- Data.
- Horário.
- Observações opcionais.

**Importante:**

Como inicialmente não haverá backend, os horários disponíveis devem ser configuráveis por meio de dados locais.

Não apresentar o sistema como se garantisse disponibilidade em tempo real ou impedisse agendamentos duplicados. O horário somente será confirmado pela barbearia após o contato pelo WhatsApp.

### 3.5 Integração automática com WhatsApp

Ao clicar em "Confirmar agendamento":

1. Validar os dados obrigatórios.
2. Gerar automaticamente uma mensagem organizada.
3. Abrir o WhatsApp com o número comercial da barbearia.
4. Preencher a mensagem com todos os detalhes do agendamento.

**Exemplo de mensagem:**

Olá! Gostaria de agendar um horário na barbearia.

**AGENDAMENTO**

Serviço: Corte Degradê

Profissional: Carlos

Data: 15/01/2027

Horário: 14:30

Valor: R$ 45,00

**CLIENTE**

Nome: João

Telefone: (31) 99999-9999

Observações: Gostaria de um degradê baixo.

Aguardo a confirmação do agendamento. Obrigado!

Utilizar a API de links do WhatsApp (`wa.me`) com mensagem codificada em URL.

O número comercial deve ser configurável, sem precisar alterar a lógica do sistema.

### 3.6 Profissionais

Criar uma seção dedicada aos barbeiros da equipe.

Cada profissional deve possuir:

- Fotografia profissional.
- Nome.
- Especialidade.
- Breve descrição.
- Experiência profissional.
- Serviços realizados.
- Botão "Agendar com este profissional".

Exemplos de especialidades:

- Especialista em Fade.
- Especialista em cortes clássicos.
- Especialista em barba.
- Especialista em visagismo.

O cliente deve conseguir selecionar diretamente seu barbeiro preferido e iniciar o agendamento.

### 3.7 Sobre a barbearia

- Apresentação da marca.
- História da barbearia.
- Missão e diferenciais.
- Fotografias do ambiente.
- Fotografias dos profissionais trabalhando.
- Destaque para qualidade dos produtos e atendimento.
- Apresentação da experiência oferecida aos clientes.

Headline sugerida:

"Mais que um corte. Uma experiência."

### 3.8 Galeria

Criar uma galeria visual com fotografias de:

- Cortes realizados.
- Diferentes estilos de degradê.
- Barbas modeladas.
- Ambiente da barbearia.
- Profissionais trabalhando.

Implementar layout moderno, com imagens de alta qualidade e possibilidade de ampliar as fotografias.

### 3.9 Avaliações de clientes

Criar uma seção de depoimentos com:

- Nome do cliente.
- Fotografia opcional.
- Avaliação em estrelas.
- Comentário sobre a experiência.

Utilizar inicialmente avaliações fictícias identificadas como conteúdo demonstrativo, substituindo-as por depoimentos reais antes da publicação.

### 3.10 Contato e localização

- Endereço completo.
- Mapa de localização.
- Horários de funcionamento.
- WhatsApp comercial.
- Instagram.
- Telefone.
- Botão de como chegar.

### 3.11 Footer

- Logo.
- Endereço.
- Horários de funcionamento.
- WhatsApp.
- Instagram.
- Links de navegação.
- Serviços principais.
- Direitos autorais.

## 4. Motion Design e microinterações

Criar uma experiência visual fluida, elegante e moderna.

Utilizar:

- Framer Motion.
- Scroll reveal.
- Fade-in e slide-up.
- Hover suave nos cards.
- Animação de entrada das imagens.
- Transições suaves entre estados.
- Feedback visual ao selecionar serviços.
- Microinterações no calendário e horários.
- Animação discreta no botão de WhatsApp.
- Feedback visual ao selecionar um profissional.
- Animações de abertura e fechamento do menu mobile.

As animações devem ser leves, sem prejudicar o desempenho ou a navegação.

Respeitar `prefers-reduced-motion`.

## 5. Tecnologias

- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- Framer Motion.
- Lucide React.
- React Router, caso necessário.

Não implementar backend inicialmente.

O sistema deve funcionar no frontend, utilizando o WhatsApp para concluir os agendamentos.

Utilizar dados locais para:

- Serviços.
- Preços.
- Profissionais.
- Horários de funcionamento.
- Disponibilidade demonstrativa.
- Informações da barbearia.

Organizar as configurações em arquivos separados para facilitar futuras alterações.

## 6. Responsividade

O website deve funcionar perfeitamente em:

- Smartphones.
- Tablets.
- Notebooks.
- Desktops.

Priorizar a experiência mobile, com:

- Navegação adaptada.
- Cards bem dimensionados.
- Calendário responsivo.
- Seleção de horários intuitiva.
- Botões grandes e intuitivos.
- Botão de agendamento acessível.
- Imagens otimizadas.
- Layout sem rolagem horizontal.

## 7. Requisitos de qualidade

- Código organizado e componentizado.
- TypeScript bem estruturado.
- Componentes reutilizáveis.
- Separação entre componentes, páginas, dados e configurações.
- SEO básico.
- Boa acessibilidade.
- Carregamento rápido.
- Imagens otimizadas.
- Estados de loading, vazio e erro quando aplicáveis.
- Validação de formulários.
- Interface consistente em todas as páginas.
- Navegação intuitiva.
- Código preparado para futura integração com backend.
- Configurações centralizadas para personalização da barbearia.

## 8. Resultado esperado

Entregar um website de barbearia com aparência de marca profissional, visual premium e experiência de agendamento simples.

O cliente deve conseguir:

1. Acessar o site.
2. Conhecer a barbearia.
3. Visualizar os serviços.
4. Consultar os preços.
5. Conhecer os profissionais.
6. Visualizar os trabalhos realizados.
7. Escolher um serviço.
8. Selecionar seu barbeiro.
9. Escolher uma data e horário.
10. Informar seus dados.
11. Revisar o agendamento.
12. Finalizar pelo WhatsApp com a mensagem pronta.

**IMPORTANTE:**

Não criar apenas um layout estático.

Implementar todas as interações funcionais, especialmente:

- Navegação.
- Filtros de serviços.
- Seleção de profissionais.
- Seleção de datas.
- Seleção de horários.
- Validação dos dados.
- Resumo do agendamento.
- Geração automática da mensagem para WhatsApp.

Utilizar dados fictícios inicialmente, deixando os seguintes elementos fáceis de personalizar:

- Nome da barbearia.
- Logo.
- Identidade visual.
- Preços.
- Serviços.
- Profissionais.
- Fotografias.
- Horários de funcionamento.
- Endereço.
- Número do WhatsApp.
- Instagram.

## 9. Arquitetura e organização do projeto

Organizar o projeto de maneira profissional, utilizando uma estrutura semelhante a:

src/
├── assets/
│   ├── images/
│   └── icons/
├── components/
│   ├── layout/
│   ├── ui/
│   ├── services/
│   ├── professionals/
│   └── booking/
├── pages/
│   ├── Home.tsx
│   ├── Services.tsx
│   └── Contact.tsx
├── data/
│   ├── services.ts
│   ├── professionals.ts
│   └── schedule.ts
├── config/
│   └── business.ts
├── hooks/
├── utils/
│   └── whatsapp.ts
├── types/
├── App.tsx
└── main.tsx

Criar componentes reutilizáveis e manter a lógica de agendamento separada da interface visual.

O resultado deve ter qualidade suficiente para ser apresentado como um projeto real de portfólio e posteriormente personalizado e comercializado para barbearias.