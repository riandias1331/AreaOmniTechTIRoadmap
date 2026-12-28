☁️ Revisão Rápida: Máquinas Virtuais (VMs) no Google Cloud Platform
Este resumo aborda pontos cruciais sobre a organização, manutenção, gerenciamento e monitoramento de Máquinas Virtuais (VMs) no Google Compute Engine (GCE).

1. Organização de Recursos e Projetos
Associação a Projetos: Toda Máquina Virtual (VM) está associada a um Projeto específico no Google Cloud.

Função dos Projetos: Projetos são usados para organizar recursos (VMs, bancos de dados, etc.) e gerenciar acessos e faturamento.

Padrão: Por padrão, os recursos iniciais são criados no projeto "Meu Primeiro Projeto".

2. Gerenciamento e Disponibilidade da VM
Disponibilidade por Região: A disponibilidade de um determinado tipo de máquina (família, vCPUs, memória) pode variar de região para região.

Alteração do Tipo de Máquina:

Você não pode ajustar o tipo de máquina (vCPUs ou memória) de uma instância de VM que esteja em execução (running).

Para alterar o tipo de máquina, a instância VM deve ser parada (stopped) primeiro.

3. Filtragem e Localização de VMs
A filtragem é essencial para gerenciar um grande número de instâncias. Você pode filtrar suas VMs por várias propriedades:

Nome

Zona

Tipo de Máquina

Status (Parada, Executando, etc.)

IPs (Internos ou Externos)

Rede

Etiquetas (Labels): Anexar etiquetas é uma boa prática para organizar e filtrar VMs por unidades de negócios, ambientes (produção, desenvolvimento), etc.

4. Escopo de Recursos e Modelos
Localização de Instância (VM): Ao criar uma VM, você escolhe uma região e uma zona específica.

Imagens (Images): As imagens de disco (usadas para iniciar VMs) são globais por padrão. Você pode usar a mesma imagem para criar instâncias em qualquer outra região ou zona e pode até dar acesso a outros projetos.

Modelos de Instância (Instance Templates):

Por padrão, os modelos de instância são globais e podem ser usados para criar recursos em múltiplas regiões/zonas.

Se um modelo fizer uso de um recurso específico de zona (como um disco persistente criado em uma zona específica), ele se torna um modelo zonado.

5. Monitoramento Básico (Cloud Monitoring)
Monitoramento Automático: O monitoramento básico é ativado automaticamente para toda VM.

Métricas Padrão (Sem Agente): Por padrão, você pode visualizar:

Utilização da CPU

Bytes de Rede (entrada e saída)

Vazão de Disco (Disk Throughput) e IOPS de Disco (Disk IOPS)

Métricas Avançadas (Requer Agente): Para monitorar métricas detalhadas como:

Utilização da Memória

Utilização do Espaço em Disco

Você precisa instalar o Agente de Monitoramento de Nuvem (Cloud Monitoring Agent) na VM.

Visualização: Após iniciar uma VM, pode ser necessário esperar de 10 a 15 minutos para que as métricas de monitoramento comecem a aparecer no console.