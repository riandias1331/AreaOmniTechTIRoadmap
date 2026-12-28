Checklist da VM no Google Cloud
1. Configuração da Máquina

Nome: vm1-curseudemy ✅ (ok, identificador simples).

Região: southamerica-east1 (São Paulo) ✅ (ótima escolha, baixa latência).

Zona: Automática ✅ (mais disponibilidade, pode fixar se quiser consistência).

Tipo de máquina: E2-medium (2 vCPU, 4 GB RAM) ✅ (bom equilíbrio para estudo e projetos).

🔄 Se for instalar muitos pacotes (Docker, Node.js, bancos) → considerar E2-standard-2 (2 vCPU, 8 GB RAM) (~10 USD a mais/mês).

2. Sistema Operacional e Armazenamento

Sistema operacional: Debian 12 ✅ (leve, seguro, ótimo para servidor).

🔄 Alternativa: Ubuntu LTS (mais popular, mais tutoriais).

Disco de boot: 10 GB balanceado 🔄

Funciona, mas recomendo 20 GB (para evitar falta de espaço com updates, logs, Node.js, bancos).

Snapshots: default-schedule-1 🔄

Para estudo → pode desativar (economiza grana).

Em produção → manter.

Discos extras: nenhum ✅ (bom para começar).

Contêiner inicial: removido ✅ (ótimo, você aprende manualmente).

3. Proteção de Dados

Plano de backup (VM completa): ❌ (desnecessário, custa caro).

Snapshots automáticos: 🔄 (opcional → desligar p/ estudo, manter p/ segurança).

Replicação regional/global: ❌ (só empresas usam, muito caro).

Exclusões (boot disk): ✅ (não precisa mexer).

4. Rede e Firewall

Firewall:

Permitir HTTP (80) ✅ (necessário p/ web).

Permitir HTTPS (443) ✅ (necessário p/ SSL).

Tags de rede: vazio ✅ (opcional).

Hostname: padrão ✅.

Encaminhamento de IP: ❌ (não precisa).

Desempenho de rede:

Tier_2 ✅ (mais barato).

Tier_1 🔄 (só se precisar latência top e mais velocidade).

Interfaces de rede: default ✅ (IP público será criado).

5. Observabilidade

Agente de operações (monitoramento/logs): 🔄

Para estudo → desativar (evita custo extra).

Produção → ativar.

Dispositivo de exibição: ❌ (não precisa, só se fosse desktop remoto).

6. Segurança

Conta de serviço: Compute Engine default ✅.

Escopos de acesso: padrão ✅.

VM protegida (Secure Boot, vTPM, monitoramento integridade): ❌ (pode deixar desativado).

Acesso à VM:

SSH automático ✅ (mais simples para começar).

Login IAM + 2FA 🔄 (bom em produção, não necessário agora).

Chaves SSH manuais: ❌ (não precisa ainda).

7. Avançado

Proteção contra exclusão: ✅ (boa prática, evita apagar sem querer).

Reservas: ❌ (não usar, paga só quando ligar).

Script de inicialização: ❌ (faz manualmente via SSH).

Metadados personalizados: ❌ (não precisa).

Criptografia: chave gerenciada pelo Google ✅ (seguro e simples).

Modelo de provisionamento: Padrão ✅.

Política de revogação CMEK: ❌ (não se aplica).

Locatário único: ❌ (não aplicável à sua VM).

⚡ Alterações recomendadas antes de criar

Aumentar disco de 10 GB → 20 GB (evita dor de cabeça com espaço).

Desativar snapshots automáticos (se quiser economizar).

Desativar agente de operações (observabilidade) (evita custo extra).

Manter E2-medium (2 vCPU, 4 GB RAM), mas se sentir lentidão → subir p/ E2-standard-2 (8 GB RAM).


-----------------------------------------------
<!--  -->
-----------------------------------------------

Parte 1 – Configuração da Máquina
1. Nome

vm1-curseudemy
👉 Esse é só o nome interno da VM, pode ser qualquer coisa (sem espaços, só letras/números/hífens).
Bom para identificar se for usar várias VMs no futuro.

2. Região

southamerica-east1 (São Paulo)
👉 Boa escolha! Mais perto do Brasil → menor latência.
⚠️ Região é permanente: depois de criar não dá pra mudar.

3. Zona

Se deixar em "Tudo", o Google escolhe automaticamente.
👉 Isso aumenta a disponibilidade, mas se você quiser fixar (ex.: southamerica-east1-b), também pode.

4. Tipo de Máquina

Você tem várias famílias de máquinas. Resumindo:

E2 → mais barato, bom para testes, estudo e pequenas aplicações.

N2/N2D → equilíbrio custo + desempenho.

C2/C3/C4 → máquinas otimizadas para performance (ML, jogos, render).

