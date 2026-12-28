1. Name
→ O que é:
Nome da instância, já definido na etapa anterior.

→ Como configurar:
✅ Pode manter como está: instance-20250525-201711
(Sugestão: no futuro pode criar nomes mais descritivos, ex.: vm-estudos-nodejs)

✅ 2. Type
→ O que é:
Tipo de disco a ser criado para o sistema operacional.

→ Como configurar:
✅ "New balanced persistent disk" → excelente escolha!
O Balanced Persistent Disk (pd-balanced) é ideal para desenvolvimento:

Boa performance.

Preço justo.

Não precisa de SSD Premium.

→ Como você colocou: ✅ Correto!

✅ 3. Size
→ O que é:
Tamanho do disco do sistema operacional.

→ Como configurar:
✅ 10 GB → suficiente para testes, estudos e pequenos projetos.

Recomendo:

10 GB → ótimo para início.

Se futuramente for trabalhar com banco de dados ou armazenar muitos arquivos → pode aumentar para 20 GB ou mais.

→ Como você colocou: ✅ Correto!

✅ 4. Snapshot schedule
→ O que é:
Configuração automática de backups do disco (snapshots).

→ Como configurar:
✅ Pode deixar o default-schedule-1.
Não precisa mexer agora.
→ Para estudo, não precisa snapshot, mas deixar padrão é boa prática.

Se quiser economizar, pode desativar depois, para não gerar custo extra com snapshots automáticos.

→ Como você colocou: ✅ Correto!

✅ 5. License type
→ O que é:
Licença do sistema operacional.

→ Como configurar:
✅ Para Debian, é "Free" → não gera custo extra.

→ Como você colocou: ✅ Correto!

✅ 6. Image
→ O que é:
Escolha do sistema operacional que será instalado.

→ Como configurar:
✅ Debian GNU/Linux 12 (bookworm) → ótima escolha:

Sistema leve, estável.

Muito usado para servidores e desenvolvimento.

Compatível com Node.js, Python, Docker, etc.

→ Como você colocou: ✅ Correto!

→ Se preferir, poderia usar Ubuntu 22.04 LTS, também muito popular.

✅ 7. Additional disks
→ O que é:
Discos extras para armazenar dados.

→ Como configurar:
✅ Para estudo, não precisa adicionar discos extras agora.

→ Como você colocou: ✅ Correto — deixou vazio!

✅ 8. Container
→ O que é:
Opção de fazer o deploy de um container Docker direto na VM.

→ Como configurar:
✅ Para estudo, pode deixar desmarcado.
Depois que aprender mais sobre Docker e Kubernetes, pode usar.

→ Como você colocou: ✅ Correto — não usou!

✅ 9. Monthly estimate
→ O que é:
Estimativa de custo mensal baseado no que configurou.

→ Como configurar:
✅ $25.46 → normal para essa configuração (2 vCPUs + 4 GB + 10 GB disco).

→ Lembre-se:

Só paga enquanto a VM estiver rodando.

Pode parar a VM para pausar a cobrança.

Custo pode variar conforme uso de snapshot, logs, rede.

✅ Resumo: como ficou sua configuração:
Campo	Configuração
Name	instance-20250525-201711
Type	New balanced persistent disk
Size	10 GB
Snapshot schedule	default-schedule-1
License type	Free
Image	Debian GNU/Linux 12 (bookworm)
Additional disks	Nenhum
Container	Não selecionado
Monthly estimate	$25.46


#####


Resumo configuração:
Campo	Configuração
Name	instance-20250525-201711
Type	New balanced persistent disk
Size	10 GB
Snapshot schedule	default-schedule-1
License type	Free
Image	Debian GNU/Linux 12 (bookworm)
Additional disks	Nenhum
Container	Não selecionado
Monthly estimate	$25.46



######

Resumo - Operating System and Storage + Docker
Campo	Configuração
Name	instance-20250525-201711
Type	New balanced persistent disk
Size	10 GB
Snapshot schedule	default-schedule-1
License type	Free
Image	Debian GNU/Linux 12 (bookworm)
Additional disks	Nenhum
Container	Opcional → marcar se quiser deployar automaticamente um container Docker nesta VM.
Exemplo de uso	Marque "Deploy a container image to this VM instance" e insira a imagem desejada, por exemplo: nginx:latest ou node:18.
Quando usar	Se quiser que a VM já inicie rodando um container, sem precisar configurar manualmente o Docker depois. Ideal para rodar apps isolados rapidamente.
Quando não usar	Se quiser usar a VM como uma máquina tradicional, instalando e configurando os serviços por conta própria.
Monthly estimate	$25.46 → depende do tempo que a VM ficará ligada.

