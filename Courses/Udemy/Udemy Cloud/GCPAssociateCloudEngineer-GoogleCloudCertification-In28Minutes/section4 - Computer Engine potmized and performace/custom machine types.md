⚙️ Resumo: Tipos de Máquinas Personalizadas (Custom Machine Types) no GCE
Este trecho aborda o recurso de Tipos de Máquinas Personalizadas (Custom Machine Types) no Google Compute Engine (GCE), que permite aos usuários ajustar os recursos de suas VMs para atender exatamente às necessidades de suas cargas de trabalho.

O que são Tipos de Máquinas Personalizadas?
É um recurso do GCE que permite que o usuário crie um tipo de VM ajustado, diferente das opções pré-definidas (pré-configuradas) oferecidas pelo Google.

Propósito: Usado quando as opções de VM pré-definidas não são ideais ou suficientes para uma carga de trabalho específica, garantindo o melhor custo-benefício.

Personalização: Permite que o usuário escolha:

O número de vCPUs (Virtual CPUs).

A quantidade de memória (GB).

A inclusão ou não de GPUs (Graphics Processing Units).

Restrições e Compatibilidade
Séries Suportadas: A funcionalidade de tipo de máquina personalizada é aplicável apenas a certas séries de máquinas, como E2, N2 e N1.

Sistemas Operacionais (SO) Suportados: É compatível com uma ampla variedade de SOs, incluindo CentOS, CodeOS, Debian, Red Hat, Ubuntu, Windows, entre outros.

Faturamento
O faturamento é baseado nos recursos exatos que o usuário provisiona para a VM personalizada (modelo pay-per-use).

Exemplo de Preço: O preço inicial é cobrado por VCPU e por GB de memória fornecida (ex: $0.03 por vCPU e $0.004 por GB de memória).

Como Configurar
A configuração é feita durante a criação de uma nova instância de VM no console do GCP:

Escolher a Série/Família de Máquinas compatível (ex: N1, N2).

No campo Tipo de Máquina, selecionar a opção "Personalizado" (Custom).

Ajustar os sliders ou campos de entrada para definir o número desejado de vCPUs e a Memória (GB).

Conclusão
Tipos de Máquinas Personalizadas são ideais para otimizar recursos e custos, permitindo que o usuário tenha o poder computacional exato de que necessita, em vez de se contentar com configurações pré-definidas.