☁️ Resumo: Descontos de Uso Sustentado (Sustained Use Discounts) no GCP
Este vídeo, parte do treinamento para Associate Cloud Engineer, explica um mecanismo automático do Google Cloud Platform (GCP) para ajudar a reduzir custos com máquinas virtuais (VMs).

O que são Descontos de Uso Sustentado?
Definição: É um desconto automático aplicado pelo GCP para instâncias de VM que são executadas por uma parte significativa do mês de faturamento.

Mecânica: O desconto é aplicado quando a VM é usada por mais de 25% do mês.

Benefício: O valor do desconto varia de 20% a 50% sobre cada minuto incremental de uso após o limite inicial de 25%.

Aumento Progressivo: O desconto aumenta conforme o uso. Quanto mais tempo a VM estiver rodando no mês (ex: 80% do mês), maior será o desconto total aplicado.

Como Funciona a Aplicação?
Aplicação Automática: O melhor aspecto é que o usuário não precisa fazer nada. O desconto é aplicado automaticamente pela plataforma. Não é necessário configurar nada específico ao criar ou rodar a VM.

Serviços Cobertos:

Google Compute Engine (GCE): Instâncias de VM criadas diretamente pelo Compute Engine.

Google Kubernetes Engine (GKE): Instâncias de VM criadas pelo GKE (serviço gerenciado do Kubernetes).

⚠️ Restrições Importantes
Os descontos de uso sustentado não se aplicam em todas as situações:

Tipos de Máquina Não Elegíveis: Não se aplicam a certos tipos de máquinas, como E2 e A2.

Serviços Não Elegíveis para Criação de VMs: Não se aplicam a VMs criadas por serviços como:

App Engine Flexível

Dataflow

Ponto Chave
O principal a ser lembrado é que os Descontos de Uso Sustentado são uma forma automática de otimizar custos, beneficiando usuários que rodam instâncias de VM compatíveis do GCE ou GKE por um período prolongado dentro de um mês.