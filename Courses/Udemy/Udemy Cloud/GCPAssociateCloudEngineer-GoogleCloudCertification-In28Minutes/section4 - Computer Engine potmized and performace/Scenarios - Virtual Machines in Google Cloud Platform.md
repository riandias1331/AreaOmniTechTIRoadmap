☁️ Resumo: Cenários e Configurações de Máquinas Virtuais (VMs) no GCP
Este resumo aborda vários cenários e configurações importantes que um Associate Cloud Engineer precisa conhecer ao trabalhar com o Google Compute Engine (GCE), focando em pré-requisitos, hardware dedicado e gerenciamento.

1. Pré-requisitos para Criar uma Instância VM
Existem três requisitos fundamentais para provisionar qualquer recurso no GCP:

Projeto: É o contêiner de organização para todos os seus recursos. Toda VM deve ser criada dentro de um projeto.

Conta de Cobrança (Billing Account): O projeto deve estar associado a uma conta de cobrança ativa. É através dela que você paga pelos recursos provisionados.

APIs Ativadas: As APIs para o serviço específico que você está usando devem estar ativadas para o projeto.

Para criar uma VM, a Compute Engine API (compute.googleapis.com) deve estar habilitada.

2. Hardware Dedicado (Single-Tenant Nodes)
Cenário: Você precisa de hardware físico dedicado (não compartilhado com outros clientes do GCP) para atender a requisitos de licenciamento de software ou conformidade de gerenciamento.

Solução: Utilizar Single-Tenant Nodes (Nós de Inquilino Único).

Configuração:

Crie um Node Template (Modelo de Nó), onde você especifica o tipo de hardware (N1, N2, etc.) e as Affinity Labels (Etiquetas de Afinidade, ex: group: a).

Crie um Node Group (Grupo de Nós) usando esse modelo em uma região/zona específica.

Ao criar a VM, vá para as configurações de Gerenciamento, Segurança, Discos, Rede e Tenancy e configure a Affinity Label da VM para corresponder à etiqueta do Node Group (ex: group: a).

A VM será criada no hardware dedicado desse grupo de nós específico.

Atenção: Single-Tenant Nodes são geralmente muito caros.

3. Gerenciamento e Configuração de Frota de VMs
Cenário: Você precisa automatizar o gerenciamento de inventário, configuração de sistema operacional (OS) e gerenciamento de patches em milhares de VMs.

Solução: Utilizar o VM Manager.

O VM Manager é um conjunto de ferramentas que pode ser usado para gerenciar sistemas operacionais para grandes frotas de VM, incluindo o gerenciamento de patches.

4. Conectividade e Segurança
Cenário	Solução
Instalar Software em uma VM	A maneira mais comum e direta é usar SSH para acessar a VM e instalar o software necessário (como Python, Apache, Tomcat, etc.).
Não Expor a VM à Internet	A solução mais simples é não atribuir um endereço IP externo à instância de VM. Sem um IP externo, ela não é acessível pela internet.
Controlar o Tráfego HTTP/HTTPS	Para permitir ou negar tráfego específico (como HTTP ou HTTPS) à sua VM (servidor web), configure Regras de Firewall. Ao criar a VM, você pode marcar as caixas de seleção "Permitir tráfego HTTP" ou "Permitir tráfego HTTPS".