T2D/T2A → bom para workloads distribuídos e escaláveis.

👉 Para um curso/projeto inicial, E2-medium (2 vCPU, 4 GB RAM) é o ideal:

Custo baixo (~40 USD/mês).

Dá conta de rodar Apache, Node.js, MongoDB/SQL tranquilo para testes.

✅ Resumo da sua configuração escolhida:

Nome: vm1-curseudemy

Região: southamerica-east1 (São Paulo)

Zona: Automática

Tipo de máquina: E2-medium (2 vCPU, 4 GB RAM)

Estimativa: ~US$ 40/mês (pode pagar menos se desligar quando não usar).

<!--  -->


Parte 2. 
Sistema Operacional e Disco
1. Nome

vm1-curseudemy
👉 Nome do disco de boot. Normalmente segue o nome da VM, ok.

2. Tipo de Disco

Novo disco permanente balanceado (Balanced Persistent Disk)
👉 Esse é o tipo padrão de disco. É bom porque equilibra preço e desempenho.

Mais barato que SSD puro.

Melhor que HDD (mecânico).
👉 Para estudos e pequenos projetos → é a escolha certa.

Se precisar de mais I/O e performance (banco de dados pesado, alta leitura/escrita), aí você usaria SSD.

3. Tamanho

10 GB
👉 Esse é o mínimo recomendado para Debian/Ubuntu.

Para rodar só web server, banco pequeno e testes, já basta.

Mas se for instalar Node.js + MongoDB + Docker, recomendo 20 GB, para não dar dor de cabeça depois.

4. Programação de Snapshots

default-schedule-1
👉 Isso cria backups automáticos do seu disco.

Bom para estudo não é essencial (pode desativar se quiser economizar).

Em produção, é importante deixar ligado.

5. Sistema Operacional

Debian GNU/Linux 12 (Bookworm)
👉 Excelente escolha:

Leve, estável e usado muito em servidores.

Ideal para aprender cloud + servidores Linux.

Alternativas: Ubuntu LTS (mais popular, com tutoriais abundantes).

6. Discos Extras

Nenhum (só o disco de boot de 10 GB).
👉 Normal em projetos pequenos.
👉 Você pode adicionar outro disco depois (ex.: 50 GB só para banco de dados).

7. Contêiner

Removido
👉 Se ativasse, já subiria a VM com Docker e um contêiner rodando.
👉 Mas como você quer aprender manualmente, ótimo deixar sem contêiner.

✅ Resumo da Parte 2:

Disco de boot: 10 GB balanceado (recomendo 20 GB se instalar várias ferramentas).

Sistema operacional: Debian 12 (leve, seguro e bom para estudo).

Snapshots: ativados (pode desligar para economizar).

Sem discos extras.

Sem contêiner inicial.


<!--  -->

3. Proteção de Dados
1. Backup da VM

Plano de Backup (Backup e DR)

Faz backup da VM completa (sistema, discos, configs).

É mais seguro, mas também mais caro.

Normalmente usado em produção (empresas, bancos, sistemas críticos).

Para estudo/projetos pessoais → não precisa, porque encarece.

2. Snapshots

default-schedule-1 (diário, 23h–00h, armazenado nos EUA).

Faz cópias automáticas do disco (não da VM completa).

Mais barato que backup total.

Se apagar arquivos acidentalmente, consegue restaurar de ontem.

Como é só estudo, você pode:

Deixar ativado (mais seguro, mas ocupa espaço/custo).

Desativar (mais barato, mas sem backup automático).

💡 Dica: Se desativar snapshots automáticos, pode sempre criar snapshots manuais pelo console antes de grandes mudanças.

3. Replicação (Alta Disponibilidade)

Discos regionais (síncronos)

Mantém o mesmo disco replicado em 2 zonas da mesma região.

Evita perda de dados se uma zona inteira cair.

Bom para sistemas críticos (bancos, e-commerces grandes).

Mais caro, não vale para estudo.

Replicação assíncrona entre regiões

Copia seus dados para outra região (ex.: Brasil → EUA).

Proteção contra desastres (apagão, incêndio no datacenter).

Muito caro, só para empresas globais.

4. Exclusões

Excluir discos de inicialização

Serve para economizar, replicando só os discos de dados.

Mas no seu caso só tem 1 disco (boot), então não muda nada.

✅ Resumo da Parte 3 (seu caso – estudo/projetos pessoais):

Backup completo (Plano de Backup): não precisa.

Snapshots: pode deixar default-schedule-1 ou desativar para economizar.

Replicação regional/global: não precisa.

Discos extras: nenhum.


<!--  -->


4. Rede e Firewall
1. Regras de Firewall

Permitir tráfego HTTP (porta 80) ✅

