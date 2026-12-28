🚀 Resumo: Explorando GPUs no Google Compute Engine (GCE)
Este segmento explica o papel das Unidades de Processamento Gráfico (GPUs) no Google Compute Engine, sua importância para cargas de trabalho específicas e as considerações técnicas e de faturamento associadas.

O que são GPUs e Por Que Usá-las?
Definição: GPU (Graphics Processing Unit) é uma unidade de processamento gráfico.

Função: Acelera cargas de trabalho que são intensivas em matemática e gráficos.

Aplicações: São essenciais para cenários de alto desempenho, como projetos de Inteligência Artificial (AI) e Machine Learning (ML).

Considerações e Restrições
Tópico	Detalhe
Custo	O uso de GPUs implica um custo maior em comparação com VMs sem GPU.
Software Necessário	É crucial usar imagens com bibliotecas de GPU pré-instaladas na sua VM. Se o software (drivers e bibliotecas) não estiver instalado ou for o incorreto, a GPU não será utilizada de forma eficiente.
Tipos de Máquina	GPUs não são suportadas em certos tipos de máquinas:<li> Tipos de máquina de núcleo compartilhado (Shared-core).<li> Tipos de máquina otimizados para memória (Memory-optimized).
Manutenção (Migração ao Vivo)	Instâncias com GPU anexada não suportam a migração ao vivo (live migration). Em caso de manutenção no host, a VM deve ser encerrada (terminada).
Política de Disponibilidade	A política de disponibilidade recomendada é configurar a reinicialização automática (Automatic Restart) como ON (Ativada). Isso garante que, após uma manutenção de hardware, a instância seja automaticamente reiniciada.

Export to Sheets

Como Configurar uma GPU
Existem duas maneiras de adicionar GPUs a uma VM no GCP:

Escolher uma Família de Máquinas GPU: Selecionar uma família de máquinas que é especificamente projetada para GPUs.

Adicionar a uma Família Existente: Escolher uma família de máquinas normal (como N1) e adicionar as GPUs explicitamente.

Nota: É importante verificar a compatibilidade. Por exemplo, a opção de adicionar GPU está desativada se você escolher uma série incompatível como a E2. Você deve escolher a família de máquinas certa que suporte a adição de GPUs.