✅ DICA:
Se for começar agora e ainda não domina Docker → pode deixar desmarcado.
Se já quer testar containers → marque e coloque a imagem direto.





######


Opções dentro de “Change” — Google Cloud Platform (GCP)
1. Public images
O que é?
Imagens públicas, mantidas e atualizadas pelo Google, prontas para uso.

Exemplos:

Debian

Ubuntu

CentOS

Windows Server

Container-Optimized OS

Red Hat

Quando usar?
Quando quiser um sistema operacional padrão e seguro, já configurado pelo Google.

✅ Mais usado por quem está começando.

2. Custom images
O que é?
Imagens personalizadas que você criou ou fez upload na sua conta.

Quando usar?
Quando quer replicar uma VM que já configurou anteriormente, ou quer uma imagem com softwares/configurações específicas.

✅ Ideal para ambientes corporativos ou replicação em larga escala.

3. Snapshots
O que é?
Cópias de segurança (backups) de discos de outras VMs.

Quando usar?
Quando quer criar uma nova VM idêntica a uma anterior, ou recuperar o estado de uma VM a partir de um backup.

✅ Muito usado em processos de recuperação de desastres ou clonagem.

4. Archive Snapshots
O que é?
Versão mais barata e lenta dos Snapshots.
Eles ficam armazenados para longo prazo, mas levam mais tempo para serem restaurados.

Quando usar?
Quando quer guardar backups por muito tempo, mas não precisa de restauração rápida.

✅ Ideal para compliance ou retenção de dados históricos.

5. Existing Disks
O que é?
Permite usar um disco existente, que já foi criado na sua conta GCP.

Quando usar?
Quando quer reativar ou mover um disco para outra VM.

✅ Muito usado para migrações ou manutenção de dados persistentes.

✅ Resumindo:
Opção	Usar quando...
Public images	Quer um SO pronto e padrão
Custom images	Tem sua imagem personalizada
Snapshots	Precisa restaurar ou clonar uma VM
Archive Snapshots	Quer backup barato e para longo prazo
Existing Disks	Quer reaproveitar um disco existente

⚠️ Se está começando agora:
→ Escolha “Public images”
→ Debian ou Ubuntu → são leves e bem documentados.

Quer que eu simule um exemplo de configuração completa com container + Debian + Docker?
Só dizer: "Quero!"








######

Operating System
Debian
→ Distribuição Linux estável, ideal para servidores e aplicações gerais.

Version
Debian GNU/Linux 12 (bookworm)
→ Última versão estável, com atualizações de segurança.
→ Arquitetura: x86/64, amd64
→ Build: 20250513

Boot disk type
Balanced persistent disk
→ Recomendado para desempenho intermediário com custo controlado.

Size (GB)
10 GB
→ Tamanho mínimo para sistemas operacionais leves e aplicações simples.
→ Pode ajustar até 65536 GB se for necessário mais espaço.

Deletion rule
Escolha o que acontece com o disco quando deletar a VM:

✅ Keep boot disk
→ Mantém o disco após deletar a VM (útil para backups ou reutilização).
OU

❌ Delete boot disk
→ Deleta o disco automaticamente junto com a VM (boa prática para testes temporários).

Simulação: → Keep boot disk (para manter dados após exclusão).

Storage pool
Enable storage pool: ❌ (não habilitado)
→ Só habilite se quiser gerenciar vários discos de maneira conjunta para desempenho.
→ Para configurações simples, mantenha desativado.

Encryption
→ Todos os dados são criptografados automaticamente.
Escolha a chave de criptografia:

✅ Google-managed encryption key
→ Simples, sem custo extra, gerenciada pela Google.

Cloud KMS key
→ Chaves gerenciadas pelo cliente via serviço KMS.

Customer-supplied encryption key (CSEK)
→ Você fornece a chave, gerencia fora da Google Cloud.

Simulação: → Google-managed encryption key (mais simples e padrão).

Device name
→ Identificador usado para montar ou redimensionar o disco.

✅ Use a custom device name: ❌ (não)

Device name: instance-20250525-2017112
→ Gerado automaticamente baseado no nome da instância. Pode personalizar, mas não é necessário.

✅ Resumo final da configuração simulada:
Campo	Valor
Operating system	Debian GNU/Linux 12 (bookworm)
Boot disk type	Balanced persistent disk
Size	10 GB
Deletion rule	Keep boot disk
Storage pool	Desativado
Encryption	Google-managed encryption key
Device name	instance-20250525-2017112 (padrão, pode personalizar)