Necessário se você quiser rodar um site, API ou app web.

Ex.: Apache, Nginx, Node.js.

Permitir tráfego HTTPS (porta 443) ✅

Necessário se você quiser habilitar certificado SSL (https://).

Ex.: Sites seguros, APIs com SSL.

Permitir verificações de integridade do balanceador de carga

Só precisa se for usar Load Balancer (não é o caso agora).

👉 Para estudo, marque HTTP e HTTPS (assim você já consegue rodar qualquer app web).

2. Tags de Rede

Aqui você pode adicionar "tags" para depois aplicar regras de firewall específicas.

Ex.: Tag web-server para liberar só portas 80 e 443 em algumas VMs.

Para agora → pode deixar vazio.

3. Nome do Host

vm1-curseudemy.southamerica-east1.c.scientific-crow-471601-t5.internal

Esse é o hostname interno do Google.

Só funciona dentro da rede do GCP.

Se você quiser um nome DNS público (ex.: meusite.com), teria que configurar manualmente no Cloud DNS.

👉 Pode deixar padrão.

4. Encaminhamento de IP

Ativar

Só precisa se você for transformar a VM em um roteador/firewall.

Para uso normal (site, API, banco) → não precisa ativar.

5. Desempenho de Rede

Tier_1 (2 Gbps)

Tier_1 = alta performance de rede, mas mais caro.

Para estudo/testes → pode deixar o padrão (Tier_2), que já é suficiente.

6. Interfaces de Rede

Padrão: default (com IPv4 interno).

Quando a VM for criada, o Google vai dar um IP interno (10.x.x.x) e um IP externo (público).

É com o IP público que você acessa via SSH ou navegador.

✅ Resumo da Parte 4 (recomendado para você):

Firewall: ativar HTTP e HTTPS.

Tags de rede: vazio (opcional).

Hostname: padrão.

Encaminhamento de IP: não.

Tier de rede: Tier_2 (padrão), economiza grana.

Interface de rede: default, com IP público automático.


<!--  -->

5. Observabilidade

Agente de operações (Stackdriver / Cloud Monitoring & Logging)

Instala automaticamente monitoramento de métricas (CPU, RAM, disco) e coleta de logs.

Útil em produção.

Para estudo → você pode ativar, mas cuidado que pode gerar custo extra se deixar rodando sempre.

👉 Recomendo: desativar agora (ou ativar só quando precisar testar monitoramento).

Dispositivo de exibição (captura de tela da VM)

Só serve se você precisar usar a VM como “desktop remoto” (tipo RDP).

Para servidor web, API, banco de dados → não precisa.

6. Segurança

Conta de serviço: Compute Engine default service account

Mantém acesso padrão, suficiente para estudo.

Não precisa permissões avançadas agora.

Escopos de acesso:

Permitir acesso padrão (boa escolha).

Só aumente se sua VM precisar acessar outras APIs do Google Cloud diretamente.

VM protegida (Secure Boot, vTPM, Monitoramento de integridade)

Isso reforça a segurança na inicialização.

Ativar pode aumentar custo e overhead.

Para estudo → pode deixar desativado.

Acesso à VM (SSH)

Por padrão, o GCP gera chaves SSH automáticas quando você se conecta.

Melhor opção para começar → não precisa adicionar manualmente.

Se quiser mais segurança:

Pode ativar Login do SO (IAM), que vincula o login da VM ao seu usuário do GCP.

Mas para agora → deixa o SSH automático.

7. Avançado

Proteção contra exclusão

Evita deletar a VM acidentalmente.

Recomendo ativar (segurança extra sem custo).

Reservas

Não usar reserva → mais flexível (paga só quando usa).

Bom para estudo.

Script de inicialização

Aqui você poderia colocar comandos para instalar pacotes automaticamente.

Exemplo: instalar Apache, Node.js, Docker assim que a VM sobe.

Para aprendizado → deixa vazio e faz manualmente via SSH.

Metadados personalizados

Usado em cenários avançados (passar configs para apps).

Pode ignorar agora.

Criptografia de dados

Por padrão, o Google gerencia as chaves → simples e seguro.

Não precisa ativar KMS (só para empresas com compliance).

Modelo de provisionamento: Padrão.

Mantém a VM rodando até você desligar manualmente.

Bom para estudo.

Política de revogação:

Só vale se usar KMS. Não é o caso.

Locatário único:

Recurso de isolamento (custa bem mais).

Não disponível para sua máquina E2 → pode ignorar.

✅ Resumo final das suas escolhas (ótimas para estudo/projetos pessoais):

Observabilidade: desativar agentes/monitoramento (evita custo).

Segurança: usar conta de serviço padrão + SSH automático.

Avançado: ativar proteção contra exclusão, o resto deixar padrão.