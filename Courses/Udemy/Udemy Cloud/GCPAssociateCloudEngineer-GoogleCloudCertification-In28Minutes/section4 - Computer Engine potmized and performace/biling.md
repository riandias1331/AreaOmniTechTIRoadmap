💰 Resumo: Faturamento e Boas Práticas de Custos no Google Compute Engine (GCE)
Este trecho aborda as regras de faturamento do Google Compute Engine (GCE) e as melhores práticas para gerenciar e controlar os custos na plataforma Google Cloud.

1. Faturamento do Compute Engine (GCE)
Cobrança por Segundo (após o Mínimo): Você é cobrado pelo uso do Compute Engine por segundo, mas há um tempo mínimo de cobrança.

Se você iniciar uma nova instância de VM, você pagará por um minuto no mínimo.

Após o primeiro minuto, a cobrança é feita por segundo.

Instâncias Paradas (VMs):

Quando você para uma instância de Compute Engine, você não é cobrado pelo tempo de computação.

Atenção: Se houver qualquer armazenamento anexado à instância (como discos persistentes), você continua sendo cobrado pelo armazenamento, mesmo com a VM parada.

2. Melhores Práticas para Redução de Custos
Existem duas práticas principais recomendadas para manter o controle do faturamento:

A. Criação de Orçamentos e Alertas
Objetivo: Evitar surpresas na conta e monitorar todas as cobranças do Google Cloud em um só lugar.

Como Fazer:

Acessar o menu Faturamento e, em seguida, Orçamentos e Alertas.

Criar um novo orçamento, definindo um valor-alvo (ex: 10 rúpias).

Configurar Regras de Alerta de Limite (Threshold Alert Rules).

Os padrões sugeridos são alertas quando 50%, 90% e 100% do orçamento é utilizado.

Configurar Notificações por e-mail para administradores e usuários de cobrança.

B. Exportação de Faturamento
Objetivo: Obter uma visão detalhada dos dados de cobrança para análise avançada.

Como Fazer: Exportar os dados de faturamento para um conjunto de dados do BigQuery.

Benefício: Usando o BigQuery, é possível executar consultas complexas nos dados de faturamento para análises aprofundadas.

3. Revisão Rápida de Economia de Custos
O instrutor relembra as outras maneiras de economizar dinheiro com VMs, discutidas anteriormente:

Escolher o tipo de máquina certo e a imagem certa para a carga de trabalho.

Estar atento aos descontos disponíveis:

Descontos de Uso Sustentado (Sustained Use Discounts).

Descontos de Uso Comprometido (Committed Use Discounts - CUDs).

Usar Instâncias de Máquina Virtual Preemptivas (Preemptable VMs), que oferecem descontos significativos em troca da possibilidade de serem encerradas.